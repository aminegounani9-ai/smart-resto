-- SmartResto initial multi-tenant foundation.
-- This file mirrors migration 20261231193824 already applied to the project.
-- Do not re-apply to the live database; Supabase migration history records it.

create type public.store_member_role as enum (
  'owner', 'manager', 'supervisor', 'cashier', 'waiter',
  'kitchen', 'stock_manager', 'accountant'
);

create type public.store_member_status as enum ('invited', 'active', 'suspended');

create table public.stores (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 2 and 120),
  business_type text not null check (business_type in ('restaurant', 'cafe', 'both')),
  currency character(3) not null default 'DZD',
  timezone text not null default 'Africa/Algiers',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.store_members (
  store_id uuid not null references public.stores(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete restrict,
  role public.store_member_role not null,
  status public.store_member_status not null default 'invited',
  invited_at timestamptz not null default now(),
  activated_at timestamptz,
  created_at timestamptz not null default now(),
  primary key (store_id, user_id),
  constraint active_members_must_be_activated
    check (status <> 'active' or activated_at is not null)
);

create table public.branches (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  name text not null check (length(trim(name)) between 2 and 120),
  address text,
  phone text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (store_id, id)
);

create index store_members_user_status_idx
  on public.store_members (user_id, status);
create index branches_store_active_idx
  on public.branches (store_id, is_active);

create or replace function public.has_store_access(p_store_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.store_members sm
    where sm.store_id = p_store_id
      and sm.user_id = (select auth.uid())
      and sm.status = 'active'
  );
$$;

create or replace function public.has_store_role(
  p_store_id uuid,
  p_roles public.store_member_role[]
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.store_members sm
    where sm.store_id = target_store_id
      and sm.user_id = (select auth.uid())
      and sm.status = 'active'
      and sm.role = any(p_roles)
  );
$$;

revoke all on function public.has_store_access(uuid) from public, anon;
revoke all on function public.has_store_role(uuid, public.store_member_role[]) from public, anon;
grant execute on function public.has_store_access(uuid) to authenticated;
grant execute on function public.has_store_role(uuid, public.store_member_role[]) to authenticated;

alter table public.stores enable row level security;
alter table public.store_members enable row level security;
alter table public.branches enable row level security;

revoke all on table public.stores from anon, authenticated;
revoke all on table public.store_members from anon, authenticated;
revoke all on table public.branches from anon, authenticated;
grant select on table public.stores to authenticated;
grant select on table public.store_members to authenticated;
grant select on table public.branches to authenticated;

create policy "stores_select_active_member"
  on public.stores for select to authenticated
  using (public.has_store_access(id));

create policy "store_members_select_self_or_managers"
  on public.store_members for select to authenticated
  using (
    user_id = (select auth.uid())
    or public.has_store_role(
      store_id,
      array['owner', 'manager']::public.store_member_role[]
    )
  );

create policy "branches_select_active_member"
  on public.branches for select to authenticated
  using (public.has_store_access(store_id));
