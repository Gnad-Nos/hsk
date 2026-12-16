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

-- Lượt dùng AI: 20 lượt mỗi người mỗi ngày, 300 lượt mỗi ngày cho cả web (giờ Việt Nam).
create table public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null,
  turns   int  not null,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
revoke all on public.ai_usage from anon, authenticated;

-- Trừ một lượt, trả về số lượt còn lại; null nghĩa là hết lượt hoặc không được mời.
create function public.take_ai_turn() returns int
language plpgsql security definer set search_path = '' as $$
declare
  per_user constant int := 20;
  per_site constant int := 300;
  today constant date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  used int;
begin
  if not public.is_invited() then return null; end if;
  perform pg_advisory_xact_lock(20261216); -- bấm dồn dập cũng không vượt được trần
  if (select coalesce(sum(turns), 0) from public.ai_usage where day = today) >= per_site then return null; end if;
  insert into public.ai_usage as u (user_id, day, turns) values (auth.uid(), today, 1)
    on conflict (user_id, day) do update set turns = u.turns + 1 where u.turns < per_user
    returning turns into used;
  return per_user - used; -- used là null khi đã hết lượt
end;
$$;
revoke all on function public.take_ai_turn() from public, anon;
grant execute on function public.take_ai_turn() to authenticated;
