import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const deriveKey = promisify(scrypt);
const settings = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 ** 2 };
const keyLength = 64;
const saltLength = 16;
const absentAccount = Buffer.alloc(saltLength + keyLength);

export function normalizeUsername(username) {
  return username.trim().toLowerCase();
}

export async function hashPassword(password) {
  const salt = randomBytes(saltLength);
  const derived = await deriveKey(password, salt, keyLength, settings);
  return Buffer.concat([salt, derived]);
}

export async function verifyPassword(password, stored) {
  const hasCredentials = Buffer.isBuffer(stored) && stored.length === absentAccount.length;
  const record = hasCredentials ? stored : absentAccount;
  const salt = record.subarray(0, saltLength);
  const supplied = await deriveKey(password, salt, keyLength, settings);
  return timingSafeEqual(supplied, record.subarray(saltLength)) && hasCredentials;
}

export function createSession() {
  const token = randomBytes(32).toString('base64url');
  return { token, hash: sessionHash(token) };
}

export function sessionHash(token) {
  return createHash('sha256').update(token, 'ascii').digest();
}

export function isSessionToken(token) {
  return typeof token === 'string' && /^[A-Za-z0-9_-]{43}$/.test(token);
}
