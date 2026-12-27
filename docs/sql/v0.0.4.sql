begin;

alter table words add column is_archived boolean not null default false;

commit;

notify pgrst, 'reload schema';
