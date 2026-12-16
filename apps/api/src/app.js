import { googleRoutes } from './google.js';
import Fastify, { LogController } from 'fastify';
import cookie from '@fastify/cookie';
import {
  createSession,
  hashPassword,
  isSessionToken,
  normalizeUsername,
  sessionHash,
  verifyPassword,
} from './credentials.js';
import { isLessonId } from './config.js';

const prefix = '/api/curso/v1';
const sessionSeconds = 7 * 24 * 60 * 60;
const credentialsSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['username', 'password'],
    properties: {
      username: { type: 'string', minLength: 3, maxLength: 30, pattern: '^[A-Za-z0-9_-]+$' },
      password: { type: 'string', minLength: 12, maxLength: 128 },
    },
  },
};

const safeMethods = new Set(['GET', 'HEAD', 'OPTIONS']);
const rateWindowMs = 10 * 60_000;
const maxRateKeys = 3000;

function authLimiter() {
  const counters = new Map();
  let windowEnds = 0;

  return (key, limit) => {
    const now = Date.now();
    if (now >= windowEnds) {
      counters.clear();
      windowEnds = now + rateWindowMs;
    }
    const attempts = counters.get(key) ?? 0;
    if (attempts >= limit || (!attempts && counters.size >= maxRateKeys)) {
      return Math.max(1, Math.ceil((windowEnds - now) / 1000));
    }
    counters.set(key, attempts + 1);
    return 0;
  };
}

function publicAccount({ username, role }) {
  return { username, role };
}

function errorReply(reply, status, error) {
  return reply.code(status).send({ error });
}

