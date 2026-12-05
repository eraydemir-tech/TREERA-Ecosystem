import { createHash, timingSafeEqual } from 'node:crypto';

const branch = 'notion-private-pilot';
const UUID = /^(?:[a-f\d]{32}|[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12})$/i;
const sha = s => createHash('sha256').update(s).digest();
const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const text = p => (p?.title ?? p?.rich_text ?? []).map(t => t.plain_text ?? '').join('').slice(0,220);
const status = p => String(p?.select?.name ?? p?.status?.name ?? '').slice(0,80);
const iso = p => String(p?.date?.start ?? '').slice(0,10);
const formatDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d) ? d.split('-').reverse().join('.') : 'Tarihsiz';
const todayAt = now => new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);

const config = env => {
  if (env.VERCEL_ENV !== 'preview' || env.VERCEL_GIT_COMMIT_REF !== branch) return null;
  if (!env.NOTION_PILOT_TOKEN || !UUID.test(env.NOTION_PILOT_CALENDAR_ID ?? '') ||
    (env.NOTION_PILOT_TASKS_ID && !UUID.test(env.NOTION_PILOT_TASKS_ID)) ||
    !(env.NOTION_PILOT_PASSWORD?.length >= 20)) return null;
  return {token:env.NOTION_PILOT_TOKEN,calendar:env.NOTION_PILOT_CALENDAR_ID,tasks:env.NOTION_PILOT_TASKS_ID,password:env.NOTION_PILOT_PASSWORD};
};

function accepted(header, password) {
  if (typeof header !== 'string' || header.length>1024 || !/^Basic [a-z\d+/]+={0,2}$/i.test(header)) return false;
  return timingSafeEqual(sha(Buffer.from(header.slice(6),'base64')),sha('eray:'+password));
}

async function readSource(fetcher, cfg, id, filter, fields, sort) {
  // Notion uses POST for this read-only query endpoint. No write endpoint is called.
  const response = await fetcher('https://api.notion.com/v1/data_sources/'+id+'/query',{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(8000),
    headers:{Authorization:'Bearer '+cfg.token,'Notion-Version':'2025-09-03','Content-Type':'application/json'},
    body:JSON.stringify({page_size:30,filter,sorts:[{property:sort,direction:'ascending'}]}),
  });
  if (!response.ok) throw new Error('notion response unavailable');
  const body=await response.json();
  if (!Array.isArray(body.results)) throw new Error('invalid notion data');
  return {more:body.has_more === true,items:body.results.slice(0,30).map(({properties:p})=>({
    title:text(p?.[fields.title]),code:text(p?.[fields.code]),date:iso(p?.[fields.date]),status:status(p?.Durum),
  })).filter(x=>x.title)};
}
const renderRows = (items,more) => '<div class="list">'+(items.length?items.map(({title,code,date,status})=>
  '<article class="mv"><div><span class="label">'+escape(code)+'</span><h3>'+escape(title)+'</h3><p class="mono">'+escape(formatDate(date))+' · '+escape(status||'Durum yok')+'</p></div></article>'
 ).join(''):'<p class="empty">Bu aralıkta kayıt yok.</p>')+'</div>'+(more?'<p class="label">İlk 30 kayıt gösteriliyor.</p>':'');
const html = content => '<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
 '<meta name="robots" content="noindex,nofollow"><link rel="stylesheet" href="/portal-foundation.css"><link rel="stylesheet" href="/portal.css"><title>TREERA OS · Kişisel Notion pilotu</title>'+
 '<main class="wrap"><header class="top"><div class="wordmark">treera<i>.os</i></div><span class="label">Kişisel pilot · Salt okunur</span></header>'+
 '<header class="ops-intro"><p class="ops-eyebrow">Rouse Bowl / Canlı Notion</p><h1>İşler ve yayın takvimi</h1><p>Bu ekran Notion’a yazmaz, onay göndermez ve yayın yapmaz.</p></header>'+content+'</main></html>';

export function makeNotionPilot({env=process.env,fetcher=globalThis.fetch,now=()=>new Date()}={}) {
  return async function handler(req,res){
    const noStore={'Cache-Control':'private, no-store, max-age=0','Vercel-CDN-Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow',
      'Content-Security-Policy':"default-src 'none'; style-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'","X-Content-Type-Options":"nosniff",'Referrer-Policy':'no-referrer'};
    const send=(code,body,headers={})=>{res.writeHead(code,{...noStore,...headers,'Content-Type':'text/html; charset=utf-8'});return res.end(body)};
    const cfg=config(env);
    if (!cfg) return send(404,'Bulunamadı');
    if (req.method!=='GET') return send(405,'Bu pilot salt okunur.',{'Allow':'GET'});
    if (!accepted(req.headers.authorization,cfg.password)) return send(401,'Kişisel pilot girişi gerekiyor.',{'WWW-Authenticate':'Basic realm="TREERA Notion Pilot", charset="UTF-8"'});
    const date=todayAt(now()), month=date.slice(0,7), next=new Date(month+'-01T00:00:00Z');next.setUTCMonth(next.getUTCMonth()+1);
    const bounds=(name)=>[{property:name,date:{on_or_after:month+'-01'}},{property:name,date:{before:next.toISOString().slice(0,10)}}];
    const monthly=(code,dateField)=>({and:[{property:code,rich_text:{starts_with:'RB-'}},...bounds(dateField)]});
    const results=await Promise.allSettled([
      readSource(fetcher,cfg,cfg.calendar,monthly('Kod','Yayın Tarihi'),{title:'İçerik',code:'Kod',date:'Yayın Tarihi'},'Yayın Tarihi'),
      cfg.tasks?readSource(fetcher,cfg,cfg.tasks,monthly('Task ID','Termin'),{title:'Görev',code:'Task ID',date:'Termin'},'Termin'):null,
    ]);
    const panel=(title,r)=>'<section><div class="sl"><h2 class="label">'+title+'</h2></div>'+
      (r.status==='rejected'?'<p class="notice err">Notion okunamadı. Bağlantı erişimini kontrol et ve sayfayı yenile.</p>':r.value?renderRows(r.value.items,r.value.more):'<p class="empty">Görevler henüz bağlanmadı.</p>')+'</section>';
    return send(results[0].status==='rejected'?502:200,html(panel('Yayın takvimi · '+escape(month),results[0])+panel('Terminli işler · '+escape(month),results[1])));
  };
}
export default makeNotionPilot();
