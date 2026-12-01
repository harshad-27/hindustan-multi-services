-- Migration: 001_initial_schema
-- Hindustan Multi Services — initial database schema

-- Enable UUID extension
create extension if not exists "pgcrypto";

-- ─── Leads ───────────────────────────────────────────────────────────────────
create table if not exists leads (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  phone         text not null,
  email         text,
  product_interest text[] default '{}',
  message       text,
  source        text not null default 'website',
  status        text not null default 'new'
                  check (status in ('new','contacted','qualified','converted','closed')),
  notes         text,
  follow_up_at  timestamptz,
  assigned_to   uuid references auth.users(id),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ─── Booking Slots ───────────────────────────────────────────────────────────
create table if not exists booking_slots (
  id          uuid primary key default gen_random_uuid(),
  slot_date   date not null,
  slot_time   text not null,
  capacity    int not null default 3,
  booked      int not null default 0,
  is_blocked  boolean not null default false,
  created_at  timestamptz not null default now(),
  unique (slot_date, slot_time)
);

-- ─── Bookings ─────────────────────────────────────────────────────────────────
create table if not exists bookings (
  id                  uuid primary key default gen_random_uuid(),
  booking_ref         text not null unique,
  customer_name       text not null,
  customer_phone      text not null,
  customer_email      text,
  customer_type       text not null default 'direct',
  -- Address (stored as jsonb for flexibility)
  address             jsonb not null default '{}',
  -- Products
  products            text[] not null default '{}',
  approximate_area    text,
  installation_timeline text not null,
  budget_range        text,
  notes               text,
  -- Slot
  visit_date          date not null,
  visit_slot          text not null,
  -- Payment
  payment_method      text not null check (payment_method in ('online','cash')),
  payment_status      text not null default 'pending'
                        check (payment_status in ('pending','paid','failed','refunded')),
  amount_paise        int not null default 50000,
  razorpay_order_id   text,
  razorpay_payment_id text,
  -- Status
  booking_status      text not null default 'pending'
                        check (booking_status in ('pending','confirmed','completed','cancelled','rescheduled')),
  assigned_to         uuid references auth.users(id),
  -- Timestamps
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- ─── Payments ─────────────────────────────────────────────────────────────────
create table if not exists payments (
  id                  uuid primary key default gen_random_uuid(),
  booking_id          uuid not null references bookings(id) on delete cascade,
  amount_paise        int not null,
  method              text not null check (method in ('online','cash')),
  status              text not null check (status in ('pending','paid','failed','refunded')),
  razorpay_order_id   text,
  razorpay_payment_id text,
  razorpay_signature  text,
  cash_collected_by   uuid references auth.users(id),
  cash_collected_at   timestamptz,
  receipt_number      text,
  idempotency_key     text unique,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- ─── Visit Reports ────────────────────────────────────────────────────────────
create table if not exists visit_reports (
  id              uuid primary key default gen_random_uuid(),
  booking_id      uuid not null references bookings(id) on delete cascade,
  executive_id    uuid references auth.users(id),
  measurements    jsonb default '{}',
  recommendations text,
  photos          text[] default '{}',
  visit_status    text not null default 'pending'
                    check (visit_status in ('pending','completed','no_show')),
  visited_at      timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ─── Analytics Events ─────────────────────────────────────────────────────────
create table if not exists analytics_events (
  id            uuid primary key default gen_random_uuid(),
  event_name    text not null,
  booking_id    uuid references bookings(id),
  lead_id       uuid references leads(id),
  source        text,
  campaign      text,
  product_slug  text,
  metadata      jsonb default '{}',
  created_at    timestamptz not null default now()
);

-- ─── Audit Logs ───────────────────────────────────────────────────────────────
create table if not exists audit_logs (
  id          uuid primary key default gen_random_uuid(),
  actor_id    uuid references auth.users(id),
  action      text not null,
  table_name  text not null,
  record_id   uuid,
  old_data    jsonb,
  new_data    jsonb,
  created_at  timestamptz not null default now()
);

-- ─── Indexes ──────────────────────────────────────────────────────────────────
create index if not exists idx_bookings_visit_date on bookings(visit_date);
create index if not exists idx_bookings_status on bookings(booking_status);
create index if not exists idx_bookings_phone on bookings(customer_phone);
create index if not exists idx_leads_status on leads(status);
create index if not exists idx_leads_phone on leads(phone);
create index if not exists idx_payments_booking on payments(booking_id);
create index if not exists idx_analytics_event on analytics_events(event_name, created_at);

-- ─── Updated At Trigger ───────────────────────────────────────────────────────
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_bookings_updated_at
  before update on bookings
  for each row execute function update_updated_at();

create trigger trg_leads_updated_at
  before update on leads
  for each row execute function update_updated_at();

create trigger trg_payments_updated_at
  before update on payments
  for each row execute function update_updated_at();

-- ─── Row Level Security ───────────────────────────────────────────────────────
alter table leads enable row level security;
alter table bookings enable row level security;
alter table payments enable row level security;
alter table visit_reports enable row level security;
alter table analytics_events enable row level security;
alter table audit_logs enable row level security;
alter table booking_slots enable row level security;

-- Public can read available slots (for booking form)
create policy "Public can read booking slots"
  on booking_slots for select
  using (not is_blocked);

-- Authenticated staff can manage everything (service role bypasses RLS)
-- Customer-facing inserts go through API routes using service role key
