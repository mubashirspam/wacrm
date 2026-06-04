#!/usr/bin/env node
'use strict';

/**
 * Migration runner — tracks and applies SQL migrations to a Supabase project.
 *
 * Usage:
 *   node scripts/migrate.js staging          — apply pending to staging (also used for local dev)
 *   node scripts/migrate.js prod             — apply pending to prod (requires confirmation)
 *   node scripts/migrate.js status staging
 *   node scripts/migrate.js status prod
 *
 * Requires .env.migrate (gitignored) — copy from .env.migrate.example and fill in.
 */

const { readFileSync, readdirSync, existsSync } = require('fs');
const { join } = require('path');
const { createInterface } = require('readline');

const ROOT = join(__dirname, '..');
const MIGRATIONS_DIR = join(ROOT, 'supabase', 'migrations');

// ---------------------------------------------------------------------------
// Config loading
// ---------------------------------------------------------------------------

function loadEnvMigrate() {
  const path = join(ROOT, '.env.migrate');
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

function projectRef(env) {
  // staging = shared dev+staging project, prod = production project
  const key = env === 'prod' ? 'PROD_PROJECT_REF' : 'STAGING_PROJECT_REF';
  const ref = process.env[key];
  if (!ref) throw new Error(`${key} is not set — add it to .env.migrate`);
  return ref;
}

// ---------------------------------------------------------------------------
// Supabase Management API — executes raw SQL on any project
// Requires a personal access token (supabase.com → Account → Access Tokens)
// ---------------------------------------------------------------------------

async function runSql(ref, query) {
  const token = process.env.SUPABASE_ACCESS_TOKEN;
  if (!token) throw new Error('SUPABASE_ACCESS_TOKEN not set in .env.migrate');

  const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase API ${res.status}: ${text}`);

  try {
    return JSON.parse(text);
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Migration tracking table
// Stored in the DB so it survives across machines and CI runs.
// RLS is enabled with no policies → anon/authenticated cannot read it.
// ---------------------------------------------------------------------------

const CREATE_TRACKING_TABLE = `
  CREATE TABLE IF NOT EXISTS _migrations (
    id          SERIAL       PRIMARY KEY,
    filename    TEXT         UNIQUE NOT NULL,
    applied_at  TIMESTAMPTZ  DEFAULT NOW()
  );
  ALTER TABLE _migrations ENABLE ROW LEVEL SECURITY;
`;

async function ensureTrackingTable(ref) {
  await runSql(ref, CREATE_TRACKING_TABLE);
}

async function appliedMigrations(ref) {
  const rows = await runSql(ref, 'SELECT filename FROM _migrations ORDER BY filename');
  return new Set(rows.map((r) => r.filename));
}

async function recordMigration(ref, filename) {
  const escaped = filename.replace(/'/g, "''");
  await runSql(ref, `INSERT INTO _migrations (filename) VALUES ('${escaped}') ON CONFLICT DO NOTHING`);
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function allMigrationFiles() {
  return readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith('.sql'))
    .sort();
}

async function confirm(msg) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(`${msg} [y/N] `, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase() === 'y');
    });
  });
}

// ---------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------

async function cmdApply(env) {
  const ref = projectRef(env);
  console.log(`\nTarget: ${env.toUpperCase()}  (project: ${ref})\n`);

  if (env === 'prod') {
    const ok = await confirm('⚠️  This is PRODUCTION. Apply migrations now?');
    if (!ok) { console.log('Aborted.'); return; }
    console.log('');
  }

  await ensureTrackingTable(ref);
  const applied = await appliedMigrations(ref);
  const all = allMigrationFiles();
  const pending = all.filter((f) => !applied.has(f));

  if (!pending.length) {
    console.log('✓ Already up to date — no pending migrations.\n');
    return;
  }

  console.log(`${pending.length} pending migration(s):\n`);
  pending.forEach((f) => console.log(`  · ${f}`));
  console.log('');

  for (const filename of pending) {
    process.stdout.write(`  Applying ${filename} ... `);
    const content = readFileSync(join(MIGRATIONS_DIR, filename), 'utf8');
    await runSql(ref, content);
    await recordMigration(ref, filename);
    console.log('✓');
  }

  console.log(`\n✓ Done — ${pending.length} migration(s) applied.\n`);
}

async function cmdStatus(env) {
  const ref = projectRef(env);
  console.log(`\nStatus: ${env.toUpperCase()}  (project: ${ref})\n`);

  await ensureTrackingTable(ref);
  const applied = await appliedMigrations(ref);
  const all = allMigrationFiles();

  for (const f of all) {
    const mark = applied.has(f) ? '✓' : '·';
    const label = applied.has(f) ? 'applied ' : 'PENDING ';
    console.log(`  ${mark} ${label}  ${f}`);
  }

  const pending = all.filter((f) => !applied.has(f));
  console.log(`\n  ${applied.size} applied, ${pending.length} pending\n`);
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

async function main() {
  loadEnvMigrate();

  const [cmd, envArg] = process.argv.slice(2);

  if (cmd === 'status') {
    const env = envArg;
    if (!['staging', 'prod'].includes(env)) {
      console.error('Usage: node scripts/migrate.js status <staging|prod>');
      process.exit(1);
    }
    await cmdStatus(env);
    return;
  }

  const env = cmd;
  if (!['staging', 'prod'].includes(env)) {
    console.error('Usage:');
    console.error('  node scripts/migrate.js <staging|prod>');
    console.error('  node scripts/migrate.js status <staging|prod>');
    process.exit(1);
  }

  await cmdApply(env);
}

main().catch((err) => {
  console.error('\n✗ Error:', err.message, '\n');
  process.exit(1);
});
