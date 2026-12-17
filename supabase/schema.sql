-- Chạy một lần trong Supabase > SQL Editor.
-- Rồi đặt chủ web: insert into public.invited (email, owner) values ('email-cua-ban@gmail.com', true);
-- Chủ web mời và thôi mời người khác ngay trên web, ở Hồ sơ > Quản lý người học.

create table public.invited (
  email text primary key check (email = lower(trim(email))),
  owner boolean not null default false,
  ai_limit int not null default 60 check (ai_limit between 0 and 2000) -- số lượt AI mỗi ngày của người này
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

create function public.is_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.users u join public.invited i on i.email = lower(u.email)
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null and i.owner
  );
$$;

-- Danh sách mời: chỉ chủ web xem, thêm, xóa và sửa số lượt AI được từ web. Cột owner chỉ sửa được trong trang Supabase,
-- nên không ai tự phong mình hay người khác làm chủ web, và chủ web không lỡ tay tự xóa mình.
alter table public.invited enable row level security;
revoke all on public.invited from anon, authenticated;
grant select, insert (email), update (ai_limit), delete on public.invited to authenticated;
create policy "chu web xem"  on public.invited for select to authenticated using ((select public.is_owner()));
create policy "chu web them" on public.invited for insert to authenticated with check ((select public.is_owner()) and not owner);
create policy "chu web sua luot" on public.invited for update to authenticated using ((select public.is_owner())) with check ((select public.is_owner()));
create policy "chu web xoa"  on public.invited for delete to authenticated using ((select public.is_owner()) and not owner);

-- Tiến độ: chỉ người được mời, và chỉ dòng của chính mình.
alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select, insert, update on public.progress to authenticated;
create policy "chi du lieu cua minh" on public.progress for all to authenticated
  using      (user_id = (select auth.uid()) and (select public.is_invited()))
  with check (user_id = (select auth.uid()) and (select public.is_invited()));

revoke all on function public.is_invited() from public, anon;
grant execute on function public.is_invited() to authenticated;
revoke all on function public.is_owner() from public, anon;
grant execute on function public.is_owner() to authenticated;

-- Lượt dùng AI: mỗi người theo invited.ai_limit (mặc định 60), cả web 2000 lượt mỗi ngày (giờ Việt Nam).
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
  per_user constant int := ( -- null khi không được mời
    select i.ai_limit from auth.users u join public.invited i on i.email = lower(u.email)
    where u.id = auth.uid() and u.email_confirmed_at is not null);
  per_site constant int := 2000;
  today constant date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  used int;
begin
  if coalesce(per_user, 0) = 0 then return null; end if;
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

-- Ảnh đại diện: một hình có sẵn (emoji) hoặc ảnh JPEG nhỏ người dùng tải lên. Chỉ chính người đó xem và sửa được.
create table public.profiles (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  avatar  text check (char_length(avatar) <= 8 or (char_length(avatar) <= 40000 and avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$'))
);
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
create policy "chi ho so cua minh" on public.profiles for all to authenticated
  using      (user_id = (select auth.uid()) and (select public.is_invited()))
  with check (user_id = (select auth.uid()) and (select public.is_invited()));

-- Từ người học tự thêm để luyện viết. Chỉ chính người đó xem, thêm và xóa được.
create table public.my_words (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  hanzi      text not null check (hanzi ~ '^[㐀-鿿]{1,5}$'),
  pinyin     text not null check (char_length(pinyin) between 1 and 60 and pinyin !~ '[㐀-鿿]'),
  meaning    text not null check (char_length(meaning) between 1 and 100 and meaning !~ '[㐀-鿿]'), -- có chữ Hán là lộ đáp án
  created_at timestamptz not null default now(),
  primary key (user_id, hanzi)
);
alter table public.my_words enable row level security;
revoke all on public.my_words from anon, authenticated;
grant select, insert (hanzi, pinyin, meaning), delete on public.my_words to authenticated;
create policy "chi tu cua minh" on public.my_words for all to authenticated
  using      (user_id = (select auth.uid()) and (select public.is_invited()))
  with check (user_id = (select auth.uid()) and (select public.is_invited()));
