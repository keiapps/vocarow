begin;

alter table words rename column word to front;
alter table words rename column meaning to back;

commit;

notify pgrst, 'reload schema';
