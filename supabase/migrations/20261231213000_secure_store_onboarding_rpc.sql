create or replace function public.create_store_for_current_user(p_store_name text,p_business_type text,p_branch_name text,p_address text default null,p_phone text default null)
returns table(store_id uuid,branch_id uuid) language plpgsql security definer set search_path='' as $$
declare v_user_id uuid:=auth.uid();v_store_id uuid;v_branch_id uuid;
begin
 if v_user_id is null then raise exception 'Authentication required' using errcode='42501';end if;
 if p_store_name is null or length(trim(p_store_name)) not between 2 and 120 then raise exception 'Store name must contain 2 to 120 characters' using errcode='22023';end if;
 if p_branch_name is null or length(trim(p_branch_name)) not between 2 and 120 then raise exception 'Branch name must contain 2 to 120 characters' using errcode='22023';end if;
 if p_business_type not in('restaurant','cafe','both') then raise exception 'Invalid business type' using errcode='22023';end if;
 insert into public.stores(name,business_type,created_by) values(trim(p_store_name),p_business_type,v_user_id) returning id into v_store_id;
 insert into public.store_members(store_id,user_id,role,status,activated_at) values(v_store_id,v_user_id,'owner','active',now());
 insert into public.branches(store_id,name,address,phone) values(v_store_id,trim(p_branch_name),nullif(trim(coalesce(p_address,'')),''),nullif(trim(coalesce(p_phone,'')),'')) returning id into v_branch_id;
 return query select v_store_id,v_branch_id;
end;$$;
revoke all on function public.create_store_for_current_user(text,text,text,text,text) from public,anon;
grant execute on function public.create_store_for_current_user(text,text,text,text,text) to authenticated;
