import { createRemoteJWKSet, jwtVerify } from 'jose';
import { sessionHash, isSessionToken, createSession, verifyPassword } from './credentials.js';

const googleKeys = createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'), {
  timeoutDuration: 3000,
});
export async function verifyGoogle(token, clientId, nonce, keys = googleKeys) {
  try {
    const { payload } = await jwtVerify(token, keys, {
      algorithms: ['RS256'],
      issuer: ['accounts.google.com', 'https://accounts.google.com'],
      audience: clientId,
      maxTokenAge: '5m',
      requiredClaims: ['exp', 'iat', 'sub', 'nonce'],
    });
    if (payload.nonce !== nonce || (payload.azp !== undefined && payload.azp !== clientId)) return null;
    return typeof payload.sub === 'string' && /^[!-~]{1,255}$/.test(payload.sub) ? payload.sub : null;
  } catch {
    return null;
  }
}

export function googleRoutes(
  app,
  {
    prefix,
    clientId,
    keys,
    store,
    accountFromSession,
    authenticateRate,
    setSession,
    sessionExpiry,
    cookieOptions,
    errorReply,
  },
) {
  const cookie = cookieOptions.secure ? '__Secure-curso_google' : 'curso_google';
  app.post(prefix + '/google/start', async (request, reply) => {
    if (!clientId) return { enabled: false };
    const account = await accountFromSession(request);
    if (account && (await store.hasGoogle(account.id))) return { enabled: true, linked: true };
    const challenge = createSession();
    reply.setCookie(cookie, challenge.token, { ...cookieOptions, maxAge: 600 });
    return {
      enabled: true,
      clientId,
      nonce: challenge.hash.toString('base64url'),
      username: account?.username ?? null,
    };
  });
  app.post(
    prefix + '/google',
    {
      schema: {
        body: {
          type: 'object',
          additionalProperties: false,
          required: ['credential'],
          properties: {
            credential: { type: 'string', minLength: 1, maxLength: 3900 },
            username: { type: 'string', minLength: 3, maxLength: 30 },
            password: { type: 'string', minLength: 12, maxLength: 128 },
          },
        },
      },
    },
    async (request, reply) => {
      if (!clientId) return errorReply(reply, 404, 'not_found');
      const { credential, username, password } = request.body;
      if (!authenticateRate(request, reply, 'google', username)) return reply;
      const challenge = request.cookies[cookie];
      if (!isSessionToken(challenge)) return errorReply(reply, 401, 'expired_challenge');
      const nonce = sessionHash(challenge);
      const subject = await verifyGoogle(credential, clientId, nonce.toString('base64url'), keys);
      if (!subject) return errorReply(reply, 401, 'invalid_google');
      const account = await accountFromSession(request);
      if ((account?.username ?? null) !== (username ?? null))
        return errorReply(reply, 409, 'account_changed');
      if (account) {
        const saved = await store.findCredentials(account.username);
        if (!password || !(await verifyPassword(password, saved?.passwordHash)))
          return errorReply(reply, 403, 'password_required');
      }
      const session = createSession();
      const result = await store.googleSession(subject, nonce, account?.id, session.hash, sessionExpiry());
      if (!result) return errorReply(reply, 409, 'google_conflict');
      reply.clearCookie(cookie, cookieOptions);
      setSession(reply, session.token);
      return { created: result.created };
    },
  );
}
