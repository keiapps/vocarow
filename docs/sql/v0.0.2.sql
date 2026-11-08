begin;

alter table words alter column meaning type text;

commit;

notify pgrst, 'reload schema';
