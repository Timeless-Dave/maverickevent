create table public.events (
  id text primary key,
  title text not null,
  description text not null default '',
  date date not null,
  time text not null default '',
  location text not null default '',
  category text not null default 'Corporate',
  image text not null default '',
  status text not null default 'upcoming',
  price_free integer,
  price_regular integer not null default 0,
  price_vip integer not null default 0,
  featured boolean not null default false,
  available_tickets integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.events enable row level security;

create policy "Events are viewable by everyone"
  on public.events for select
  using (true);

create policy "Anyone can insert events"
  on public.events for insert
  with check (true);

create policy "Anyone can update events"
  on public.events for update
  using (true);

create policy "Anyone can delete events"
  on public.events for delete
  using (true);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger events_set_updated_at
before update on public.events
for each row execute function public.set_updated_at();

alter publication supabase_realtime add table public.events;
alter table public.events replica identity full;