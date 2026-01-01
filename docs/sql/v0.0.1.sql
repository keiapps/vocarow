create table vocabulary_books (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  title varchar(100) not null,
  description varchar(500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table vocabulary_words (
  id uuid primary key default gen_random_uuid(),
  vocabulary_book_id uuid not null
    references vocabulary_books(id) on delete cascade,
  word varchar(100) not null,
  meaning varchar(500) not null,
  example_sentence varchar(1000),
  memo varchar(1000),
  is_memorized boolean not null default false,
  memorized_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
