-- Retrait définitif des alertes Telegram de Séjoura.
-- La migration historique 20260828_subscription_expired_telegram.sql est conservée
-- pour préserver l'historique immuable des migrations déjà appliquées.
DROP TRIGGER IF EXISTS trg_subscription_expired ON public.subscriptions;
DROP FUNCTION IF EXISTS public.notify_subscription_expired();
DROP TABLE IF EXISTS public.telegram_alerts;
