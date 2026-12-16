import { readFile } from 'node:fs/promises';

const defaultCatalog = new URL('../../../src/data/curso-aulas.json', import.meta.url);
const lessonIdPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function databaseUrl(env = process.env) {
  if (!env.DATABASE_URL) throw new Error('DATABASE_URL é necessária.');
  return env.DATABASE_URL;
}

export async function readConfig(env = process.env) {
  if (!env.COURSE_ORIGIN) throw new Error('COURSE_ORIGIN é necessária.');
  const origin = new URL(env.COURSE_ORIGIN);
  if (origin.origin !== env.COURSE_ORIGIN || !['http:', 'https:'].includes(origin.protocol)) {
    throw new Error('COURSE_ORIGIN deve ser uma origem HTTP(S) exata, sem caminho nem barra final.');
  }
  if (env.NODE_ENV === 'production' && origin.protocol !== 'https:') {
    throw new Error('COURSE_ORIGIN precisa usar HTTPS em produção.');
  }
  const extraOrigins = env.COURSE_EXTRA_ORIGINS?.split(',').map(value => value.trim()).filter(Boolean) || [];
  for (const value of extraOrigins) {
    const url = new URL(value);
    if (url.origin !== value || url.protocol !== origin.protocol) {
      throw new Error('Use origens exatas com o mesmo protocolo de COURSE_ORIGIN.');
    }
  }
  const port = Number(env.PORT ?? 4311);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT é inválida.');
  const catalog = JSON.parse(await readFile(env.COURSE_CATALOG || defaultCatalog, 'utf8'));
  if (!Array.isArray(catalog)) throw new Error('O catálogo do curso deve ser uma lista.');
  const lessonIds = new Set();
  const catalogById = new Map();
  for (const lesson of catalog) {
    const { id, title } = lesson;
    if (!isLessonId(id) || typeof title !== 'string' || !title.trim() || lessonIds.has(id)) {
      throw new Error('O catálogo contém uma aula inválida ou repetida.');
    }
    lessonIds.add(id);
    catalogById.set(id, lesson);
  }
  // Uma instalação que atende também um cliente anterior pode manter o contrato de leitura dele.
  const previousLessons = new Map();
  if (env.COURSE_PREVIOUS_CATALOG) {
    for (const lesson of JSON.parse(await readFile(env.COURSE_PREVIOUS_CATALOG, 'utf8'))) {
      if (!lessonIds.has(lesson.id) || previousLessons.has(lesson.id)) throw new Error('Catálogo anterior incompatível.');
      previousLessons.set(lesson.id, lesson);
    }
  }
  lessonIds.add('piloto-retencao');
  return {
    googleClientId: env.COURSE_GOOGLE_CLIENT_ID?.trim() || undefined,
    databaseUrl: databaseUrl(env),
    host: env.HOST || '127.0.0.1',
    port,
    origin: origin.origin,
    extraOrigins,
    previousLessons,
    secureCookie: origin.protocol === 'https:',
    trustProxy: env.COURSE_TRUST_PROXY?.split(',').map(value => value.trim()).filter(Boolean) || false,
    lessonIds,
    releasedLessons: catalogById,
  };
}

export function isLessonId(id) {
  return typeof id === 'string' && id.length <= 100 && lessonIdPattern.test(id);
}
