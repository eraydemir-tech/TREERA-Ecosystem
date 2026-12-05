-- Run ONLY on a disposable local database. All fixtures roll back.
begin;
insert into auth.users(id,aud,role,email) values
 ('10000000-0000-0000-0000-000000000001','authenticated','authenticated','editor@example.invalid'),
 ('10000000-0000-0000-0000-000000000002','authenticated','authenticated','reviewer@example.invalid'),
 ('10000000-0000-0000-0000-000000000003','authenticated','authenticated','outsider@example.invalid');
insert into public.treera_brands(id,slug,name) values
 ('20000000-0000-0000-0000-000000000001','test-bowl','Bowl Test'),
 ('20000000-0000-0000-0000-000000000002','test-other','Other Test');
insert into public.treera_members values
 ('20000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','editor'),
 ('20000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000002','reviewer');
insert into public.treera_content(id,brand_id,assignee_id,code,title,platform,format,publish_at) values
 ('30000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','TEST-1','Example product','instagram','carousel','2026-12-11 11:30+03'),
 ('30000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000001',null,'TEST-2','Other assignment','instagram','story','2026-12-12 11:30+03'),
 ('30000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001','TEST-3','Other brand','tiktok','video','2026-12-13 11:30+03');

set local role anon;
do $$ begin
  begin perform 1 from public.treera_content; raise exception 'Anonymous read unexpectedly allowed'; exception when insufficient_privilege then null; end;
  begin perform public.treera_review('30000000-0000-0000-0000-000000000001','submit',0); raise exception 'Anonymous mutation unexpectedly allowed'; exception when insufficient_privilege then null; end;
end $$;
reset role;

set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-0000-0000-000000000003',true);
do $$ begin
  if (select count(*) from public.treera_content)<>0 then raise exception 'Non-member can read contents'; end if;
end $$;

select set_config('request.jwt.claim.sub','10000000-0000-0000-0000-000000000001',true);
do $$ begin
  if (select count(*) from public.treera_content)<>1 then raise exception 'Editor saw wrong number of cards'; end if;
  begin update public.treera_content set status='approved'; raise exception 'Direct write unexpectedly allowed'; exception when insufficient_privilege then null; end;
  begin insert into public.treera_members values ('20000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001','reviewer'); raise exception 'Role write unexpectedly allowed'; exception when insufficient_privilege then null; end;
  begin perform public.treera_review('30000000-0000-0000-0000-000000000001','approve',0); raise exception 'Editor self-approval unexpectedly allowed'; exception when insufficient_privilege then null; end;
  begin perform public.treera_review('30000000-0000-0000-0000-000000000003','submit',0); raise exception 'Cross-brand mutation unexpectedly allowed'; exception when insufficient_privilege then null; end;
  if (public.treera_review('30000000-0000-0000-0000-000000000001','submit',0,'Kapak hazır.')).status<>'pending' then raise exception 'Submit failed'; end if;
end $$;

select set_config('request.jwt.claim.sub','10000000-0000-0000-0000-000000000002',true);
do $$ begin
  if (select count(*) from public.treera_content)<>2 then raise exception 'Reviewer saw wrong number of cards'; end if;
  begin perform public.treera_review('30000000-0000-0000-0000-000000000001','revise',1,' '); raise exception 'Empty revision unexpectedly allowed'; exception when invalid_parameter_value then null; end;
  if (public.treera_review('30000000-0000-0000-0000-000000000001','revise',1,'Kapak değişsin.')).status<>'revision' then raise exception 'Revision failed'; end if;
end $$;

select set_config('request.jwt.claim.sub','10000000-0000-0000-0000-000000000001',true);
do $$ begin
  if (select count(*) from public.treera_review_events where note='Kapak değişsin.')<>1 then raise exception 'Revision note not visible to editor'; end if;
  if (public.treera_review('30000000-0000-0000-0000-000000000001','submit',2,'Kapak değişti.')).status<>'pending' then raise exception 'Resubmit failed'; end if;
end $$;

select set_config('request.jwt.claim.sub','10000000-0000-0000-0000-000000000002',true);
do $$ begin
  begin perform public.treera_review('30000000-0000-0000-0000-000000000001','approve',2); raise exception 'Stale version unexpectedly accepted'; exception when serialization_failure then null; end;
  if (public.treera_review('30000000-0000-0000-0000-000000000001','approve',3)).status<>'approved' then raise exception 'Approval failed'; end if;
  if (select count(*) from public.treera_review_events)<>4 then raise exception 'Review audit trail invalid'; end if;
end $$;
reset role;
rollback;
