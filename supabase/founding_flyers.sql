-- ============================================================
-- Souk n Story · Founding Flyer / Souk Passport waitlist
-- Run once in Supabase: SQL Editor → New query → paste → Run.
-- ============================================================

create table if not exists public.founding_flyers (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  phone text not null unique,          -- 10 digits, US
  email text,
  zip text,
  crave_dishes text[] not null default '{}',  -- ids from app/(food)/dishes.js, up to 3
  crave_other text,                          -- free-text dish request
  sms_consent boolean not null default false,
  is_founding boolean not null default true,  -- signed up before Feb 15, 2027
  source text default 'coming-soon',
  created_at timestamptz not null default now()
);

alter table public.founding_flyers enable row level security;

-- The website may add sign-ups but can never read the list.
-- (If you set SUPABASE_SERVICE_ROLE_KEY on Vercel, the API uses that and skips RLS;
--  this policy lets the public anon key work too.)
drop policy if exists "website can add sign-ups" on public.founding_flyers;
create policy "website can add sign-ups"
  on public.founding_flyers for insert
  to anon
  with check (true);

-- If you created the table before the dish question existed, this adds the new columns:
alter table public.founding_flyers add column if not exists zip text;
alter table public.founding_flyers add column if not exists crave_dishes text[] not null default '{}';
alter table public.founding_flyers add column if not exists crave_other text;

-- Most-wanted dishes (run any time in the SQL Editor):
-- select dish, count(*) as votes
--   from public.founding_flyers, unnest(crave_dishes) as dish
--  group by dish order by votes desc;
-- Write-in requests:
-- select crave_other, zip, created_at from public.founding_flyers
--  where crave_other is not null order by created_at desc;
