// Remote D1 baseline (2026-12-22): the live database got its migrations by hand ("d1 execute --file"), so wrangler's
// own record (table d1_migrations) is empty and "d1 migrations apply --remote" tries 0001 again and fails
// ("duplicate column name: owner_id"). This writes two SQL files from migrations/:
//   check-migrations.sql          — one row per migration: does the live DB already have what it creates? (read only)
//   mark-migrations-applied.sql   — records every migration as applied (INSERT OR IGNORE, changes no other table)
// Run: node scripts/d1/make-baseline.mjs   (again after adding a migration, before the next baseline)
import fs from "node:fs";
const dir = new URL("../../migrations/", import.meta.url), out = new URL("./", import.meta.url);
const files = fs.readdirSync(dir).filter((f) => /^\d{4}_.+\.sql$/.test(f)).sort();
const q = (s) => "'" + s.replace(/'/g, "''") + "'";
const rows = files.map((f) => {
  const sql = fs.readFileSync(new URL(f, dir), "utf8").replace(/--[^\n]*/g, "");
  const tests = [];
  for (const m of sql.matchAll(/CREATE TABLE(?: IF NOT EXISTS)?\s+([a-z_0-9]+)/gi)) tests.push(`EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name=${q(m[1])})`);
  for (const m of sql.matchAll(/ALTER TABLE\s+([a-z_0-9]+)\s+ADD COLUMN\s+([a-z_0-9]+)/gi)) tests.push(`EXISTS(SELECT 1 FROM pragma_table_info(${q(m[1])}) WHERE name=${q(m[2])})`);
  const what = tests.length ? `(${tests.join(" AND ")})` : "NULL";
  return `SELECT ${q(f)} AS migration, ${what} AS ok, ${q(tests.length ? "" : "data only: nothing to check")} AS note`;
});
fs.writeFileSync(new URL("check-migrations.sql", out),
  "-- Read only. ok = 1: the database already has every table/column this migration creates. ok = NULL: data-only migration.\n" +
  "-- Every row must be 1 or NULL before running mark-migrations-applied.sql.\n" + rows.join(";\n") + ";\n");
fs.writeFileSync(new URL("mark-migrations-applied.sql", out),
  "-- Records migrations " + files[0].slice(0, 4) + "–" + files.at(-1).slice(0, 4) + " as applied in wrangler's own table, so\n" +
  "-- \"wrangler d1 migrations apply DB --remote\" only runs migrations added after these. Changes no other table.\n" +
  "-- Safe to run twice (INSERT OR IGNORE). Run check-migrations.sql first.\n" +
  "CREATE TABLE IF NOT EXISTS d1_migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL);\n" +
  "INSERT OR IGNORE INTO d1_migrations (name) VALUES\n" + files.map((f) => `  (${q(f)})`).join(",\n") + ";\n");
console.log(`${files.length} migrations → scripts/d1/check-migrations.sql, scripts/d1/mark-migrations-applied.sql`);
