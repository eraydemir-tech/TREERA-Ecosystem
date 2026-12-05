import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeNotionPilot} from './notion-pilot.mjs';

const env={VERCEL_ENV:'preview',VERCEL_GIT_COMMIT_REF:'notion-private-pilot',
  NOTION_PILOT_TOKEN:'fake-notion-token',NOTION_PILOT_CALENDAR_ID:'1'.repeat(32),NOTION_PILOT_TASKS_ID:'2'.repeat(32),NOTION_PILOT_PASSWORD:'fake-password-at-least-20'};
const auth='Basic '+Buffer.from('eray:'+env.NOTION_PILOT_PASSWORD).toString('base64');
const invoke=async(handler,header,method='GET')=>{
  const r={writeHead(status,headers){Object.assign(this,{status,headers})},end(body){this.body=body}};
  await handler({method,headers:{authorization:header}},r);return r;
};
test('production, other preview branches and missing secrets return no data; unauthorized does not call Notion',async()=>{
  const fetcher=()=>{throw new Error('must not call')};
  for(const testEnv of [{...env,VERCEL_ENV:'production'},{...env,VERCEL_GIT_COMMIT_REF:'other'},{...env,NOTION_PILOT_TOKEN:''}]){
    assert.equal((await invoke(makeNotionPilot({env:testEnv,fetcher}),auth)).status,404);
  }
  const h=makeNotionPilot({env,fetcher});
  for(const v of [undefined,'Basic xxx'])assert.equal((await invoke(h,v)).status,401);
  assert.equal((await invoke(h,auth,'POST')).status,405);
});
test('fixture reads only the configured sources, Rouse codes and Istanbul month; escaped private output, not cached',async()=>{
  const queries=[];
  const h=makeNotionPilot({env,now:()=>new Date('2026-11-30T21:30:00Z'),fetcher:async (url,opts)=>{
    queries.push({url,opts});return {ok:true,json:async()=>({results:[{properties:{
      İçerik:{title:[{plain_text:'<img src=x>'}]},Kod:{rich_text:[{plain_text:'RB-1'}]},'Yayın Tarihi':{date:{start:'2026-12-08'}},
      Görev:{title:[{plain_text:'Bir görev'}]},Durum:{select:{name:'Onayda'}},Secret:{rich_text:[{plain_text:'must-not-leak'}]},
    }}]})};
  }});
  const out=await invoke(h,auth);assert.equal(out.status,200);
  assert.match(out.body,/&lt;img src=x&gt;/);assert.doesNotMatch(out.body,/must-not-leak|fake-notion-token|<img src=x>/);assert.match(out.body,/Bir görev|2026-12/);
  assert.equal(out.headers['Cache-Control'],'private, no-store, max-age=0');assert.equal(queries.length,2);
  for(const {url,opts} of queries){
    assert.match(url,/^https:\/\/api.notion.com\/v1\/data_sources\/[12]{32}\/query$/);
    assert.match(opts.body,/"starts_with":"RB-"|"on_or_after":"2026-12-01"/);
    assert.match(opts.body,/"before":"2027-01-01"/);
  }
});
test('failure stays explicit and does not relay provider responses or echo credentials',async()=>{
  const out=await invoke(makeNotionPilot({env,fetcher:async()=>({ok:false})}),auth);
  assert.equal(out.status,502);assert.match(out.body,/Notion okunamadı/);assert.doesNotMatch(out.body,/fake-/);
});
