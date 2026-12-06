-- NAPLAN Prep (Phase 1, 2026-12-06, docs/naplan/plan-v2.md). Three new tables; existing tables are not changed.
-- Items, forms and rules are JSON files inside the Worker (worker/naplan/), not tables.
--
-- naplan_attempts: one Practice round or one Full Test sitting, for a signed-in account + child slot (0-3).
--   Guests are graded but not stored. status: active | paused | expired | submitted.
--   Times are server clock (ms). deadline_at is fixed at start: refresh / device clock changes cannot add time.
--   item_ids = JSON array of the items drawn (Practice) or the form's items (Full Test).
--   locked_parts = JSON array of Full Test part ids the student has locked (cannot go back).
-- naplan_answers: one row per (attempt, item). Same answer sent again only overwrites (Full Test) or is ignored
--   once answered (Practice). item_version keeps the version that was shown, so later edits do not change results.
--   day = Sydney date, for "not again on the same day". client_ts = when the browser chose the answer: a copy
--   re-sent after a dropped connection never replaces a newer answer.
-- naplan_item_flags: admin approve / disable / enable and student error reports, as a change log.
--   The current state of an item is the latest approve/unapprove (for its current version) and disable/enable row.
--
-- Undo (drops NAPLAN records only):
--   DROP TABLE IF EXISTS naplan_answers; DROP TABLE IF EXISTS naplan_attempts; DROP TABLE IF EXISTS naplan_item_flags;
CREATE TABLE IF NOT EXISTS naplan_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  slot INTEGER NOT NULL DEFAULT 0,
  mode TEXT NOT NULL,
  year INTEGER NOT NULL,
  domain TEXT NOT NULL,
  level TEXT,
  strand TEXT,
  form_id TEXT,
  form_version INTEGER,
  rules_version TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  item_ids TEXT NOT NULL DEFAULT '[]',
  locked_parts TEXT NOT NULL DEFAULT '[]',
  started_at INTEGER NOT NULL,
  deadline_at INTEGER,
  submitted_at INTEGER,
  score INTEGER,
  total INTEGER,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_naplan_attempts_user ON naplan_attempts (user_id, slot, mode, started_at);
CREATE INDEX IF NOT EXISTS idx_naplan_attempts_open ON naplan_attempts (user_id, slot, form_id, status);

CREATE TABLE IF NOT EXISTS naplan_answers (
  attempt_id TEXT NOT NULL,
  item_id TEXT NOT NULL,
  item_version INTEGER NOT NULL,
  answer TEXT,
  correct INTEGER,
  hints_used INTEGER NOT NULL DEFAULT 0,
  flagged INTEGER NOT NULL DEFAULT 0,
  ms INTEGER,
  day TEXT NOT NULL,
  saved_at INTEGER NOT NULL,
  client_ts INTEGER,
  PRIMARY KEY (attempt_id, item_id)
);
CREATE INDEX IF NOT EXISTS idx_naplan_answers_day ON naplan_answers (day, item_id);

CREATE TABLE IF NOT EXISTS naplan_item_flags (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id TEXT NOT NULL,
  item_version INTEGER NOT NULL,
  kind TEXT NOT NULL,
  reason TEXT,
  by_user TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_naplan_flags_item ON naplan_item_flags (item_id, created_at);
