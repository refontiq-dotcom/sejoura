-- Suppression des derniers paramètres de configuration Telegram.
-- La table billing_configs est vide au moment de cette migration.
ALTER TABLE public.billing_configs
  DROP COLUMN IF EXISTS telegram_bot_token,
  DROP COLUMN IF EXISTS telegram_chat_id,
  DROP COLUMN IF EXISTS telegram_admin_url;
