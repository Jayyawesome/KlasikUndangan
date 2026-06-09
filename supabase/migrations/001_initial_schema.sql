create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer',
  created_at timestamptz not null default now()
);

create table if not exists public.templates (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  style text not null,
  color_tags text[] not null default '{}',
  thumbnail_url text,
  preview_url text,
  schema jsonb not null default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price_cents integer not null,
  currency text not null default 'myr',
  features jsonb not null default '{}',
  is_active boolean not null default true
);

create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  template_id uuid references public.templates(id),
  package_id uuid references public.packages(id),
  slug text unique not null,
  status text not null default 'draft',
  couple_name text,
  data jsonb not null default '{}',
  published_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  invitation_id uuid references public.invitations(id),
  package_id uuid references public.packages(id),
  amount_cents integer not null,
  currency text not null default 'myr',
  provider text not null default 'stripe',
  provider_session_id text,
  provider_payment_id text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid references public.invitations(id) on delete cascade,
  guest_name text not null,
  attendance text not null check (attendance in ('attending', 'not_attending')),
  pax integer not null default 1 check (pax >= 0),
  message text,
  created_at timestamptz not null default now()
);

create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid references public.invitations(id) on delete cascade,
  guest_name text not null,
  message text not null,
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid references public.invitations(id) on delete cascade,
  type text not null,
  url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.templates enable row level security;
alter table public.packages enable row level security;
alter table public.invitations enable row level security;
alter table public.orders enable row level security;
alter table public.rsvps enable row level security;
alter table public.wishes enable row level security;
alter table public.media_assets enable row level security;

create policy "Public can read active templates"
on public.templates for select
using (is_active = true);

create policy "Public can read active packages"
on public.packages for select
using (is_active = true);

create policy "Users can read own profile"
on public.profiles for select
using (auth.uid() = id);

create policy "Users can update own profile"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Users can read own invitations or published invitations"
on public.invitations for select
using (auth.uid() = user_id or status = 'published');

create policy "Users can insert own invitations"
on public.invitations for insert
with check (auth.uid() = user_id);

create policy "Users can update own invitations"
on public.invitations for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can read own orders"
on public.orders for select
using (auth.uid() = user_id);

create policy "Users can insert own orders"
on public.orders for insert
with check (auth.uid() = user_id);

create policy "Public can create RSVP for published invitations"
on public.rsvps for insert
with check (
  exists (
    select 1 from public.invitations
    where invitations.id = invitation_id
    and invitations.status = 'published'
  )
);

create policy "Invitation owners can read RSVPs"
on public.rsvps for select
using (
  exists (
    select 1 from public.invitations
    where invitations.id = invitation_id
    and invitations.user_id = auth.uid()
  )
);

create policy "Public can create wishes for published invitations"
on public.wishes for insert
with check (
  exists (
    select 1 from public.invitations
    where invitations.id = invitation_id
    and invitations.status = 'published'
  )
);

create policy "Public can read approved wishes for published invitations"
on public.wishes for select
using (
  is_approved = true and exists (
    select 1 from public.invitations
    where invitations.id = invitation_id
    and invitations.status = 'published'
  )
);

create policy "Public can read media for published invitations"
on public.media_assets for select
using (
  exists (
    select 1 from public.invitations
    where invitations.id = invitation_id
    and invitations.status = 'published'
  )
);

insert into public.packages (name, price_cents, features)
values
  ('Essential', 2900, '{"calendar":true,"contact":true,"countdown":true,"map":true,"music":true}'),
  ('Classic', 4900, '{"calendar":true,"contact":true,"countdown":true,"map":true,"music":true,"rsvp":true,"wishes":true}'),
  ('Signature', 6900, '{"calendar":true,"contact":true,"countdown":true,"map":true,"music":true,"rsvp":true,"wishes":true,"gallery":true,"moneyGift":true,"customLink":true}')
on conflict do nothing;

insert into public.templates (slug, name, category, style, color_tags, schema)
values
  ('minimal-ivory', 'Minimal Ivory', 'Wedding', 'Minimalist', array['ivory','gold','white'], '{"palette":"ivory-gold"}'),
  ('modern-nikah', 'Modern Nikah', 'Wedding', 'Modern', array['sage','cream','charcoal'], '{"palette":"sage-charcoal"}'),
  ('garden-floral', 'Garden Floral', 'Wedding', 'Floral', array['blush','green','white'], '{"palette":"blush-garden"}'),
  ('luxury-noir', 'Luxury Noir', 'Wedding', 'Luxury', array['black','gold'], '{"palette":"black-gold"}'),
  ('soft-sage', 'Soft Sage', 'Wedding', 'Modern', array['sage','ivory'], '{"palette":"soft-sage"}'),
  ('editorial-blush', 'Editorial Blush', 'Wedding', 'Editorial', array['blush','ivory','charcoal'], '{"palette":"editorial-blush"}'),
  ('heritage-songket', 'Heritage Songket', 'Wedding', 'Traditional', array['gold','emerald','ivory'], '{"palette":"heritage-songket"}'),
  ('pearl-monogram', 'Pearl Monogram', 'Wedding', 'Luxury', array['pearl','champagne','white'], '{"palette":"pearl-monogram"}')
on conflict (slug) do nothing;
