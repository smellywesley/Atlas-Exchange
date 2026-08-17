create table if not exists public.exchange_plan_snapshots (
  id uuid primary key default gen_random_uuid(),
  resume_token_hash text not null unique
    check (resume_token_hash ~ '^[0-9a-f]{64}$'),
  label text
    check (label is null or char_length(label) between 1 and 120),
  plan_data jsonb not null,
  version integer not null default 1
    check (version > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '30 days'),
  check (expires_at > created_at)
);

alter table public.exchange_plan_snapshots enable row level security;

revoke all on table public.exchange_plan_snapshots from anon, authenticated;

create index if not exists exchange_plan_snapshots_expires_at_idx
  on public.exchange_plan_snapshots (expires_at);

comment on table public.exchange_plan_snapshots is
  'Anonymous exchange-plan snapshots accessed with a server-verified capability token.';

comment on column public.exchange_plan_snapshots.resume_token_hash is
  'SHA-256 hash of the one-time-disclosed resume token; the raw token is never stored.';
