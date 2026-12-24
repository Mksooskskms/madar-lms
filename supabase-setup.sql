create table if not exists public.tasks (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text not null,
  created_at timestamptz default now()
);

create table if not exists public.task_submissions (
  id uuid default gen_random_uuid() primary key,
  student_name text not null,
  lesson_id text not null,
  solution_text text not null,
  status text default 'pending',
  created_at timestamptz default now()
);

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz default now()
);

alter table public.tasks enable row level security;
alter table public.task_submissions enable row level security;
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

drop policy if exists "public read tasks" on public.tasks;
create policy "public read tasks"
on public.tasks for select
using (true);

drop policy if exists "admin insert tasks" on public.tasks;
create policy "admin insert tasks"
on public.tasks for insert
to authenticated
with check (public.is_admin());

drop policy if exists "admin update tasks" on public.tasks;
create policy "admin update tasks"
on public.tasks for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "admin delete tasks" on public.tasks;
create policy "admin delete tasks"
on public.tasks for delete
to authenticated
using (public.is_admin());

drop policy if exists "public insert submissions" on public.task_submissions;
create policy "public insert submissions"
on public.task_submissions for insert
with check (true);

drop policy if exists "admin read submissions" on public.task_submissions;
create policy "admin read submissions"
on public.task_submissions for select
to authenticated
using (public.is_admin());

drop policy if exists "admin update submissions" on public.task_submissions;
create policy "admin update submissions"
on public.task_submissions for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "self read admin" on public.admins;
create policy "self read admin"
on public.admins for select
to authenticated
using (user_id = auth.uid());

insert into public.admins (user_id)
values ('505218d8-1b34-429e-b09e-2367c6241f70')
on conflict (user_id) do nothing;