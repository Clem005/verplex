-- Leads from the Book a Leak Check form.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320),
  phone text check (char_length(phone) <= 50),
  company text check (char_length(company) <= 200),
  staff_count text check (char_length(staff_count) <= 50),
  message text check (char_length(message) <= 5000),
  consent boolean not null check (consent = true),
  source text check (char_length(source) <= 100)
);

alter table public.leads enable row level security;

-- Visitors may submit a lead but can never read, change or delete leads.
create policy "Anyone can submit a lead"
  on public.leads for insert
  to anon
  with check (true);