export async function buildApp({ googleClientId, googleKeys, origin, extraOrigins = [], previousLessons = new Map(), secureCookie, trustProxy = false, lessonIds, releasedLessons = new Map(), store, logger = false }) {
  const origins = new Set([origin, ...extraOrigins]);
  const app = Fastify({
    logger,
    trustProxy,
    bodyLimit: 4096,
    logController: new LogController({ disableRequestLogging: true }),
    ajv: { customOptions: { coerceTypes: false, removeAdditional: false, useDefaults: false } },
  });
  await app.register(cookie);

  const cookieName = secureCookie ? '__Secure-iandrade_course' : 'iandrade_course';
  const cookieOptions = { httpOnly: true, secure: secureCookie, sameSite: 'strict', path: prefix };
  const checkRate = authLimiter();

  function currentHash(request) {
    const token = request.cookies[cookieName];
    return isSessionToken(token) ? sessionHash(token) : null;
  }

  async function accountFromSession(request) {
    const hash = currentHash(request);
    return hash ? store.sessionAccount(hash) : null;
  }

  function authenticateRate(request, reply, operation, username) {
    const ipLimit = operation === 'register' ? 12 : 48;
    const limited = checkRate(`${operation}:ip:${request.ip}`, ipLimit)
      || (username && checkRate(`${operation}:username:${request.ip}:${username}`, 8));
    if (limited) {
      reply.header('Retry-After', limited);
      errorReply(reply, 429, 'try_later');
      return false;
    }
    return true;
  }

  function setSession(reply, token) {
    reply.setCookie(cookieName, token, { ...cookieOptions, maxAge: sessionSeconds });
  }

  function sessionExpiry() {
    return new Date(Date.now() + sessionSeconds * 1000);
  }

  app.addHook('onRequest', async (request, reply) => {
    reply.header('Cache-Control', 'private, no-store')
      .header('CDN-Cache-Control', 'no-store')
      .header('Vercel-CDN-Cache-Control', 'no-store')
      .header('X-Content-Type-Options', 'nosniff');
    if (!safeMethods.has(request.method) && !origins.has(request.headers.origin)) {
      return errorReply(reply, 403, 'origin_required');
    }
  });

  app.setNotFoundHandler((_request, reply) => errorReply(reply, 404, 'not_found'));
  app.setErrorHandler((error, request, reply) => {
    if (error.validation || [400, 413, 415].includes(error.statusCode)) {
      return errorReply(reply, error.statusCode || 400, 'invalid_request');
    }
    request.log.error({ code: error.code, route: request.routeOptions.url }, 'course request failed');
    return errorReply(reply, 500, 'server_error');
  });

  googleRoutes(app, {prefix, clientId: googleClientId, keys: googleKeys, store, accountFromSession,
    authenticateRate, setSession, sessionExpiry, cookieOptions, errorReply});

  app.get(`${prefix}/health`, async (_request, reply) => {
    try {
      await store.health();
    } catch {
      return errorReply(reply, 503, 'database_unavailable');
    }
    return { ok: true };
  });

  app.get(`${prefix}/session`, async (request) => {
    const account = await accountFromSession(request);
    return { account: account ? publicAccount(account) : null };
  });

  app.post(`${prefix}/register`, { schema: credentialsSchema }, async (request, reply) => {
    const username = normalizeUsername(request.body.username);
    if (!authenticateRate(request, reply, 'register', username)) return reply;

    const session = createSession();
    const passwordHash = await hashPassword(request.body.password);
    const account = await store.register(username, passwordHash, session.hash, sessionExpiry());
    if (!account) return errorReply(reply, 409, 'username_taken');

    setSession(reply, session.token);
    return reply.code(201).send({ account: publicAccount(account) });
  });

  app.post(`${prefix}/login`, { schema: credentialsSchema }, async (request, reply) => {
    const username = normalizeUsername(request.body.username);
    if (!authenticateRate(request, reply, 'login', username)) return reply;

    const account = await store.findCredentials(username);
    const valid = await verifyPassword(request.body.password, account?.passwordHash);
    if (!valid) return errorReply(reply, 401, 'invalid_credentials');

    const session = createSession();
    await store.putSession(account.id, session.hash, sessionExpiry());
    setSession(reply, session.token);
    return { account: publicAccount(account) };
  });

  app.post(`${prefix}/logout`, async (request, reply) => {
    const hash = currentHash(request);
    if (hash) await store.revokeSession(hash);
    reply.clearCookie(cookieName, cookieOptions);
    return { ok: true };
  });

  app.get(`${prefix}/lessons/:lessonId`, async (request, reply) => {
    const account = await accountFromSession(request);
    if (!account) return errorReply(reply, 401, 'login_required');
    const catalog = previousLessons.size && request.query.catalog !== 'aberto' ? previousLessons : releasedLessons;
    const lesson = catalog.get(request.params.lessonId);
    if (!lesson) return errorReply(reply, 404, 'lesson_not_found');
    return { lesson };
  });

  app.get(`${prefix}/progress`, async (request, reply) => {
    const account = await accountFromSession(request);
    if (!account) return errorReply(reply, 401, 'login_required');
    return store.progress(account.id);
  });

  // Bind economy operations to the account shown when the player opened. A
  // different tab can change the browser's session cookie between decisions.
  async function feiraAccount(request, reply) {
    const account = await accountFromSession(request);
    if (!account) {
      errorReply(reply, 401, 'login_required');
      return null;
    }
    if (request.body && request.body.username !== account.username) {
      errorReply(reply, 409, 'account_changed');
      return null;
    }
    return account;
  }
  const feiraBody = {
    type: 'object', additionalProperties: false, required: ['username'],
    properties: { username: { type: 'string', minLength: 3, maxLength: 30 } },
  };
  app.get(`${prefix}/feira`, async (request, reply) => {
    const account = await feiraAccount(request, reply);
    if (!account) return reply;
    return { username: account.username, ...await store.feiraState(account.id) };
  });
  app.put(`${prefix}/feira/mistakes/:attemptId`, {
    schema: { body: feiraBody, params: { type: 'object', required: ['attemptId'],
      properties: { attemptId: { type: 'string', format: 'uuid' } } } },
  }, async (request, reply) => {
    const account = await feiraAccount(request, reply);
    if (!account) return reply;
    return { username: account.username, ...await store.recordFeiraMistake(account.id, request.params.attemptId) };
  });
  app.put(`${prefix}/feira/bonus`, { schema: { body: feiraBody } }, async (request, reply) => {
    const account = await feiraAccount(request, reply);
    if (!account) return reply;
    const state = await store.buyFeiraBonus(account.id);
    if (!state.bonus) return errorReply(reply, 409, 'insufficient_coins');
    return { username: account.username, ...state };
  });
  app.put(`${prefix}/feira/import-timers`, {
    schema: { body: {
      ...feiraBody, required: ['username', 'timers'], properties: {
        ...feiraBody.properties, timers: { type: 'array', minItems: 1, maxItems: 5, items: {
          type: 'object', additionalProperties: false, required: ['id', 'remainingMs'],
          properties: { id: { type: 'string', format: 'uuid' }, remainingMs: { type: 'integer', minimum: 1, maximum: 7200000 } },
        } },
      },
    } },
  }, async (request, reply) => {
    const account = await feiraAccount(request, reply);
    if (!account) return reply;
    const wait = checkRate('feira:import:' + account.id, 24);
    if (wait) {
      reply.header('Retry-After', wait);
      return errorReply(reply, 429, 'try_later');
    }
    return { username: account.username, ...await store.importFeiraTimers(account.id, request.body.timers) };
  });

  app.put(`${prefix}/progress/:lessonId`, {
    schema: { body: { type: 'object', additionalProperties: false, properties: feiraBody.properties } },
  }, async (request, reply) => {
    const account = await accountFromSession(request);
    if (!account) return errorReply(reply, 401, 'login_required');
    if (request.body?.username && request.body.username !== account.username) return errorReply(reply, 409, 'account_changed');
    const { lessonId } = request.params;
    if (!isLessonId(lessonId) || !lessonIds.has(lessonId)) {
      return errorReply(reply, 404, 'lesson_not_found');
    }
    await store.completeLesson(account.id, lessonId);
    return store.progress(account.id);
  });

  app.get(`${prefix}/admin/summary`, async (request, reply) => {
    const account = await accountFromSession(request);
    if (!account) return errorReply(reply, 401, 'login_required');
    if (account.role !== 'admin') return errorReply(reply, 403, 'admin_required');
    return store.adminSummary();
  });

  return app;
}
