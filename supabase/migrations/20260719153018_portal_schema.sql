-- Venturas client progress portal — core schema + RLS
-- Roles live in public.profiles (never trust auth.users.raw_user_meta_data for authz)

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

create type public.user_role as enum ('admin', 'client');
create type public.project_status as enum ('draft', 'active', 'paused', 'completed');
create type public.milestone_status as enum ('planned', 'in_progress', 'done');
create type public.invite_status as enum ('pending', 'accepted', 'revoked');

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  role public.user_role not null default 'client',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  organization_id uuid not null references public.organizations (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, organization_id)
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  name text not null,
  status public.project_status not null default 'draft',
  progress_pct integer not null default 0 check (progress_pct >= 0 and progress_pct <= 100),
  early_access boolean not null default true,
  external_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.milestones (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  title text not null,
  description text,
  status public.milestone_status not null default 'planned',
  sort_order integer not null default 0,
  external_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  milestone_id uuid references public.milestones (id) on delete set null,
  body text not null,
  published boolean not null default true,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.invites (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  email text not null,
  status public.invite_status not null default 'pending',
  invited_by uuid references public.profiles (id) on delete set null,
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  unique (organization_id, email)
);

create index memberships_user_id_idx on public.memberships (user_id);
create index memberships_organization_id_idx on public.memberships (organization_id);
create index projects_organization_id_idx on public.projects (organization_id);
create index milestones_project_id_idx on public.milestones (project_id);
create index updates_project_id_idx on public.updates (project_id);
create index updates_created_at_idx on public.updates (created_at desc);
create index invites_email_idx on public.invites (email);

-- ---------------------------------------------------------------------------
-- Helpers (private schema — security definer, not exposed via Data API)
-- ---------------------------------------------------------------------------

create schema if not exists private;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'::public.user_role
  );
$$;

