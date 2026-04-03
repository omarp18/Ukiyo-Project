create table if not exists public.customer_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  profile jsonb not null default '{}'::jsonb,
  cart_items jsonb not null default '[]'::jsonb,
  checkout jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default timezone('utc', now())
);

alter table public.customer_state enable row level security;

create policy "Users can read their own state"
on public.customer_state
for select
using (auth.uid() = user_id);

create policy "Users can insert their own state"
on public.customer_state
for insert
with check (auth.uid() = user_id);

create policy "Users can update their own state"
on public.customer_state
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
