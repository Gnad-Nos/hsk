-- Chạy một lần trong Supabase > SQL Editor.
-- Mời ai:      insert into public.invited (email) values ('ten@gmail.com');
-- Thôi mời ai: delete from public.invited where email = 'ten@gmail.com';   (mất quyền ngay)

create table public.invited (
  email text primary key check (email = lower(trim(email)))
);

create table public.progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  key     text not null check (key ~ '^hsk[a-z0-9:-]{1,40}$'),
  value   text not null check (char_length(value) <= 40),
  primary key (user_id, key)
);

-- Đúng khi người đang đăng nhập có email đã xác minh và nằm trong danh sách mời.
-- Đọc thẳng auth.users chứ không tin email trong token.
create function public.is_invited() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.users u join public.invited i on i.email = lower(u.email)
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null
  );
$$;

-- Danh sách mời: không ai đọc hay sửa được từ web, chỉ chủ dự án sửa trong trang Supabase.
alter table public.invited enable row level security;
revoke all on public.invited from anon, authenticated;

-- Tiến độ: chỉ người được mời, và chỉ dòng của chính mình.
alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select, insert, update on public.progress to authenticated;
create policy "chi du lieu cua minh" on public.progress for all to authenticated
  using      (user_id = (select auth.uid()) and (select public.is_invited()))
  with check (user_id = (select auth.uid()) and (select public.is_invited()));

revoke all on function public.is_invited() from public, anon;
grant execute on function public.is_invited() to authenticated;
