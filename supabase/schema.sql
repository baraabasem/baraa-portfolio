create table if not exists public.site_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 120),
  title_ar text check (title_ar is null or char_length(btrim(title_ar)) between 1 and 120),
  category text not null check (char_length(btrim(category)) between 1 and 80),
  category_ar text check (category_ar is null or char_length(btrim(category_ar)) between 1 and 80),
  description text not null check (char_length(btrim(description)) between 1 and 800),
  description_ar text check (description_ar is null or char_length(btrim(description_ar)) between 1 and 800),
  image_url text,
  video_url text,
  poster_url text,
  project_url text check (project_url is null or (project_url ~* '^https://' and char_length(project_url) <= 2048)),
  source_url text check (source_url is null or (source_url ~* '^https://' and char_length(source_url) <= 2048)),
  legacy_key text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects add column if not exists title_ar text;
alter table public.projects add column if not exists category_ar text;
alter table public.projects add column if not exists description_ar text;
alter table public.projects add column if not exists video_url text;
alter table public.projects add column if not exists poster_url text;
alter table public.projects add column if not exists legacy_key text;
alter table public.projects add column if not exists is_featured boolean not null default false;

alter table public.projects drop constraint if exists projects_title_ar_check;
alter table public.projects add constraint projects_title_ar_check
check (title_ar is null or char_length(btrim(title_ar)) between 1 and 120);

alter table public.projects drop constraint if exists projects_category_ar_check;
alter table public.projects add constraint projects_category_ar_check
check (category_ar is null or char_length(btrim(category_ar)) between 1 and 80);

alter table public.projects drop constraint if exists projects_description_ar_check;
alter table public.projects add constraint projects_description_ar_check
check (description_ar is null or char_length(btrim(description_ar)) between 1 and 800);

alter table public.projects drop constraint if exists projects_image_url_check;
alter table public.projects add constraint projects_image_url_check check (
  image_url is null or (
    char_length(image_url) <= 2048 and (
      image_url ~* '^https://' or (
        image_url ~ '^imgs/portfolio/[A-Za-z0-9._/-]+$'
        and image_url !~ '\.\.'
        and image_url ~* '\.(png|jpe?g|gif|webp)$'
      )
    )
  )
);

alter table public.projects drop constraint if exists projects_video_url_check;
alter table public.projects add constraint projects_video_url_check check (
  video_url is null or (
    char_length(video_url) <= 2048 and (
      video_url ~* '^https://' or (
        video_url ~ '^imgs/portfolio/[A-Za-z0-9._/-]+$'
        and video_url !~ '\.\.'
        and video_url ~* '\.(mp4|webm)$'
      )
    )
  )
);

alter table public.projects drop constraint if exists projects_poster_url_check;
alter table public.projects add constraint projects_poster_url_check check (
  poster_url is null or (
    char_length(poster_url) <= 2048 and (
      poster_url ~* '^https://' or (
        poster_url ~ '^imgs/portfolio/[A-Za-z0-9._/-]+$'
        and poster_url !~ '\.\.'
        and poster_url ~* '\.(png|jpe?g|gif|webp)$'
      )
    )
  )
);

create unique index if not exists projects_legacy_key_unique
on public.projects (legacy_key);

create table if not exists public.portfolio_settings (
  key text primary key check (key = 'legacy-projects-imported'),
  value boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_content (
  key text primary key check (key = 'main'),
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-assets', 'portfolio-assets', true, 15728640, array['application/pdf', 'image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

alter table public.site_admins enable row level security;
alter table public.projects enable row level security;
alter table public.portfolio_settings enable row level security;
alter table public.portfolio_content enable row level security;

revoke all on table public.site_admins from anon, authenticated;
grant select on table public.projects to anon, authenticated;
grant insert, update, delete on table public.projects to authenticated;
grant select on table public.portfolio_settings to anon, authenticated;
grant insert, update on table public.portfolio_settings to authenticated;
grant select on table public.portfolio_content to anon, authenticated;
grant insert, update on table public.portfolio_content to authenticated;

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.site_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to anon, authenticated;

create or replace function public.set_project_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.set_project_updated_at() from public, anon, authenticated;

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_project_updated_at();

drop trigger if exists portfolio_content_set_updated_at on public.portfolio_content;
create trigger portfolio_content_set_updated_at
before update on public.portfolio_content
for each row execute function public.set_project_updated_at();

drop policy if exists "Published projects are public; admins can read all" on public.projects;
create policy "Published projects are public; admins can read all"
on public.projects for select
to anon, authenticated
using (is_published or (select public.is_site_admin()));

drop policy if exists "Admins can add projects" on public.projects;
create policy "Admins can add projects"
on public.projects for insert
to authenticated
with check ((select public.is_site_admin()));

drop policy if exists "Admins can update projects" on public.projects;
create policy "Admins can update projects"
on public.projects for update
to authenticated
using ((select public.is_site_admin()))
with check ((select public.is_site_admin()));

drop policy if exists "Admins can delete projects" on public.projects;
create policy "Admins can delete projects"
on public.projects for delete
to authenticated
using ((select public.is_site_admin()));

drop policy if exists "Anyone can read portfolio settings" on public.portfolio_settings;
create policy "Anyone can read portfolio settings"
on public.portfolio_settings for select
to anon, authenticated
using (true);

drop policy if exists "Admins can add portfolio settings" on public.portfolio_settings;
create policy "Admins can add portfolio settings"
on public.portfolio_settings for insert
to authenticated
with check ((select public.is_site_admin()));

drop policy if exists "Admins can edit portfolio settings" on public.portfolio_settings;
create policy "Admins can edit portfolio settings"
on public.portfolio_settings for update
to authenticated
using ((select public.is_site_admin()))
with check ((select public.is_site_admin()));

drop policy if exists "Anyone can read portfolio content" on public.portfolio_content;
create policy "Anyone can read portfolio content"
on public.portfolio_content for select
to anon, authenticated
using (true);

drop policy if exists "Admins can add portfolio content" on public.portfolio_content;
create policy "Admins can add portfolio content"
on public.portfolio_content for insert
to authenticated
with check ((select public.is_site_admin()));

drop policy if exists "Admins can edit portfolio content" on public.portfolio_content;
create policy "Admins can edit portfolio content"
on public.portfolio_content for update
to authenticated
using ((select public.is_site_admin()))
with check ((select public.is_site_admin()));

drop policy if exists "Public can read portfolio assets" on storage.objects;
create policy "Public can read portfolio assets"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'portfolio-assets');

drop policy if exists "Admins can upload portfolio assets" on storage.objects;
create policy "Admins can upload portfolio assets"
on storage.objects for insert
to authenticated
with check (bucket_id = 'portfolio-assets' and (select public.is_site_admin()));

drop policy if exists "Admins can update portfolio assets" on storage.objects;
create policy "Admins can update portfolio assets"
on storage.objects for update
to authenticated
using (bucket_id = 'portfolio-assets' and (select public.is_site_admin()))
with check (bucket_id = 'portfolio-assets' and (select public.is_site_admin()));

drop policy if exists "Admins can delete portfolio assets" on storage.objects;
create policy "Admins can delete portfolio assets"
on storage.objects for delete
to authenticated
using (bucket_id = 'portfolio-assets' and (select public.is_site_admin()));
