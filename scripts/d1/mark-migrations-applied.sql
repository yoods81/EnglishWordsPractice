-- Records migrations 0001–0025 as applied in wrangler's own table, so
-- "wrangler d1 migrations apply DB --remote" only runs migrations added after these. Changes no other table.
-- Safe to run twice (INSERT OR IGNORE). Run check-migrations.sql first.
CREATE TABLE IF NOT EXISTS d1_migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL);
INSERT OR IGNORE INTO d1_migrations (name) VALUES
  ('0001_users_and_word_ownership.sql'),
  ('0002_merge_vocab_spelling_pool.sql'),
  ('0003_admin_user_management.sql'),
  ('0004_upgraded_at.sql'),
  ('0005_user_progress.sql'),
  ('0006_koala_coins.sql'),
  ('0007_koala_account_sync.sql'),
  ('0008_email_system.sql'),
  ('0009_support.sql'),
  ('0010_word_pos_and_levels.sql'),
  ('0011_weekly_report.sql'),
  ('0012_email_as_login_id.sql'),
  ('0013_billing.sql'),
  ('0014_koala_items.sql'),
  ('0015_item_fit.sql'),
  ('0016_item_fit2d.sql'),
  ('0017_koala_sync_rev.sql'),
  ('0018_koala_house.sql'),
  ('0019_site_visits.sql'),
  ('0020_daily_usage.sql'),
  ('0021_trial.sql'),
  ('0022_typing_scores.sql'),
  ('0023_naplan.sql'),
  ('0024_naplan_coins.sql'),
  ('0025_naplan_item_edits.sql');
