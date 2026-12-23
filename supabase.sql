-- Run this in the Supabase SQL editor before using leads, reports, or the daily AI cap.

create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  lines jsonb not null,
  created_at timestamptz not null default now()
);

grant select, insert on table public.reports to service_role;

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  company text,
  role text,
  spend_band text,
  report_id uuid references reports(id),
  intent text not null default 'save_report',
  created_at timestamptz not null default now()
);

alter table reports enable row level security;
alter table leads enable row level security;

create table if not exists daily_usage (
  day date primary key,
  calls int not null default 0
);

alter table daily_usage enable row level security;

create or replace function bump_usage(p_day date, p_limit int)
returns boolean
language plpgsql
as $$
begin
  insert into daily_usage (day, calls) values (p_day, 0)
  on conflict (day) do nothing;

  update daily_usage
  set calls = calls + 1
  where day = p_day and calls < p_limit;

  return found;
end;
$$;
