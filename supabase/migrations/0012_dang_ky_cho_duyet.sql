-- Gia phả số v1.105: tài khoản tự đăng ký hiện ở danh sách thành viên (chờ duyệt, lên đầu), kèm họ tên và lời giới thiệu người đăng ký ghi lúc đăng ký.
drop function if exists public.gp_ds_thanh_vien();
create function public.gp_ds_thanh_vien()
returns table (r_user_id uuid, r_email text, r_vai_tro text, r_ten text, r_tao_luc timestamptz, r_nguoi_id text, r_ghi_chu text)
language plpgsql stable security definer set search_path = public, auth as
$$
begin
  if public.gp_vai_tro_cua_toi() is distinct from 'admin' then
    raise exception 'Chỉ Quản trị mới xem được danh sách thành viên' using errcode = '42501';
  end if;
  return query
    select u.id, u.email::text, v.vai_tro,
           coalesce(nullif(v.ten, ''), nullif(left(u.raw_user_meta_data ->> 'ten', 60), '')),
           u.created_at, v.nguoi_id,
           nullif(left(u.raw_user_meta_data ->> 'ghi_chu', 300), '')
    from auth.users u left join public.gp_vai_tro v on v.user_id = u.id
    order by case when v.vai_tro is null then -1 when v.vai_tro = 'admin' then 0 when v.vai_tro = 'editor' then 1 when v.vai_tro = 'member' then 2 else 3 end, u.created_at;
end
$$;
revoke all on function public.gp_ds_thanh_vien() from public, anon;
grant execute on function public.gp_ds_thanh_vien() to authenticated;
