-- NAPLAN Prep Phase 9: admin edits of items (text fields), with history and revert.
-- The bank files are the starting point; the newest edit per item (for the same file version) replaces its text.
CREATE TABLE IF NOT EXISTS naplan_item_edits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id TEXT NOT NULL,
  base_version INTEGER NOT NULL,   -- file version the edit was made on
  seq INTEGER NOT NULL,            -- edit number on that file version (item version = base_version * 100 + seq)
  body TEXT,                       -- JSON of the edited fields; NULL = back to the file text
  note TEXT,
  by_user TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_naplan_edits_item ON naplan_item_edits (item_id, id);
