import { databaseUrl } from './config.js';
import { normalizeUsername } from './credentials.js';
import { courseStore, createPool, migrate } from './store.js';

const [command, username] = process.argv.slice(2);
const pool = createPool(databaseUrl());
try {
  if (command === 'migrate') {
    await migrate(pool);
    console.log('Banco do curso preparado.');
  } else if (command === 'admin:grant' && username && /^[A-Za-z0-9_-]{3,30}$/.test(username)) {
    if (!await courseStore(pool).grantAdmin(normalizeUsername(username))) {
      throw new Error('A conta precisa existir antes de receber acesso administrativo.');
    }
    console.log('Acesso administrativo concedido.');
  } else {
    throw new Error('Use migrate ou admin:grant <usuário>.');
  }
} finally {
  await pool.end();
}
