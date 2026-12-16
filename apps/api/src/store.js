import { readFile } from 'node:fs/promises';
import { randomBytes, randomUUID } from 'node:crypto';
import pg from 'pg';

const migrationFile = new URL('../migrations/0001-initial.sql', import.meta.url);
const completionReward = 10;
const feiraBonus = 'ia-missao-extra';
const feiraPrice = 10;

const balanceSql = `coalesce((SELECT sum(coin_reward) FROM course.completions WHERE account_id = $1), 0)
                  - coalesce((SELECT sum(price) FROM course.purchases WHERE account_id = $1), 0)`;

async function feiraState(db, accountId) {
  const { rows: [row] } = await db.query(
    `SELECT 5 - count(*) AS lives,
            min(confirmed_at) + interval '2 hours' AS "nextLifeAt",
            ${balanceSql} AS coins,
            EXISTS (SELECT 1 FROM course.purchases WHERE account_id = $1 AND item_id = $2) AS bonus,
            now() AS "serverTime"
       FROM course.feira_mistakes
      WHERE account_id = $1 AND confirmed_at > now() - interval '2 hours'`,
    [accountId, feiraBonus],
  );
  return {
    lives: Number(row.lives), nextLifeAt: row.nextLifeAt?.getTime() ?? null,
    coins: Number(row.coins), bonus: row.bonus, serverTime: row.serverTime.getTime(),
  };
}

// Serialize purchases and graded mistakes across tabs and devices for this account.
async function changeFeira(pool, accountId, change) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('SELECT id FROM course.accounts WHERE id = $1 FOR UPDATE', [accountId]);
    const state = await feiraState(client, accountId);
    await change(client, state);
    const updated = await feiraState(client, accountId);
    await client.query('COMMIT');
    return updated;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export function createPool(connectionString) {
  return new pg.Pool({ connectionString, max: 10, connectionTimeoutMillis: 5000 });
}

