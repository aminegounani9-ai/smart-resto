-- Platform-level administration and controlled tenant provisioning.
create policy platform_admins_select_self on public.platform_admins for select to authenticated using (user_id = (select auth.uid()));

create or replace function private.is_platform_admin()
returns boolean language sql stable security invoker set search_path = ''
as $$
  select exists (select 1 from public.platform_admins pa where pa.user_id = (select auth.uid()) and pa.role in ('owner', 'super_admin'));
$$;
grant usage on schema private to authenticated;
grant execute on function private.is_platform_admin() to authenticated;

drop policy if exists stores_select_active_member on public.stores;
create policy stores_select_active_member on public.stores for select to authenticated
using (private.has_store_access(id) or created_by = (select auth.uid()) or private.is_platform_admin());
create policy platform_admins_select_all_memberships on public.store_members for select to authenticated using (private.is_platform_admin());
create policy platform_admins_select_all_branches on public.branches for select to authenticated using (private.is_platform_admin());

create or replace function public.platform_create_store_for_existing_user(
  p_store_name text, p_business_type text, p_branch_name text, p_admin_email text,
  p_address text default null, p_phone text default null
)
returns table (created_store_id uuid, assigned_user_id uuid, membership_status text, created_branch_id uuid)
language plpgsql security definer set search_path = ''
as $$
declare
  v_actor uuid := auth.uid(); v_user_id uuid; v_confirmed_at timestamptz;
  v_store_id uuid; v_branch_id uuid; v_status public.store_member_status;
begin
  if v_actor is null then raise exception 'Authentication required' using errcode = '42501'; end if;
  if not exists (select 1 from public.platform_admins pa where pa.user_id = v_actor and pa.role in ('owner', 'super_admin')) then
    raise exception 'Platform administrator access required' using errcode = '42501';
  end if;
  if p_store_name is null or length(trim(p_store_name)) not between 2 and 120 then raise exception 'Store name must contain 2 to 120 characters' using errcode = '22023'; end if;
  if p_branch_name is null or length(trim(p_branch_name)) not between 2 and 120 then raise exception 'Branch name must contain 2 to 120 characters' using errcode = '22023'; end if;
  if p_business_type not in ('restaurant', 'cafe', 'both') then raise exception 'Invalid business type' using errcode = '22023'; end if;
  if p_admin_email is null or length(trim(p_admin_email)) > 254 or position('@' in p_admin_email) < 2 then raise exception 'A valid existing admin email is required' using errcode = '22023'; end if;
  select u.id, u.email_confirmed_at into v_user_id, v_confirmed_at from auth.users u where lower(u.email) = lower(trim(p_admin_email)) limit 1;
  if v_user_id is null then raise exception 'No SmartResto account exists for this email. Ask the admin to register first.' using errcode = 'P0002'; end if;
  v_status := case when v_confirmed_at is null then 'invited'::public.store_member_status else 'active'::public.store_member_status end;
  insert into public.stores(name, business_type, created_by) values (trim(p_store_name), p_business_type, v_actor) returning id into v_store_id;
  insert into public.store_members(store_id, user_id, role, status, activated_at)
  values (v_store_id, v_user_id, 'owner', v_status, case when v_status = 'active' then now() else null end);
  insert into public.branches(store_id, name, address, phone)
  values (v_store_id, trim(p_branch_name), nullif(trim(coalesce(p_address, '')), ''), nullif(trim(coalesce(p_phone, '')), ''))
  returning id into v_branch_id;
  return query select v_store_id, v_user_id, v_status::text, v_branch_id;
end;
$$;
revoke all on function public.platform_create_store_for_existing_user(text, text, text, text, text, text) from public, anon;
grant execute on function public.platform_create_store_for_existing_user(text, text, text, text, text, text) to authenticated;
