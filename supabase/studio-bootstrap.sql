-- Reference bootstrap for an EMPTY Supabase project. The deployed E-Store already has these tables.
-- Do not combine with the legacy partner schema.
begin;
create table public.products (
 slug text primary key, title text not null, price numeric(12,2) not null check(price >= 0),
 is_active boolean not null default false, lemon_squeezy_product_id text, created_at timestamptz default now()
);
create table public.favorites (
 user_id uuid references auth.users(id) on delete cascade, slug text references public.products(slug),
 primary key(user_id,slug)
);
create table public.reading_progress (
 user_id uuid references auth.users(id) on delete cascade, slug text references public.products(slug),
 chapter integer not null check(chapter between 0 and 5), primary key(user_id,slug)
);
create table public.orders (
 lemon_order_id text primary key,customer_email text not null,customer_name text,variant_id bigint not null,
 total_usd numeric(12,2) not null check(total_usd>=0),status text not null check(status in ('paid','refunded','partial_refund')),
 test_mode boolean not null,created_at timestamptz default now()
);
alter table public.products enable row level security;
alter table public.favorites enable row level security;
alter table public.reading_progress enable row level security;
alter table public.orders enable row level security;
revoke all on table public.products,public.favorites,public.reading_progress,public.orders from public,anon,authenticated;
grant select on table public.products to anon,authenticated;
grant select,insert,delete on table public.favorites to authenticated;
grant select,insert,update on table public.reading_progress to authenticated;
grant select,insert,update on table public.orders to service_role;
create policy active_products on public.products for select to anon,authenticated using(is_active);
create policy personal_favorites on public.favorites for all to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
create policy personal_progress on public.reading_progress for all to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
insert into public.products(slug,title,price,is_active,lemon_squeezy_product_id) values
 ('agent-reliability-lab','Agent Reliability Lab',9,true,'1543190'),
 ('seven-cups','Seven Cups, Five Left',0,true,null),
 ('agent-test-planner','Agent Test Planner',0,true,null),
 ('tool-permissions','Tool Permissions Checklist',0,true,null);
commit;
