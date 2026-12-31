alter function public.platform_create_store_for_existing_user(text, text, text, text, text, text) set schema private;
grant usage on schema private to authenticated;
grant execute on function private.platform_create_store_for_existing_user(text, text, text, text, text, text) to authenticated;

create or replace function public.platform_create_store_for_existing_user(
  p_store_name text,
  p_business_type text,
  p_branch_name text,
  p_admin_email text,
  p_address text default null,
  p_phone text default null
)
returns table (
  created_store_id uuid,
  assigned_user_id uuid,
  membership_status text,
  created_branch_id uuid
)
language sql
security invoker
set search_path = ''
as $$
  select * from private.platform_create_store_for_existing_user(
    p_store_name, p_business_type, p_branch_name, p_admin_email, p_address, p_phone
  );
$$;
revoke all on function public.platform_create_store_for_existing_user(text, text, text, text, text, text) from public, anon;
grant execute on function public.platform_create_store_for_existing_user(text, text, text, text, text, text) to authenticated;
