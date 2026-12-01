-- ============================================================
-- Souk n Story · website feedback
-- Run once in Supabase: SQL Editor → New query → paste → Run.
-- ============================================================

create table if not exists public.site_feedback (
  id uuid primary key default gen_random_uuid(),
  message text not null,
  email text,
  page text default 'coming-soon',
  created_at timestamptz not null default now()
);

alter table public.site_feedback enable row level security;

-- The website may add feedback but can never read it.
drop policy if exists "website can add feedback" on public.site_feedback;
create policy "website can add feedback"
  on public.site_feedback for insert
  to anon
  with check (true);

-- Read it any time in the SQL Editor:
-- select created_at, message, email from public.site_feedback order by created_at desc;
