begin;

create table books (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  title varchar(100) not null,
  description varchar(500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table words (
  id uuid primary key default gen_random_uuid(),
  book_id uuid not null
    references books(id) on delete cascade,
  word varchar(100) not null,
  meaning varchar(500) not null,
  memo varchar(1000),
  is_memorized boolean not null default false,
  memorized_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table books enable row level security;
alter table words enable row level security;

create policy books_owner_all on books
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy words_owner_all on words
  for all
  to authenticated
  using (
    exists (
      select 1
      from books
      where books.id = words.book_id
        and books.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from books
      where books.id = words.book_id
        and books.user_id = (select auth.uid())
    )
  );

commit;

notify pgrst, 'reload schema';
