import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,access} from 'node:fs/promises';
import {Script} from 'node:vm';
import {createHash} from 'node:crypto';
import {build,publicFiles} from './build-site.mjs';

const source=name=>readFile(new URL(name,import.meta.url),'utf8');
const exists=(name)=>access(new URL(name,import.meta.url));

test('landing and legacy routes point to the same portal',async()=>{
 const [home,legacy,portal]=await Promise.all(['index.html','treex.html','portal.html'].map(source));
 assert.match(home,/<a id="portal-btn"[^>]*href="\.\/portal\.html"/);
 assert.match(legacy,/href="\.\/portal\.html"/);
 assert.match(portal,/<a id="public-home" href="\.\/"/);
 assert.doesNotMatch(home,/accounts\.google\.com\/gsi\/client/);
});
test('four maintained pages use dedicated assets with valid scripts',async()=>{
 const routes={'index.html':'site','portal.html':'portal','portal-studio.html':'portal-studio','portal-customer.html':'portal-customer'};
 for(const [route,stem] of Object.entries(routes)){
   const html=await source(route);
   assert.ok(html.includes('href="./'+stem+'.css"'),route);
   assert.ok(html.includes('src="./'+stem+'.js" defer'),route);
   assert.doesNotMatch(html,/<script>\s*[\s\S]*?<\/script>/i);
   new Script(await source(stem+'.js'),{filename:stem+'.js'});
 }
});
test('deployment excludes database, tests and workspace files',async()=>{
 await build();
 const entries=await readdir(new URL('./dist/',import.meta.url));
 assert.deepEqual(entries.sort(),[...publicFiles,'treera-logo-full'].sort());
 for(const frame of ['portal-studio','portal-customer']){
   const html=await source('./dist/'+frame+'.html');
   const script=html.match(/<script>([\s\S]+)<\/script>/)?.[1];
   assert.ok(script,frame);
   assert.match(html,/--tr-deep: #0d0d0d/);
   assert.doesNotMatch(html,/href="\.\/portal-foundation\.css"/);
   assert.ok(html.includes("script-src 'sha256-"+createHash('sha256').update(script).digest('base64')+"';"),frame);
   assert.doesNotMatch(html,new RegExp('src="./'+frame+'\\.js"'));
   await assert.rejects(exists('./dist/'+frame+'.js'),{code:'ENOENT'});
 }
 await exists('./dist/treera-logo-full/04-favicon/treera-04-favicon-dark.svg');
 await exists('./dist/treera-logo-full/03-horizontal/treera-03-horizontal-transparent-dark.svg');
 for(const file of ['portal-api.mjs','verify-treera-sql.mjs','AGENTS.md','package.json','20261205172000_treera_content_pilot.sql']){
   await assert.rejects(exists('./dist/'+file),{code:'ENOENT'});
 }
});
