-- Run once in Supabase → SQL Editor
create table if not exists crm_data (
  key  text primary key,
  data jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- New projects don't expose new tables to the API automatically: grant it here.
grant select, insert, update, delete on table crm_data to anon, authenticated;

-- No auth yet: allow the anon key to read/write this one table.
-- WARNING: anyone who has the site URL + anon key can read and edit this data.
alter table crm_data enable row level security;
drop policy if exists "anon full access" on crm_data;
create policy "anon full access" on crm_data
  for all to anon using (true) with check (true);
