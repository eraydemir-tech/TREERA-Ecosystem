import {cp,mkdir,readdir,rm,readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';

const root=fileURLToPath(new URL('./',import.meta.url));
const dist=path.join(root,'dist');
// Only web assets go into the deployment. The Supabase SQL, CLI test
// fixtures, workspace instructions and Git metadata are not served.
export const publicFiles=Object.freeze([
  'index.html','gizlilik.html','treex.html',
  'styles.css','site.css','site.js',
  'portal.html','portal-foundation.css','portal.css','portal.js',
  'portal-customer.html','portal-studio.html'
]);

async function copyBrandAssets(src,target){
  await mkdir(target,{recursive:true});
  for(const item of await readdir(src,{withFileTypes:true})){
    const from=path.join(src,item.name),to=path.join(target,item.name);
    if(item.isDirectory())await copyBrandAssets(from,to);
    else if(item.isFile()&&item.name.endsWith('.svg'))await cp(from,to);
  }
}
const framed=['portal-customer','portal-studio'];
async function compileIsolatedView(stem){
  const input=ext=>readFile(path.join(root,stem+'.'+ext),'utf8');
  const [htmlSource,viewCss,js,foundation]=await Promise.all([...['html','css','js'].map(input),readFile(path.join(root,'portal-foundation.css'),'utf8')]);
  let html=htmlSource;
  const css=foundation+'\n'+viewCss;
  // Keep the browser iframe opaque. Same-origin script/style assets would be
  // blocked in that frame, so produce self-contained HTML with a script hash.
  if (/<\/script[\s>]/i.test(js)||/<\/style[\s>]/i.test(css)) {
    throw new Error('A closing HTML tag is not safe inside the compiled asset: '+stem);
  }
  const hash=createHash('sha256').update(js).digest('base64');
  const scriptTag='<script src="./'+stem+'.js" defer></script>';
  const foundationTag='<link rel="stylesheet" href="./portal-foundation.css">';
  const styleTag='<link rel="stylesheet" href="./'+stem+'.css">';
  for(const marker of [scriptTag,foundationTag,styleTag,"script-src 'self';",'</body>']) {
    if(!html.includes(marker))throw new Error(stem+' is missing: '+marker);
  }
  html=html.replace(scriptTag,'').replace(foundationTag,'')
    .replace(styleTag,()=>'<style>'+css+'</style>')
    .replace("script-src 'self';","script-src 'sha256-"+hash+"';")
    .replace('</body>',()=>'<script>'+js+'</script></body>');
  await writeFile(path.join(dist,stem+'.html'),html);
}

export async function build(){
  await rm(dist,{recursive:true,force:true});
  await mkdir(dist,{recursive:true});
  await Promise.all(publicFiles.map(file=>framed.includes(path.basename(file,'.html'))?compileIsolatedView(path.basename(file,'.html')):cp(path.join(root,file),path.join(dist,file))));
  await copyBrandAssets(path.join(root,'treera-logo-full'),path.join(dist,'treera-logo-full'));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  await build();
  console.log('Static deployment output: dist/');
}
