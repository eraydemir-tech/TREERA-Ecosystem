import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTreeraApi,TreeraApiError} from './portal-api.mjs';
const fake='10000000-0000-0000-0000-000000000001';
const cfg={url:'https://exampleproject.supabase.co',publishableKey:'sb_publishable_test',getToken:()=> 'test-user-access-token'};
test('refuses non-project origins and secret/service role key',()=>{
 assert.throws(()=>createTreeraApi({...cfg,url:'https://example.org'}));
 assert.throws(()=>createTreeraApi({...cfg,publishableKey:'sb_secret_testing'}));
 assert.throws(()=>createTreeraApi({...cfg,publishableKey:'eyJ.'+btoa('{"role":"service_role"}')+'.test'}));
});
test('no request without session',async()=>{
 const api=createTreeraApi({...cfg,getToken:()=>null,fetchImpl:()=>assert.fail('network call without session')});
 await assert.rejects(api.listBrands(),e=>e instanceof TreeraApiError&&e.status===401);
});
test('scopes calendar to dates and brand; uses user access token',async()=>{
 const api=createTreeraApi({...cfg,fetchImpl:async(url,opts)=>{
   assert.equal(url.pathname,'/rest/v1/treera_content');
   assert.equal(url.searchParams.get('brand_id'),'eq.'+fake);
   assert.equal(url.searchParams.get('publish_at'),'gte.2026-12-01T00:00:00+03:00');
   assert.equal(url.searchParams.get('and'),'(publish_at.lt.2027-01-01T00:00:00+03:00)');
   assert.equal(opts.headers.Authorization,'Bearer test-user-access-token');
   assert.equal(opts.redirect,'error');
   return Response.json([{id:fake}]);
 }});
 assert.deepEqual(await api.listContent({brandId:fake,start:'2026-12-01T00:00:00+03:00',end:'2027-01-01T00:00:00+03:00'}),[{id:fake}]);
});
test('requires a revision note and sends expected version to DB',async()=>{
 const api=createTreeraApi({...cfg,fetchImpl:async(url,opts)=>{
   assert.equal(url.pathname,'/rest/v1/rpc/treera_review');assert.equal(opts.method,'POST');
   assert.deepEqual(JSON.parse(opts.body),{p_content:fake,p_action:'revise',p_expected_version:2,p_note:'Kapak değişsin.'});
   return Response.json({status:'revision',version:3});
 }});
 assert.throws(()=>api.decide({id:fake,action:'revise',version:2,note:' '}));
 assert.deepEqual(await api.decide({id:fake,action:'revise',version:2,note:' Kapak değişsin. '}),{status:'revision',version:3});
});
