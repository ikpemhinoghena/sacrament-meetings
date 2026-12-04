import nextEnv from '@next/env';
import { neon } from '@neondatabase/serverless';
import { hash } from 'bcryptjs';
import { z } from 'zod';
import { createInterface, emitKeypressEvents } from 'node:readline';
import { randomUUID } from 'node:crypto';

nextEnv.loadEnvConfig(process.cwd());

function readEmail() {
  const input = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => input.question('Administrator email: ', (value) => {
    input.close();
    resolve(value);
  }));
}

function readPassword(prompt) {
  return new Promise((resolve, reject) => {
    let value = '';
    process.stdout.write(prompt);
    emitKeypressEvents(process.stdin);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    const finish = () => {
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdin.removeListener('keypress', onKey);
      process.stdout.write('\n');
    };
    const onKey = (text, key = {}) => {
      if (key.ctrl && key.name === 'c') {
        finish();
        reject(new Error('Administrator setup cancelled.'));
      } else if (key.name === 'return' || key.name === 'enter') {
        finish();
        resolve(value);
      } else if (key.name === 'backspace') {
        value = Array.from(value).slice(0, -1).join('');
      } else if (text && !key.ctrl && !key.meta && !/[\x00-\x1f\x7f]/.test(text)) {
        value += text;
      }
    };
    process.stdin.on('keypress', onKey);
  });
}

async function main() {
  if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL in .env.local before running setup.');
  const sql = neon(process.env.DATABASE_URL);
  await sql`CREATE TABLE IF NOT EXISTS bishopric_users (
    id UUID PRIMARY KEY,
    email VARCHAR(254) NOT NULL UNIQUE CHECK (email = lower(email)),
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
  if (process.argv.includes('--schema-only')) {
    console.log('Administrator table is ready.');
    return;
  }
  if (!process.stdin.isTTY) throw new Error('Run administrator setup in an interactive terminal for hidden password entry.');
  const parsedEmail = z.string().trim().toLowerCase().email().max(254).safeParse(await readEmail());
  if (!parsedEmail.success) throw new Error('Enter a valid administrator email address.');
  const password = await readPassword('Password (12+ characters, hidden): ');
  if (password.length < 12 || Buffer.byteLength(password, 'utf8') > 72) throw new Error('Use at least 12 characters and no more than 72 UTF-8 bytes.');
  if (password !== await readPassword('Confirm password (hidden): ')) throw new Error('Passwords did not match.');
  const passwordHash = await hash(password, 12);
  await sql`INSERT INTO bishopric_users (id, email, password_hash) VALUES (${randomUUID()}, ${parsedEmail.data}, ${passwordHash})`;
  console.log('Administrator account created. You can now sign in.');
}

main().catch((error) => {
  if (error.code === '23505') console.error('That administrator already exists. No account was changed.');
  else if (error.constructor === Error) console.error(error.message);
  else console.error('Administrator setup failed. Check the database connection and try again.');
  process.exitCode = 1;
});
