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

-- Nhắc ôn bằng thông báo đẩy (hàm remind). Mỗi trình duyệt bật nhắc là một dòng; chỉ nhận địa chỉ của dịch vụ đẩy của hãng trình duyệt.
create table public.push_subs (
  endpoint  text primary key check (char_length(endpoint) <= 1000 and endpoint ~ '^https://(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)/[^\s]+$'),
  user_id   uuid not null default auth.uid() references auth.users (id) on delete cascade,
  hour      int  not null default 20 check (hour between 0 and 23), -- giờ Việt Nam
  last_sent date,        -- ngày đã nhắc, mỗi ngày nhiều nhất một lần
  last_test timestamptz  -- lần gửi thử gần nhất, cách nhau ít nhất một phút
);
alter table public.push_subs enable row level security;
revoke all on public.push_subs from anon, authenticated;
grant select (endpoint, hour), insert (endpoint, hour), update (endpoint, hour), delete on public.push_subs to authenticated;
create policy "chi dang ky cua minh" on public.push_subs for all to authenticated
  using      (user_id = (select auth.uid()) and (select public.is_invited()))
  with check (user_id = (select auth.uid()) and (select public.is_invited()));

-- Mỗi người tối đa 5 thiết bị nhận nhắc.
create function public.push_subs_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.push_subs where user_id = new.user_id) >= 5 then raise exception 'too many devices'; end if;
  return new;
end;
$$;
create trigger push_subs_limit before insert on public.push_subs for each row execute function public.push_subs_limit();
revoke all on function public.push_subs_limit() from public, anon, authenticated;

-- Cặp khóa VAPID do hàm remind tự tạo lần đầu. Chỉ service role đọc được.
create table public.push_keys (
  id int primary key default 1 check (id = 1),
  public_key  text  not null,
  private_jwk jsonb not null
);
alter table public.push_keys enable row level security;
revoke all on public.push_keys from anon, authenticated;

-- Ai cần nhắc lúc này: đúng giờ đã chọn, hôm nay chưa nhắc, còn được mời và có ít nhất một chữ đến hạn.
-- Cách tính hạn giống srs.js: ngày mới bắt đầu lúc 4 giờ sáng giờ Việt Nam (UTC+7-4 = +3 giờ).
-- test_user: gửi thử ngay cho người đó, bỏ qua giờ và số chữ đến hạn.
-- shortcut: đếm mọi khóa :sr: trên máy chủ, kể cả chữ đã xóa khỏi Từ của tôi; nếu bị nhắc thừa thì lọc thêm theo bảng my_words.
create function public.due_reminders(test_user uuid default null)
returns table (endpoint text, due bigint)
language sql stable security definer set search_path = '' as $$
  with cards as (
    select p.user_id, split_part(p.value, ':', 1)::bigint as mins, split_part(p.value, ':', 2)::int as box
    from public.progress p where p.key like 'hsk%:sr:%' and p.value ~ '^\d+:[0-6]$'
  ), due as (
    select c.user_id, count(*) as n from cards c
    where floor((c.mins * 60 + 3 * 3600) / 86400.0) + (array[0, 1, 3, 7, 16, 35, 90])[c.box + 1]
          <= floor((extract(epoch from now()) + 3 * 3600) / 86400.0)
    group by c.user_id
  )
  select s.endpoint, coalesce(d.n, 0)
  from public.push_subs s
  join auth.users u on u.id = s.user_id and u.email_confirmed_at is not null
  join public.invited i on i.email = lower(u.email)
  left join due d on d.user_id = s.user_id
  where case when test_user is not null
    then s.user_id = test_user and (s.last_test is null or s.last_test < now() - interval '1 minute')
    else s.hour = extract(hour from now() at time zone 'Asia/Ho_Chi_Minh')::int
      and (s.last_sent is null or s.last_sent < (now() at time zone 'Asia/Ho_Chi_Minh')::date)
      and d.n > 0
  end;
$$;
-- Ghi lại kết quả gửi: gửi được thì đánh dấu, địa chỉ đã hết hạn (404, 410) thì xóa.
create function public.reminded(sent text[], gone text[], test boolean)
returns void language sql security definer set search_path = '' as $$
  update public.push_subs set
    last_sent = case when test then last_sent else (now() at time zone 'Asia/Ho_Chi_Minh')::date end,
    last_test = case when test then now() else last_test end
  where endpoint = any(sent);
  delete from public.push_subs where endpoint = any(gone);
$$;
revoke all on function public.due_reminders(uuid) from public, anon, authenticated;
revoke all on function public.reminded(text[], text[], boolean) from public, anon, authenticated;
grant execute on function public.due_reminders(uuid) to service_role;
grant execute on function public.reminded(text[], text[], boolean) to service_role;

-- Mỗi đầu giờ gọi hàm remind; hàm tự lọc ai đến giờ và có chữ đến hạn. Hàm không cần khóa nên lịch không chứa bí mật nào.
create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;
select cron.schedule('nhac-on-moi-gio', '0 * * * *', $cron$
  select net.http_post(url := 'https://kjeloblyvtsvjegdurak.supabase.co/functions/v1/remind',
    headers := '{"Content-Type": "application/json"}'::jsonb, body := '{}'::jsonb, timeout_milliseconds := 60000);
$cron$);

-- Ai đang dùng web, chủ web xem ở Quản lý người học. Không lưu IP.
-- User: lần cuối mở web và loại máy. Guest: chỉ đếm số trình duyệt mở web mỗi ngày, không biết là ai.
create table public.seen (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  last_seen timestamptz not null default now(),
  device text not null check (device in ('phone', 'tablet', 'computer'))
);
create table public.guest_days (
  day date primary key,
  visits int not null default 0
);
alter table public.seen enable row level security;
alter table public.guest_days enable row level security;
revoke all on public.seen, public.guest_days from anon, authenticated;
grant select on public.seen, public.guest_days to authenticated;
create policy "chu web xem lan vao" on public.seen for select to authenticated using ((select public.is_owner()));
create policy "chu web xem khach" on public.guest_days for select to authenticated using ((select public.is_owner()));

-- Web gọi khi mở trang: user được mời thì ghi lần vào, chưa đăng nhập thì cộng một lượt guest của hôm nay (giờ Việt Nam).
-- shortcut: ai cũng gọi được nên số guest có thể bị gọi khống cho cao lên; cần chính xác thì phải chặn theo máy ở phía máy chủ.
create function public.mark_seen(device text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if device not in ('phone', 'tablet', 'computer') then device := 'computer'; end if;
  if (select public.is_invited()) then
    insert into public.seen (user_id, email, device)
      select u.id, lower(u.email), device from auth.users u where u.id = (select auth.uid())
    on conflict (user_id) do update set last_seen = now(), device = excluded.device, email = excluded.email;
  elsif (select auth.uid()) is null then
    insert into public.guest_days (day, visits) values ((now() at time zone 'Asia/Ho_Chi_Minh')::date, 1)
    on conflict (day) do update set visits = public.guest_days.visits + 1;
  end if;
end $$;
revoke all on function public.mark_seen(text) from public;
grant execute on function public.mark_seen(text) to anon, authenticated;
