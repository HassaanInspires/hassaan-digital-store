begin;

create table public.editions_sandbox_orders (
  transaction_id text primary key check (transaction_id ~ '^txn_[a-z0-9]{26}$'),
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  revoked_at timestamptz,
  check (revoked_at is null or revoked_at >= created_at)
);

create index editions_sandbox_orders_user_idx on public.editions_sandbox_orders (user_id, created_at desc);

create table public.editions_store_owners (
  email text primary key check (email = lower(email))
);

alter table public.editions_sandbox_orders enable row level security;
alter table public.editions_store_owners enable row level security;
revoke all on public.editions_sandbox_orders, public.editions_store_owners from public, anon, authenticated;
grant select on public.editions_sandbox_orders to authenticated;
grant select, insert, update on public.editions_sandbox_orders to service_role;
grant select on public.editions_store_owners to service_role;

create policy "Customers can read their own sandbox orders"
  on public.editions_sandbox_orders for select to authenticated
  using ((select auth.uid()) = user_id);

commit;