create or replace function private.is_org_member(org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    private.is_admin()
    or exists (
      select 1
      from public.memberships
      where user_id = auth.uid()
        and organization_id = org_id
    );
$$;

create or replace function private.can_access_project(project uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    private.is_admin()
    or exists (
      select 1
      from public.projects p
      join public.memberships m
        on m.organization_id = p.organization_id
      where p.id = project
        and m.user_id = auth.uid()
    );
$$;

revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;
grant execute on function private.is_org_member(uuid) to authenticated;
grant execute on function private.can_access_project(uuid) to authenticated;

-- ---------------------------------------------------------------------------
-- updated_at + progress cache
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger organizations_set_updated_at
  before update on public.organizations
  for each row execute function public.set_updated_at();

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

create trigger milestones_set_updated_at
  before update on public.milestones
  for each row execute function public.set_updated_at();

create or replace function public.refresh_project_progress(p_project_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  total_count integer;
  done_count integer;
  pct integer;
begin
  select count(*), count(*) filter (where status = 'done')
    into total_count, done_count
  from public.milestones
  where project_id = p_project_id;

  if total_count = 0 then
    pct := 0;
  else
    pct := round((done_count::numeric / total_count::numeric) * 100)::integer;
  end if;

  update public.projects
  set progress_pct = pct,
      updated_at = now()
  where id = p_project_id;
end;
$$;

create or replace function public.milestones_refresh_progress()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'DELETE' then
    perform public.refresh_project_progress(old.project_id);
    return old;
  end if;

  perform public.refresh_project_progress(new.project_id);

  if tg_op = 'UPDATE' and old.project_id is distinct from new.project_id then
    perform public.refresh_project_progress(old.project_id);
  end if;

  return new;
end;
$$;

create trigger milestones_refresh_progress
  after insert or update or delete on public.milestones
  for each row execute function public.milestones_refresh_progress();

-- ---------------------------------------------------------------------------
-- Auth: create profile on signup; accept pending invites
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  invite_rec record;
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', null),
    'client'
  );

  for invite_rec in
    select id, organization_id
    from public.invites
    where lower(email) = lower(coalesce(new.email, ''))
      and status = 'pending'
  loop
    insert into public.memberships (user_id, organization_id)
    values (new.id, invite_rec.organization_id)
    on conflict do nothing;

    update public.invites
    set status = 'accepted',
        accepted_at = now()
    where id = invite_rec.id;
  end loop;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.projects enable row level security;
alter table public.milestones enable row level security;
alter table public.updates enable row level security;
alter table public.invites enable row level security;

-- profiles
create policy "Users can read own profile"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or private.is_admin());

create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (id = auth.uid() or private.is_admin())
  with check (id = auth.uid() or private.is_admin());

create or replace function public.prevent_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- auth.uid() is null in SQL editor / service-role contexts used to bootstrap admins
  if new.role is distinct from old.role
     and auth.uid() is not null
     and not private.is_admin() then
    raise exception 'Only admins can change roles';
  end if;
  return new;
end;
$$;

create trigger profiles_prevent_role_escalation
  before update on public.profiles
  for each row execute function public.prevent_role_escalation();

-- organizations
create policy "Members can read their organizations"
  on public.organizations for select
  to authenticated
  using (private.is_org_member(id));

create policy "Admins manage organizations"
  on public.organizations for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- memberships
create policy "Users can read own memberships"
  on public.memberships for select
  to authenticated
  using (user_id = auth.uid() or private.is_admin());

create policy "Admins manage memberships"
  on public.memberships for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- projects
create policy "Members can read org projects"
  on public.projects for select
  to authenticated
  using (private.can_access_project(id));

create policy "Admins manage projects"
  on public.projects for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- milestones
create policy "Members can read project milestones"
  on public.milestones for select
  to authenticated
  using (private.can_access_project(project_id));

create policy "Admins manage milestones"
  on public.milestones for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- updates (clients only see published)
create policy "Members can read published updates"
  on public.updates for select
  to authenticated
  using (
    private.can_access_project(project_id)
    and (published = true or private.is_admin())
  );

create policy "Admins manage updates"
  on public.updates for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- invites
create policy "Admins manage invites"
  on public.invites for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

create policy "Users can read invites for their email"
  on public.invites for select
  to authenticated
  using (
    private.is_admin()
    or lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

-- ---------------------------------------------------------------------------
-- Realtime
-- ---------------------------------------------------------------------------

alter publication supabase_realtime add table public.milestones;
alter publication supabase_realtime add table public.updates;
alter publication supabase_realtime add table public.projects;

-- ---------------------------------------------------------------------------
-- Seed: demo organization + project
-- ---------------------------------------------------------------------------

do $$
declare
  org_id uuid;
  project_id uuid;
  m1 uuid;
  m2 uuid;
  m3 uuid;
  m4 uuid;
begin
  insert into public.organizations (name, slug)
  values ('Demo Cliente', 'demo-cliente')
  returning id into org_id;

  insert into public.projects (organization_id, name, status, early_access)
  values (org_id, 'Portal de avance — demo', 'active', true)
  returning id into project_id;

  insert into public.milestones (project_id, title, description, status, sort_order)
  values
    (project_id, 'Discovery & alcance', 'Definición de objetivos y roadmap', 'done', 1)
  returning id into m1;

  insert into public.milestones (project_id, title, description, status, sort_order)
  values
    (project_id, 'Diseño UX', 'Flujos y wireframes principales', 'done', 2)
  returning id into m2;

  insert into public.milestones (project_id, title, description, status, sort_order)
  values
    (project_id, 'Build MVP', 'Implementación del núcleo del producto', 'in_progress', 3)
  returning id into m3;

  insert into public.milestones (project_id, title, description, status, sort_order)
  values
    (project_id, 'Launch', 'Despliegue y handoff', 'planned', 4)
  returning id into m4;

  insert into public.updates (project_id, milestone_id, body, published)
  values
    (
      project_id,
      m3,
      'Hoy avanzamos en la autenticación y el esquema de datos del portal. El progreso se actualiza en vivo.',
      true
    ),
    (
      project_id,
      m2,
      'Cerramos el diseño de la vista de progreso: barra global, hitos y feed de actualizaciones.',
      true
    );
end $$;
