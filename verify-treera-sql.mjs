import {PGlite} from '@electric-sql/pglite';
import {readFile} from 'node:fs/promises';
const db=new PGlite();
try {
  await db.exec(`
    create role anon; create role authenticated;
    create schema auth;
    create table auth.users(id uuid primary key,aud text,role text,email text);
    create function auth.uid() returns uuid language sql stable as $$
      select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
    $$;
    grant usage on schema auth to anon,authenticated;
    grant execute on function auth.uid() to anon,authenticated;
  `);
  const dir=new URL('./',import.meta.url);
  for(const file of ['20261205172000_treera_content_pilot.sql','treera_permissions.test.sql']) {
    await db.exec(await readFile(new URL(file,dir),'utf8'));
  }
  console.log('PASS: Postgres schema, roles, denial checks and full review cycle (local auth simulation).');
} catch(error) {
  console.error('SQL test failed:',error.code,error.message);
  process.exitCode=1;
} finally {await db.close()}
