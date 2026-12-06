-- WINGRA step 2: one private row of progress per user, plus a private folder for writing photos
create table if not exists public.progress (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
drop policy if exists "own progress read" on public.progress;
drop policy if exists "own progress add" on public.progress;
drop policy if exists "own progress change" on public.progress;
create policy "own progress read" on public.progress for select to authenticated using (auth.uid() = user_id);
create policy "own progress add" on public.progress for insert to authenticated with check (auth.uid() = user_id);
create policy "own progress change" on public.progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.progress to authenticated;

insert into storage.buckets (id, name, public) values ('writing', 'writing', false) on conflict (id) do nothing;
drop policy if exists "own writing photos read" on storage.objects;
drop policy if exists "own writing photos add" on storage.objects;
drop policy if exists "own writing photos change" on storage.objects;
drop policy if exists "own writing photos remove" on storage.objects;
create policy "own writing photos read" on storage.objects for select to authenticated using (bucket_id = 'writing' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own writing photos add" on storage.objects for insert to authenticated with check (bucket_id = 'writing' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own writing photos change" on storage.objects for update to authenticated using (bucket_id = 'writing' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own writing photos remove" on storage.objects for delete to authenticated using (bucket_id = 'writing' and (storage.foldername(name))[1] = auth.uid()::text);
