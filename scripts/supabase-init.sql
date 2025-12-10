-- Supabase DB initialization script for Library System
-- Lưu ý: Hệ thống tự quản lý đăng nhập bằng email/password (không dùng Supabase Auth).
-- Mật khẩu phải được hash (bcrypt) trước khi lưu, ví dụ: crypt('plain', gen_salt('bf'))

-- Extensions
create extension if not exists "pgcrypto";

-- Enums (created if not exist)
do $$
begin
    if not exists (select 1 from pg_type where typname = 'user_status') then
        create type user_status as enum ('active', 'disabled');
    end if;
    if not exists (select 1 from pg_type where typname = 'loan_status') then
        create type loan_status as enum ('pending', 'borrowed', 'overdue', 'returned', 'rejected');
    end if;
    if not exists (select 1 from pg_type where typname = 'return_status') then
        create type return_status as enum ('pending', 'completed', 'cancelled');
    end if;
    if not exists (select 1 from pg_type where typname = 'book_condition') then
        create type book_condition as enum ('normal', 'damaged', 'lost');
    end if;
    if not exists (select 1 from pg_type where typname = 'fine_status') then
        create type fine_status as enum ('unpaid', 'awaiting_confirmation', 'paid', 'rejected');
    end if;
end$$;

-- Roles
create table if not exists roles (
    id serial primary key,
    code text not null unique,
    name text not null,
    created_at timestamptz not null default now()
);

-- Users (custom auth)
create table if not exists users (
    id uuid primary key default gen_random_uuid(),
    email text not null unique,
    password_hash text not null,
    full_name text not null,
    phone text,
    address text,
    joined_at timestamptz not null default now(),
    status user_status not null default 'active',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- User Roles
create table if not exists user_roles (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references users(id) on delete cascade,
    role_id integer not null references roles(id) on delete restrict,
    created_at timestamptz not null default now(),
    unique (user_id, role_id)
);

-- Categories
create table if not exists categories (
    id uuid primary key default gen_random_uuid(),
    name text not null unique,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- Books
create table if not exists books (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    author text not null,
    published_year integer not null check (published_year between 1900 and extract(year from now())::int),
    isbn text unique,
    category_id uuid not null references categories(id) on delete restrict,
    description text not null,
    total_copies integer not null check (total_copies > 0),
    available_copies integer not null check (available_copies >= 0),
    borrowed_copies integer not null check (borrowed_copies >= 0),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint copies_consistency check (total_copies = available_copies + borrowed_copies)
);

-- Loans (borrow requests)
create table if not exists loans (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references users(id) on delete restrict,
    book_id uuid not null references books(id) on delete restrict,
    status loan_status not null default 'pending',
    borrow_days integer not null check (borrow_days between 1 and 30),
    requested_at timestamptz not null default now(),
    confirmed_at timestamptz,
    confirmed_by uuid references users(id) on delete set null,
    borrowed_at timestamptz,
    due_at timestamptz,
    returned_at timestamptz,
    rejection_reason text
);

-- Return Requests
create table if not exists return_requests (
    id uuid primary key default gen_random_uuid(),
    loan_id uuid not null references loans(id) on delete cascade,
    status return_status not null default 'pending',
    book_condition book_condition,
    note text,
    requested_at timestamptz not null default now(),
    processed_at timestamptz,
    processed_by uuid references users(id) on delete set null
);

-- Penalty Levels (configured by admin)
create table if not exists penalty_levels (
    id serial primary key,
    name text not null,
    amount numeric(12,2) not null check (amount > 0),
    description text,
    created_at timestamptz not null default now()
);

-- Fines
create table if not exists fines (
    id uuid primary key default gen_random_uuid(),
    loan_id uuid not null references loans(id) on delete restrict,
    user_id uuid not null references users(id) on delete restrict,
    penalty_level_id integer not null references penalty_levels(id) on delete restrict,
    amount numeric(12,2) not null check (amount > 0),
    status fine_status not null default 'unpaid',
    reason text,
    rejection_reason text,
    created_at timestamptz not null default now(),
    confirmed_at timestamptz,
    confirmed_by uuid references users(id) on delete set null,
    paid_at timestamptz
);

-- Indexes & constraints
create index if not exists idx_users_email on users(email);
create index if not exists idx_books_title_author on books (title, author);
create index if not exists idx_books_category on books(category_id);
create index if not exists idx_loans_user on loans(user_id);
create index if not exists idx_loans_book on loans(book_id);
create index if not exists idx_loans_status on loans(status);
create unique index if not exists uniq_loans_active on loans(user_id, book_id) where status in ('pending', 'borrowed', 'overdue');
create index if not exists idx_return_requests_loan on return_requests(loan_id);
create index if not exists idx_return_requests_status on return_requests(status);
create index if not exists idx_fines_user on fines(user_id);
create index if not exists idx_fines_status on fines(status);

-- Only one pending return request per loan
create unique index if not exists uniq_return_request_pending on return_requests(loan_id) where status = 'pending';

-- Seed roles
insert into roles (code, name) values
    ('reader', 'Reader'),
    ('librarian', 'Librarian'),
    ('admin', 'Admin')
on conflict (code) do nothing;