export async function migrate(pool) {
  const sql = await readFile(migrationFile, 'utf8');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query("SELECT pg_advisory_xact_lock(hashtext('iandrade:course:migrate'))");
    await client.query(sql);
    await client.query(await readFile(new URL('../migrations/0002-google.sql', import.meta.url), 'utf8'));
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export function courseStore(pool) {
  return {
    async health() {
      await pool.query('SELECT 1 FROM course.accounts LIMIT 1');
    },

    async register(username, passwordHash, tokenHash, expiresAt) {
      const { rows } = await pool.query(
        `WITH account AS (
           INSERT INTO course.accounts (id, username, password_hash)
           VALUES ($1, $2, $3)
           ON CONFLICT (username) DO NOTHING
           RETURNING id, username, role
         ), session AS (
           INSERT INTO course.sessions (account_id, token_hash, expires_at)
           SELECT id, $4, $5 FROM account
         )
         SELECT username, role FROM account`,
        [randomUUID(), username, passwordHash, tokenHash, expiresAt],
      );
      return rows[0] ?? null;
    },

    async hasGoogle(accountId) {
      const result = await pool.query('SELECT 1 FROM course.google_accounts WHERE account_id=$1', [accountId]);
      return result.rowCount > 0;
    },

    async googleSession(subject, nonce, linkId, tokenHash, expiresAt) {
      const db = await pool.connect();
      try {
        await db.query('BEGIN');
        await db.query("SELECT pg_advisory_xact_lock(hashtext('course.google'), hashtext($1))", [subject]);
        const used = await db.query(
          "INSERT INTO course.google_nonces VALUES ($1,now()+interval '15 minutes') ON CONFLICT DO NOTHING", [nonce]);
        const { rows: [identity] } = await db.query(
          'SELECT account_id FROM course.google_accounts WHERE subject=$1', [subject]);
        if (!used.rowCount || (linkId && identity)) {
          await db.query('ROLLBACK');
          return null;
        }
        const created = !identity && !linkId;
        const id = identity?.account_id ?? linkId ?? randomUUID();
        if (created) {
          // No usable password. Keep the existing non-null password column and scrypt record size.
          await db.query('INSERT INTO course.accounts (id,username,password_hash) VALUES ($1,$2,$3)',
            [id, 'aluno_' + randomBytes(8).toString('hex'), randomBytes(80)]);
        }
        if (!identity) await db.query('INSERT INTO course.google_accounts(subject,account_id) VALUES ($1,$2)', [subject,id]);
        await db.query('INSERT INTO course.sessions(account_id,token_hash,expires_at) VALUES ($1,$2,$3)',[id,tokenHash,expiresAt]);
        await db.query('COMMIT');
        return {created};
      } catch(error) {
        await db.query('ROLLBACK');
        if (error.code === '23505') return null;
        throw error;
      } finally { db.release(); }
    },

    async findCredentials(username) {
      const { rows } = await pool.query(
        'SELECT id, username, role, password_hash AS "passwordHash" FROM course.accounts WHERE username = $1',
        [username],
      );
      return rows[0] ?? null;
    },

    async putSession(accountId, tokenHash, expiresAt) {
      await pool.query(
        'INSERT INTO course.sessions (account_id, token_hash, expires_at) VALUES ($1, $2, $3)',
        [accountId, tokenHash, expiresAt],
      );
    },

    async sessionAccount(tokenHash) {
      const { rows } = await pool.query(
        `SELECT a.id, a.username, a.role
         FROM course.sessions s
         JOIN course.accounts a ON a.id = s.account_id
         WHERE s.token_hash = $1 AND s.expires_at > now()`,
        [tokenHash],
      );
      return rows[0] ?? null;
    },

    async revokeSession(tokenHash) {
      await pool.query('DELETE FROM course.sessions WHERE token_hash = $1', [tokenHash]);
    },

    async purgeExpiredSessions() {
      await pool.query('DELETE FROM course.sessions WHERE expires_at <= now()');
      await pool.query('DELETE FROM course.google_nonces WHERE expires_at <= now()');
    },

    async progress(accountId) {
      const { rows } = await pool.query(
        `SELECT coalesce(array_agg(lesson_id ORDER BY completed_at, lesson_id), ARRAY[]::text[]) AS completed,
                ${balanceSql} AS coins
         FROM course.completions WHERE account_id = $1`,
        [accountId],
      );
      return { completed: rows[0].completed, coins: Number(rows[0].coins) };
    },

    async completeLesson(accountId, lessonId) {
      await pool.query(
        `INSERT INTO course.completions (account_id, lesson_id, coin_reward)
         VALUES ($1, $2, $3) ON CONFLICT (account_id, lesson_id) DO NOTHING`,
        [accountId, lessonId, completionReward],
      );
    },

    feiraState(accountId) {
      return feiraState(pool, accountId);
    },

    recordFeiraMistake(accountId, attemptId) {
      return changeFeira(pool, accountId, async (db, state) => {
        if (state.lives === 0) return;
        await db.query(
          `INSERT INTO course.feira_mistakes (account_id, attempt_id) VALUES ($1, $2)
           ON CONFLICT (account_id, attempt_id) DO NOTHING`,
          [accountId, attemptId],
        );
      });
    },

    importFeiraTimers(accountId, timers) {
      return changeFeira(pool, accountId, async (db, state) => {
        // Preserve remaining time from the same device. A guest import can only
        // consume this account's free life slots; it can never restore one.
        let free = state.lives;
        for (const { id, remainingMs } of timers.toSorted((a, b) => b.remainingMs - a.remainingMs)) {
          if (free === 0) break;
          const result = await db.query(
            `INSERT INTO course.feira_mistakes (account_id, attempt_id, confirmed_at)
             VALUES ($1, $2, now() - interval '2 hours' + $3::integer * interval '1 millisecond')
             ON CONFLICT (account_id, attempt_id) DO NOTHING`,
            [accountId, id, remainingMs],
          );
          free -= result.rowCount;
        }
      });
    },

    buyFeiraBonus(accountId) {
      return changeFeira(pool, accountId, async (db, state) => {
        if (state.bonus || state.coins < feiraPrice) return;
        await db.query('INSERT INTO course.purchases (account_id, item_id, price) VALUES ($1, $2, $3)',
          [accountId, feiraBonus, feiraPrice]);
      });
    },

    async adminSummary() {
      const { rows: [row] } = await pool.query(
        `WITH grouped AS (
           SELECT lesson_id AS id, count(*) AS completions, sum(coin_reward) AS coins
           FROM course.completions GROUP BY lesson_id
         )
         SELECT (SELECT count(*) FROM course.accounts) AS accounts,
                coalesce(sum(completions), 0) AS completions,
                coalesce(sum(coins), 0) AS coins,
                coalesce(jsonb_agg(jsonb_build_object('id', id, 'completions', completions) ORDER BY id), '[]'::jsonb) AS lessons
         FROM grouped`,
      );
      return {
        accounts: Number(row.accounts),
        completions: Number(row.completions),
        coins: Number(row.coins),
        lessons: row.lessons,
      };
    },

    async grantAdmin(username) {
      const { rowCount } = await pool.query(
        "UPDATE course.accounts SET role = 'admin' WHERE username = $1",
        [username],
      );
      return rowCount > 0;
    },
  };
}
