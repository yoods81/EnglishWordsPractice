-- Read only. ok = 1: the database already has every table/column this migration creates. ok = NULL: data-only migration.
-- Every row must be 1 or NULL before running mark-migrations-applied.sql.
SELECT '0001_users_and_word_ownership.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='users') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='special_codes') AND EXISTS(SELECT 1 FROM pragma_table_info('shared_words') WHERE name='owner_id')) AS ok, '' AS note;
SELECT '0002_merge_vocab_spelling_pool.sql' AS migration, NULL AS ok, 'data only: nothing to check' AS note;
SELECT '0003_admin_user_management.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='upgrade_requests') AND EXISTS(SELECT 1 FROM pragma_table_info('special_codes') WHERE name='target_user_id')) AS ok, '' AS note;
SELECT '0004_upgraded_at.sql' AS migration, (EXISTS(SELECT 1 FROM pragma_table_info('users') WHERE name='upgraded_at')) AS ok, '' AS note;
SELECT '0005_user_progress.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='user_progress')) AS ok, '' AS note;
SELECT '0006_koala_coins.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='koala_grants') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='user_koala')) AS ok, '' AS note;
SELECT '0007_koala_account_sync.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='user_rewards')) AS ok, '' AS note;
SELECT '0008_email_system.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='email_tokens') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='email_log') AND EXISTS(SELECT 1 FROM pragma_table_info('users') WHERE name='email') AND EXISTS(SELECT 1 FROM pragma_table_info('users') WHERE name='email_verified_at')) AS ok, '' AS note;
SELECT '0009_support.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='support_tickets') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='support_messages') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='customer_notes') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='site_settings')) AS ok, '' AS note;
SELECT '0010_word_pos_and_levels.sql' AS migration, (EXISTS(SELECT 1 FROM pragma_table_info('shared_words') WHERE name='pos')) AS ok, '' AS note;
SELECT '0011_weekly_report.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='weekly_report_prefs')) AS ok, '' AS note;
SELECT '0012_email_as_login_id.sql' AS migration, NULL AS ok, 'data only: nothing to check' AS note;
SELECT '0013_billing.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='subscriptions') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='stripe_events')) AS ok, '' AS note;
SELECT '0014_koala_items.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='item_categories') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='items')) AS ok, '' AS note;
SELECT '0015_item_fit.sql' AS migration, (EXISTS(SELECT 1 FROM pragma_table_info('items') WHERE name='fit_json')) AS ok, '' AS note;
SELECT '0016_item_fit2d.sql' AS migration, (EXISTS(SELECT 1 FROM pragma_table_info('items') WHERE name='fit2d_json')) AS ok, '' AS note;
SELECT '0017_koala_sync_rev.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='sync_stats') AND EXISTS(SELECT 1 FROM pragma_table_info('user_rewards') WHERE name='rev') AND EXISTS(SELECT 1 FROM pragma_table_info('user_progress') WHERE name='rev')) AS ok, '' AS note;
SELECT '0018_koala_house.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='house_saves') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='config_log')) AS ok, '' AS note;
SELECT '0019_site_visits.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='site_visits')) AS ok, '' AS note;
SELECT '0020_daily_usage.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='daily_usage')) AS ok, '' AS note;
SELECT '0021_trial.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='trials') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='extract_usage')) AS ok, '' AS note;
SELECT '0022_typing_scores.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='typing_scores')) AS ok, '' AS note;
SELECT '0023_naplan.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='naplan_attempts') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='naplan_answers') AND EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='naplan_item_flags')) AS ok, '' AS note;
SELECT '0024_naplan_coins.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='naplan_coins')) AS ok, '' AS note;
SELECT '0025_naplan_item_edits.sql' AS migration, (EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='naplan_item_edits')) AS ok, '' AS note;
