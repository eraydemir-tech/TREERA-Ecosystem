-- Additive Example-brand pilot. Does not create accounts, move data, or publish content.
begin;
create table public.treera_brands (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{1,60}$'),
  name text not null check (char_length(name) between 1 and 120)
);
create table public.treera_members (
  brand_id uuid not null references public.treera_brands(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('editor','reviewer')),
  primary key (brand_id, user_id)
);
create table public.treera_content (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid not null references public.treera_brands(id),
  assignee_id uuid references auth.users(id) on delete set null,
  code text not null check (char_length(code) between 1 and 64),
  title text not null check (char_length(title) between 1 and 180),
  platform text not null check (platform in ('instagram','tiktok')),
  format text not null check (format in ('feed','carousel','reels','story','video')),
  publish_at timestamptz not null,
  brief text not null default '',
  caption text not null default '',
  asset_url text check (asset_url is null or asset_url ~ '^https://'),
  status text not null default 'draft' check (status in ('draft','pending','revision','approved')),
  version integer not null default 0 check (version >= 0),
  updated_at timestamptz not null default now(),
  unique (brand_id,code),
  check (
    (platform='instagram' and format in ('feed','carousel','reels','story')) or
    (platform='tiktok' and format='video')
  )
);
create index treera_content_brand_date_idx on public.treera_content(brand_id,publish_at);
create index treera_content_assignee_idx on public.treera_content(assignee_id);
create index treera_members_user_idx on public.treera_members(user_id);
create table public.treera_review_events (
  id bigint generated always as identity primary key,
  content_id uuid not null references public.treera_content(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null check (action in ('submit','revise','approve')),
  note text not null default '' check (char_length(note) <= 1000),
  version integer not null,
  created_at timestamptz not null default now(),
  unique(content_id,version)
);

alter table public.treera_brands enable row level security;
alter table public.treera_members enable row level security;
alter table public.treera_content enable row level security;
alter table public.treera_review_events enable row level security;
revoke all on public.treera_brands,public.treera_members,public.treera_content,public.treera_review_events from public, anon, authenticated;
grant select on public.treera_brands,public.treera_members,public.treera_content,public.treera_review_events to authenticated;

create policy treera_members_self on public.treera_members for select to authenticated
using (user_id = (select auth.uid()));
create policy treera_brands_mine on public.treera_brands for select to authenticated
using (exists (select 1 from public.treera_members m where m.brand_id=treera_brands.id and m.user_id=(select auth.uid())));
create policy treera_content_scope on public.treera_content for select to authenticated
using (exists (
  select 1 from public.treera_members m
  where m.brand_id=treera_content.brand_id and m.user_id=(select auth.uid())
  and (m.role='reviewer' or (m.role='editor' and treera_content.assignee_id=(select auth.uid())))
));
create policy treera_events_scope on public.treera_review_events for select to authenticated
using (exists (select 1 from public.treera_content c where c.id=treera_review_events.content_id));

-- Status cannot be changed through direct table writes. This RPC checks actor,
-- role, brand, assignee, previous state and expected version under a row lock.
create function public.treera_review(
  p_content uuid, p_action text, p_expected_version integer, p_note text default ''
) returns public.treera_content
language plpgsql security definer set search_path = ''
as $$
declare
  row_ public.treera_content;
  actor_ uuid := auth.uid();
  membership_ text;
  note_ text := btrim(coalesce(p_note,''));
  next_ text;
begin
  if actor_ is null then
    raise exception using errcode='42501', message='Bu işlem için giriş gerekli.';
  end if;
  if p_action is null or p_action not in ('submit','revise','approve') or p_expected_version is null or p_expected_version < 0 or char_length(note_) > 1000 then
    raise exception using errcode='22023', message='Geçersiz işlem bilgisi.';
  end if;
  select c.* into row_
  from public.treera_content c
  join public.treera_members m on m.brand_id=c.brand_id and m.user_id=actor_
  where c.id=p_content and (
    (p_action='submit' and m.role='editor' and c.assignee_id=actor_) or
    (p_action in ('revise','approve') and m.role='reviewer')
  )
  for update of c;
  if not found then
    raise exception using errcode='42501', message='Bu kart veya işlem için yetki yok.';
  end if;
  -- Recheck membership before writing and lock the authorization row.
  select role into membership_
  from public.treera_members m where m.brand_id=row_.brand_id and m.user_id=actor_
  for share;
  if membership_ is distinct from (case when p_action='submit' then 'editor' else 'reviewer' end) then
    raise exception using errcode='42501', message='Bu kart veya işlem için yetki yok.';
  end if;
  if row_.version <> p_expected_version then
    raise exception using errcode='40001', message='Kart değişti. Yenileyip tekrar dene.';
  end if;
  if p_action='submit' and row_.status in ('draft','revision') then
    next_ := 'pending';
  elsif p_action='revise' and row_.status='pending' and note_<>'' then
    next_ := 'revision';
  elsif p_action='approve' and row_.status='pending' then
    next_ := 'approved';
  else
    raise exception using errcode='22023', message='Durum veya düzeltme notu bu işleme uygun değil.';
  end if;
  update public.treera_content
  set status=next_, version=row_.version+1, updated_at=now()
  where id=row_.id returning * into row_;
  insert into public.treera_review_events(content_id,actor_id,action,note,version)
  values(row_.id,actor_,p_action,note_,row_.version);
  return row_;
end;
$$;
revoke all on function public.treera_review(uuid,text,integer,text) from public, anon, authenticated;
grant execute on function public.treera_review(uuid,text,integer,text) to authenticated;
commit;
