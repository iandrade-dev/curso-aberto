import { buildApp } from './app.js';
import { readConfig } from './config.js';
import { courseStore, createPool } from './store.js';

const config = await readConfig();
const pool = createPool(config.databaseUrl);
const store = courseStore(pool);
const app = await buildApp({ ...config, store, logger: true });

pool.on('error', (error) => app.log.error({ code: error.code }, 'course database connection failed'));

function purgeSessions() {
  store.purgeExpiredSessions().catch((error) => {
    app.log.warn({ code: error.code }, 'course session cleanup failed');
  });
}

const cleanup = setInterval(purgeSessions, 60 * 60_000);
cleanup.unref();
app.addHook('onClose', async () => {
  clearInterval(cleanup);
  await pool.end();
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, async () => {
    try {
      await app.close();
    } catch {
      process.exitCode = 1;
    }
  });
}

try {
  await app.listen({ host: config.host, port: config.port });
} catch (error) {
  app.log.error({ code: error.code }, 'course API failed to start');
  await app.close();
  process.exitCode = 1;
}
