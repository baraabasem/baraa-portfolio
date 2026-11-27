create table if not exists public.site_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 120),
  category text not null check (char_length(btrim(category)) between 1 and 80),
  description text not null check (char_length(btrim(description)) between 1 and 800),
  image_url text check (image_url is null or (image_url ~* '^https://' and char_length(image_url) <= 2048)),
  project_url text check (project_url is null or (project_url ~* '^https://' and char_length(project_url) <= 2048)),
  source_url text check (source_url is null or (source_url ~* '^https://' and char_length(source_url) <= 2048)),
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.site_admins enable row level security;
alter table public.projects enable row level security;

revoke all on table public.site_admins from anon, authenticated;
grant select on table public.projects to anon, authenticated;
grant insert, update, delete on table public.projects to authenticated;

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
