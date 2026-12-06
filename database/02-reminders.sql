-- WINGRA step 3: phone notification addresses, reminder settings, and a 15-minute timer
create table if not exists public.push_subs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  device text,
  created_at timestamptz not null default now()
);
create table if not exists public.push_prefs (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  remind text not null default '19:00',
  tz text not null default 'Asia/Dubai',
  active boolean not null default true,
  first_sent date,
  second_sent date,
  updated_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
alter table public.push_prefs enable row level security;
drop policy if exists "owner only" on public.push_subs;
drop policy if exists "owner only" on public.push_prefs;
create policy "owner only" on public.push_subs for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "owner only" on public.push_prefs for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke all on public.push_subs from anon;
revoke all on public.push_prefs from anon;
grant select, insert, update, delete on public.push_subs to authenticated;
grant select, insert, update, delete on public.push_prefs to authenticated;

create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.unschedule('wingra-reminders') where exists (select 1 from cron.job where jobname = 'wingra-reminders');
select cron.schedule('wingra-reminders', '*/15 * * * *', $$
  select net.http_post(
    url := 'https://qsgthfukegdcrrjxnlib.supabase.co/functions/v1/send-reminders',
    headers := '{"Content-Type":"application/json"}'::jsonb,
    body := '{"cron":true}'::jsonb)
$$);
