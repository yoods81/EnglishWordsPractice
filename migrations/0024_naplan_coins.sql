-- NAPLAN Prep Phase 6 (2026-12-07): coins paid for NAPLAN, one row per thing that can pay once.
--   key "i:<itemId>"  = the first time this child answered that Practice question (n = coins, 0 when wrong or over the day's cap)
--   key "f:<formId>"  = Full Test completion bonus, once per test form (ref = the attempt that earned it)
-- The primary key makes every award happen once, whatever the browser sends again. day = Sydney date (daily cap).
-- The wallet itself stays in the app (koala wallet, keyed coins "nap:<slot>:<key>"); this table only decides the amount.
--
-- Undo: DROP TABLE IF EXISTS naplan_coins;
CREATE TABLE IF NOT EXISTS naplan_coins (
  user_id TEXT NOT NULL,
  slot INTEGER NOT NULL DEFAULT 0,
  key TEXT NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  day TEXT NOT NULL,
  ref TEXT,
  at INTEGER NOT NULL,
  PRIMARY KEY (user_id, slot, key)
);
CREATE INDEX IF NOT EXISTS idx_naplan_coins_day ON naplan_coins (user_id, slot, day);
