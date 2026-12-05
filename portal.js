/* portal.html davranış katmanı. Sayfa stilleri eşleşen CSS dosyasında. */
(()=>{const V={"https://www.notion.so/000000000000000000000000000003f0?v=000000000000000000000000000003f1":"tasks","https://www.notion.so/000000000000000000000000000003f2?v=000000000000000000000000000003f3":"projects","https://www.notion.so/000000000000000000000000000003f4?v=000000000000000000000000000003f5":"team","https://www.notion.so/000000000000000000000000000003f6?v=000000000000000000000000000003f7":"z","https://www.notion.so/000000000000000000000000000003f8?v=000000000000000000000000000003f9":"commits","https://www.notion.so/000000000000000000000000000003fa?v=000000000000000000000000000003fb":"queue","https://www.notion.so/00000000000000000000000000000408?v=00000000000000000000000000000409":"posts"}, B=[["00000000000000000000000000000404","Örnek Marka"],["00000000000000000000000000000405","Örnek Kafe"],["00000000000000000000000000000406","Örnek Atölye"],["00000000000000000000000000000407","Örnek Stüdyo"]], S="000000000000000000000000000003ef", mel="000000000000000000000000000003fd", P=[
 {id:'story',day:6,hour:'18.00',type:'story',name:'Haftanın kısa notu',channel:'Instagram Story',series:'Marka Günlüğü'},
 {id:'orange',day:11,hour:'11.30',type:'feed',name:'Yeni ürün tanıtımı',channel:'Instagram Carousel',series:'Ürün Serisi'},
 {id:'saturday',day:12,hour:'12.00',type:'feed',name:'Hafta sonu içeriği',channel:'Instagram Feed',series:'Marka Günlüğü'},
 {id:'mood',day:15,hour:'19.00',type:'feed',name:'Marka hikâyesi',channel:'Instagram Reels',series:'Marka Günlüğü'},
 {id:'tt',day:18,hour:'19.00',type:'tt',name:'İlk kaşık',channel:'TikTok',series:'Marka Günlüğü'},
 {id:'sauce',day:19,hour:'12.00',type:'feed',name:'Ürün detayı',channel:'Instagram Carousel',series:'Hazırlık Serisi'},
 {id:'barbacoa',day:22,hour:'11.30',type:'feed',name:'Yeni menü detayı',channel:'Instagram Carousel',series:'Ürün Serisi'},
 {id:'kitchen',day:24,hour:'19.00',type:'feed',name:'Üretimden bir kare',channel:'Instagram Reels',series:'Hazırlık Serisi'},
 {id:'winter',day:26,hour:'12.00',type:'feed',name:'Kış hikâyesi',channel:'Instagram Reels',series:'Marka Günlüğü'},
 {id:'between',day:27,hour:'19.00',type:'feed',name:'Servisten bir kare',channel:'Instagram Feed',series:'Hazırlık Serisi'},
 {id:'end',day:31,hour:'12.00',type:'feed',name:'Yıl kapanışı',channel:'Instagram Feed',series:'Marka Günlüğü'}];
const u=id=>"https://app.notion.com/p/"+id;
const uid=n=>(0xee00+n).toString(16).padStart(32,'0');const qid=uid(90);const bowl=B[0][0];
const rows={
 projects:B.map(([id,n],i)=>({url:u(id),Proje:n,Aşama:i===1?"Beklemede":"Aktif",Prefix:["RB","RC","VAL","CS"][i],"Sonraki Adım":i===0?"Yeni ürün tanıtımı görselini incele":"Bir sonraki içerik taslağını kontrol et"})),
 team:[{url:u(mel),Ad:"Üreten",Durum:"Aktif","Tür":"Operasyon",Kapasite:6}],
 tasks:[
 {url:u(uid(1)),"Task ID":"DEMO-01","Görev":"Yeni ürün tanıtımı kapak kontrolü","Öncelik":"P1",Durum:"Üretimde","date:Termin:start":"2026-12-10",Sorumlu:[u(mel)],Proje:[u(bowl)]},
 {url:u(uid(2)),"Task ID":"DEMO-02","Görev":"Haftanın içeriklerini gözden geçir","Öncelik":"P2",Durum:"Onayda","date:Termin:start":"2026-12-11",Sorumlu:[u(mel)],Proje:[u(B[2][0])]},
 {url:u(uid(3)),"Task ID":"DEMO-03","Görev":"Örnek Marka brief bağlantılarını kontrol et","Öncelik":"P2",Durum:"Yapılacak","date:Termin:start":"2026-12-12",Sorumlu:[u(mel)],Proje:[u(bowl)]}],
 posts:P.map((r,i)=>({url:u(uid(20+i)),Kod:"DEMO-P"+(i+1),"İçerik":r.name,Durum:r.id==="orange"?"Üretimde":"Planlandı","date:Yayın Tarihi:start":"2026-12-"+String(r.day).padStart(2,"0")+"T"+r.hour.replace(".",":")+":00+03:00",
 Format:r.type==="story"?"Story":/TikTok|Reels/.test(r.channel)?"Video":/Carousel/.test(r.channel)?"Carousel":"Tekil Görsel",
 Platform:[r.type==="story"?"Instagram Story":r.type==="tt"?"TikTok":"Instagram"],Proje:[u(bowl)],
 Brief:r.id==="orange"?"Gerçek ürün, ürün detayı ve sunum. Montserrat · 4:5.":"Örnek içerik kartı.",Caption:r.id==="orange"?"Yeni ürün tanıtımı’a bir bütün, bir de yakından bakalım.":"",Görev:r.id==="orange"?[u(uid(1))]:[]})),
 queue:[{url:u(qid),Kalem:"Örnek ekip kararı · Kapak dili",Karar:"Bekliyor","date:Geldiği Tarih:start":"2026-12-10",Proje:[u(bowl)]}],z:[],commits:[]
};
const views=new Set();
let demoRecordNumber=1000;const day='2026-12-10';const events=[{summary:"Örnek · Tasarım kontrolü",start:{dateTime:day+"T15:00:00+03:00"},end:{dateTime:day+"T15:20:00+03:00"}}];
const get=(id)=>Object.values(rows).flat().find(r=>r.url&&r.url.endsWith(String(id).split('/').at(-1)));
const result=(server,tool,args={})=>{
 if(server==="Google Calendar")return {payload:tool==="list_events"?{events}:{id:"demo-event"}};
 if(server==="Canva")return {payload:{items:[]}};
 if(tool==="notion-fetch"){const r=get(args.id);return {payload:{url:r?.url,text:r?"<properties>"+JSON.stringify(r)+"</properties>":args.id===S?"<content>Örnek panel. Canlı kayıt yok.</content>":""}}}
 if(tool==="notion-update-page"){const r=get(args.page_id);if(r)Object.assign(r,args.properties);return {payload:{ok:true}}}
 if(tool==="notion-create-pages"){
  const ds=String(args.parent?.data_source_id||"");
  const target=ds==="00000000-0000-0000-0000-0000000003e8"?"tasks":ds==="00000000-0000-0000-0000-0000000003ee"?"queue":null;
  if(!target||!Array.isArray(args.pages)||!args.pages.length)throw new Error("Bu kayıt türü örnek panelde desteklenmiyor.");
  const created=args.pages.map(page=>({...page.properties,url:u(uid(demoRecordNumber++))}));
  rows[target].push(...created);
  return {payload:{results:created}};
 }
 if(tool==="notion-query-data-sources"){const data=args.data||{}, key=V[data.view_url]||(String(data.data_source_url||"").startsWith("collection://")?"posts":"tasks");return {payload:{results:rows[key]||[],has_more:false}}}
 return {payload:{results:[],has_more:false}};
};
const mcp=Object.freeze({watchTool(server,tool,args,cb){const read=()=>cb({type:"data",result:result(server,tool,args)});views.add(read);queueMicrotask(read);return ()=>views.delete(read)},callTool:async(...a)=>result(...a),invalidate:async()=>{for(const fn of views)fn()}});
const shim=Object.freeze({use:async kind=>kind==="mcp"?mcp:kind==="permissions"?{state:async()=>"granted",request:async()=>({"mcp:Notion":"granted"})}:kind==="user"?{isOwner:async()=>true}:null});
Object.defineProperty(window,"claude",{value:shim,configurable:false,writable:false});
})()
;
(function(){
  const SERVER = "Notion", TOOL = "notion-query-data-sources", PERM = "mcp:Notion";
  const DS = {
    tasks:"collection://00000000-0000-0000-0000-0000000003e8",
    projects:"collection://00000000-0000-0000-0000-0000000003e9",
    team:"collection://00000000-0000-0000-0000-0000000003ea",
    posts:"collection://00000000-0000-0000-0000-0000000003eb",
    z:"collection://00000000-0000-0000-0000-0000000003ec",
    commits:"collection://00000000-0000-0000-0000-0000000003ed",
    queue:"collection://00000000-0000-0000-0000-0000000003ee"
  };
  const SYNC_PAGE = "000000000000000000000000000003ef", FETCH = "notion-fetch";
  const LABEL = { tasks:"Görevler · 📍 Açık İşler", projects:"Projeler", team:"Ekip", posts:"İçerik Takvimi", z:"Z Kaydı", commits:"Taahhütler", queue:"Onay Kuyruğu", sync:"Sync State" };
  const KEYS = ["queue","tasks","projects","team","posts","z","commits","sync"];
  // v1.6: Notion'un kayıtlı görünümleri "view" modunda okunur; bu mod sorgu kotasına sayılmaz.
  // Yalnızca İçerik Takvimi (bu hafta filtresi) satır modunda kalır ve 15 dakikada bir yenilenir.
  const VIEW = {
    tasks:"https://www.notion.so/000000000000000000000000000003f0?v=000000000000000000000000000003f1",   // 📍 Açık İşler
    projects:"https://www.notion.so/000000000000000000000000000003f2?v=000000000000000000000000000003f3", // Default
    team:"https://www.notion.so/000000000000000000000000000003f4?v=000000000000000000000000000003f5",     // Default
    z:"https://www.notion.so/000000000000000000000000000003f6?v=000000000000000000000000000003f7",        // Tarih sırası
    commits:"https://www.notion.so/000000000000000000000000000003f8?v=000000000000000000000000000003f9",  // Default
    queue:"https://www.notion.so/000000000000000000000000000003fa?v=000000000000000000000000000003fb"     // Default
  };
  const vq = (k,n) => ({data:{mode:"view", view_url:VIEW[k], page_size:n||100}});
  const isYes = v => v===true || v==="__YES__" || v==="Yes" || v==="true";
  const toolOf = k => k==="sync" ? FETCH : TOOL;
  const OPEN_STAGES = ["Lead","Teklif","Sözleşme Bekliyor","Aktif","Teslim/Bakım","Beklemede"];
  const PROD_STAGES = ["Sözleşme Bekliyor","Aktif","Teslim/Bakım"];
  const CLOSED_TASK = ["Tamamlandı","İptal"];
  // Kapasite yalnızca Ekip tablosundaki "Kapasite" alanından gelir; koda sabit değer yazılmaz
  const CAPACITY = {};
  const Q = {
    tasks:vq("tasks"), projects:vq("projects"), team:vq("team"), z:vq("z",10), commits:vq("commits"), queue:vq("queue"),
    posts:{data:{mode:"rows",data_source_url:DS.posts,limit:100,sort:[{property:"Yayın Tarihi",direction:"ascending"}],filter:{type:"group",operator:"and",filters:[
      {type:"property",property:"Yayın Tarihi",propertyType:"date",operator:"date_is_within",value:{type:"relative",value:"this_week"}}]}}},
    sync:{id:SYNC_PAGE}
  };
  const STALE_MS = 15*60*1000;

  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const safeUrl = u => /^https:\/\/([a-z0-9-]+\.)*(notion\.so|notion\.com|google\.com|canva\.com|canva\.link)\//i.test(String(u||"")) ? String(u) : "";
  const TZ = "Europe/Istanbul";
  const ymd = d => new Intl.DateTimeFormat("en-CA",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit"}).format(d);
  const hm = t => new Intl.DateTimeFormat("tr-TR",{timeZone:TZ,hour:"2-digit",minute:"2-digit"}).format(new Date(t));
  const TODAY = "2026-12-10";
  const cap = s => s.charAt(0).toLocaleUpperCase("tr-TR") + s.slice(1);
  { const now=new Date("2026-12-10T10:00:00+03:00"); const wd=new Intl.DateTimeFormat("tr-TR",{timeZone:TZ,weekday:"long"}).format(now); const dm=new Intl.DateTimeFormat("tr-TR",{timeZone:TZ,day:"numeric",month:"long"}).format(now); $("today").textContent = `${cap(wd)}, ${dm}`; }

  const addDays = (s,n) => { const d=new Date(s+"T12:00:00Z"); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); };
  const WEEK_START = addDays(TODAY, -((new Date(TODAY+"T12:00:00Z").getUTCDay()+6)%7));
  const WEEK = Array.from({length:7},(_,i)=>addDays(WEEK_START,i));
  function dayOf(v){ if(!v) return null; const s=String(v); if(s.length<=10) return s; const d=new Date(s.replace(" ","T")); return isNaN(d)?s.slice(0,10):ymd(d); }
  function fmtDay(s){ if(!s) return "—"; const [y,m,d]=s.split("-"); return `${d}.${m}`; }
  $("week").textContent = `${fmtDay(WEEK[0])}–${fmtDay(WEEK[6])}`;
  function rels(v){ if(!v) return []; if(Array.isArray(v)) return v; try{ const a=JSON.parse(v); return Array.isArray(a)?a:[]; }catch{ return []; } }
  const idOf = u => (String(u).match(/[0-9a-f]{32}/i)||[""])[0].toLowerCase();
  const redact = s => String(s).replace(/[^\s"@,;]+@[^\s"@,;]+\.[a-z]{2,}/gi,"").replace(/\+?\d[\d\s().-]{8,}\d/g,"");
  // Kontak alanı serbest metin: yalnızca adı göster (mail/telefon ve sonrası atılır)
  const contactName = s => { const t = redact(String(s||"")).split(/[·|,;(\n/]| - | — /)[0].replace(/[:\s]+$/,"").trim(); return t || null; };
  // Notion metnindeki [ad](link) biçimini düz ada çevir; ilişki dizilerine ve linklere dokunma
  const md = v => typeof v==="string" ? v.replace(/\[([^\]]+)\]\((?:https?|mailto):[^)]*\)/g,"$1").replace(/\\([~$|*_\[\]])/g,"$1") : v;
  const clean = r => { const o={}; for(const k in r){ const v=r[k]; o[k] = (k==="url"||k==="Gmail Linki"||typeof v!=="string"||v.startsWith('["')) ? v : md(v); } return o; };
  const stripLead = (name, code) => code && String(name||"").startsWith(code) ? String(name).slice(code.length).replace(/^\s*[·:\-–—]\s*/,"") : name;
  const stripDate = s => String(s||"").replace(/^\d{1,2}\.\d{1,2}(\.\d{2,4})?\s*[·\-–—]\s*/,"");
  const withCode = (name, code) => `${esc(name||"Adsız")}${code?` <span class="code">(${esc(code)})</span>`:""}`;

  function parse(result){
    const tryObj = o => (o && typeof o==="object" && Array.isArray(o.results)) ? { rows:o.results, hasMore:!!o.has_more } : null;
    let p = result && result.payload;
    if(typeof p==="string"){ try{ p=JSON.parse(p); }catch{} }
    let out = tryObj(p);
    if(!out){
      const blk = result && Array.isArray(result.content) ? result.content.find(b=>b && b.type==="text") : null;
      if(blk){ try{ out = tryObj(JSON.parse(blk.text)); }catch{} }
    }
    if(out) return out;
    let raw; try{ raw = typeof p==="string" ? p : JSON.stringify(p ?? (result && result.content) ?? result); }catch{ raw = String(p); }
    return { rows:null, raw: redact(String(raw||"").slice(0,200)) };
  }

  const state = { queue:null, tasks:null, projects:null, team:null, posts:null, z:null, commits:null, commitsDb:null, sync:null };
  const src = {}; KEYS.forEach(k=>src[k]={status:"bekliyor", code:null, count:null, hasMore:false, storedAt:null, raw:null});
  const FILTERS = ["all","late","block","review"];
  const FLABEL = { all:"Hepsi", late:"Geciken", block:"Bloke", review:"Onayda" };
  const store = { get(k){ try{ return localStorage.getItem(k); }catch{ return null; } }, set(k,v){ try{ localStorage.setItem(k,v); }catch{} } };
  let listFilter = FILTERS.includes(store.get("tp-filter")) ? store.get("tp-filter") : "all";

  // ——— Tema: Sistem → Koyu → Açık
  const THEMES = [null,"dark","light"], TLABEL = { null:"Sistem", dark:"Koyu", light:"Açık" };
  let theme = THEMES.includes(store.get("tp-theme")) ? store.get("tp-theme") : null;
  function applyTheme(){ if(theme) document.documentElement.setAttribute("data-theme",theme); else document.documentElement.removeAttribute("data-theme"); $("theme").textContent = `Tema · ${TLABEL[theme]}`; }
  $("theme").addEventListener("click",()=>{ theme = THEMES[(THEMES.indexOf(theme)+1)%3]; store.set("tp-theme", theme||""); applyTheme(); });
  applyTheme();

  function errText(e){
    const s = "Notion";
    switch(e && e.code){
      case "needs_reauth": return `${s} bağlantısının süresi dolmuş. claude.ai → Ayarlar → Bağlayıcılar'dan ${s}'u yeniden bağla.`;
      case "server_not_connected": case "selection_required": return `${s} bağlı değil. claude.ai → Ayarlar → Bağlayıcılar'dan ${s}'u bağla.`;
      case "not_in_manifest": case "consent_required": return `Bu panelin ${s}'u okumasına izin verilmedi. Sayfanın İzinler menüsünden açabilirsin.`;
      case "blocked_by_policy": return `Kuruluş politikası bu okumayı engelliyor.`;
      case "approval_required": return `Bu okuma yönetici onayı bekliyor.`;
      case "server_unavailable": case "rate_limited": return `${s} şu an yanıt vermiyor. Panel birkaç dakika içinde kendisi tekrar dener.`;
      case "upstream_error": return `${s} yanıtı eksik geldi. Yenile'ye bas.`;
      case "tool_error": return `${s} sorguyu reddetti. Ayrıntı Sistem panelinde.`;
      case "unexpected": return `Beklenmeyen yanıt biçimi. Ayrıntı Sistem panelinde.`;
      case "not_granted": case "capability_disabled": case "capability_removed": return `Bu görünümde canlı veri kullanılamıyor. Paneli claude.ai içinde aç.`;
      default: return `Okuma tamamlanamadı (${e && e.code || "hata"}). Yenile'ye bas.`;
    }
  }
  const DENY = new Set(["needs_reauth","server_not_connected","selection_required","not_in_manifest","blocked_by_policy","approval_required","not_granted","capability_disabled","capability_removed","consent_required"]);

  // ——— Türetilmiş veri
  function classify(r){
    const d=dayOf(r["date:Termin:start"]);
    // Termini geçen her açık iş gecikmiş sayılır; bloke ve onaydaki işler de dahil
    return { late: !!d && d < TODAY, block: r.Durum==="Bloke", review: r.Durum==="Onayda", day:d, over: d && d < TODAY ? Math.round((new Date(TODAY+"T12:00:00Z")-new Date(d+"T12:00:00Z"))/864e5) : 0 };
  }
  // 🧊 Buzdolabı: Bloker alanı "🧊 Buzdolabı" ile başlayan işler bilinçli beklemededir; geciken/bloke sayımına ve yüke girmez
  const isIce = r => /^\s*🧊|^\s*buzdolab/i.test(String(r.Bloker||""));
  function derive(){
    const people = {}; (state.team||[]).forEach(p=>people[idOf(p.url)] = p);
    const all = state.tasks ? state.tasks.filter(r=>!CLOSED_TASK.includes(r.Durum)).map(r=>({r, c:classify(r), owners:rels(r.Sorumlu).map(idOf), projs:rels(r.Proje).map(idOf)})) : null;
    const tasks = all ? all.filter(t=>!isIce(t.r)) : null;
    const ice = all ? all.filter(t=>isIce(t.r)) : null;
    const projects = state.projects ? state.projects.filter(p => OPEN_STAGES.includes(p["Aşama"]) && !/^\\?\[SİL/.test(String(p.Proje||""))) : null;
    const byProj = {}; (tasks||[]).forEach(t=>t.projs.forEach(id=>(byProj[id] ||= []).push(t)));
    const gapOf = p => PROD_STAGES.includes(p["Aşama"]) && (p["Sözleşme"]==="Yok"||p["Sözleşme"]==="Gönderildi");
    return { people, tasks, ice, projects, byProj, gapOf };
  }
  function projStatus(p, D){
    const ts = D.byProj[idOf(p.url)] || [];
    // Kırmızı yalnızca gerçek acil durum: geciken P0/P1 işi ya da termini geçmiş bloke işi olan proje
    if(ts.some(t=>t.c.late && (["P0","P1"].includes(t.r["Öncelik"]) || t.c.block))) return "crit";
    if(p["Aşama"]==="Beklemede") return "idle";
    if(D.gapOf(p) || ts.some(t=>t.c.block || t.c.review || t.c.late)) return "attn";
    return "ok";
  }
  const nameOf = (id, D) => D.people[id] ? D.people[id].Ad : (state.team ? "Ekip dışı" : "…");
  const ownersText = (t, D) => t.owners.length ? t.owners.map(id=>nameOf(id,D)).join(" + ") : "Sahipsiz";
  const tStatus = c => c.late ? "crit" : c.block ? "crit" : c.review ? "attn" : "";
  const tWord = (t) => { const w=[]; if(t.c.block) w.push("Bloke"); if(t.c.review) w.push("Onayda"); if(t.c.late) w.push(`Gecikti · ${t.c.over} gün`); return w.length ? w.join(" · ") : (t.r.Durum||"Açık"); };

  // ——— Vitrin
  function renderSentence(D){
    const el=$("sentence");
    if(!D.tasks && !D.projects && !state.posts){ return; }
    const late = D.tasks ? D.tasks.filter(t=>t.c.late).length : null;
    const gap = D.projects ? D.projects.filter(D.gapOf).length : null;
    const posts = state.posts ? weekPosts().length : null;
    const parts = [];
    if(late) parts.push(`<em>${late} iş gecikmiş</em>`);
    if(gap) parts.push(`${gap} projede sözleşme yok`);
    if(posts) parts.push(`${posts} yayın planda`);
    const dueC = state.sync ? state.sync.commits.filter(c=>c.open && c.due && c.due.day<=TODAY).length : 0;
    if(dueC) parts.push(`<em>${dueC} taahhüdün vadesi geldi</em>`);
    const overC = D.projects ? collect(D).over.length : 0;
    if(overC) parts.push(`<em>${overC} tahsilatın vadesi geçti</em>`);
    if(!parts.length){ el.textContent = (late===null||gap===null||posts===null) ? "Notion okunuyor…" : "Bugün temiz."; return; }
    const last = parts.pop();
    el.innerHTML = `Bugün ${parts.length ? parts.join(", ")+" ve "+last : last}.`;
  }
  let orbitAnimated=false;
  function renderOrbit(D){
    const g=$("nodes"); if(!D.projects){ g.innerHTML=""; return; }
    const RANKST = { crit:0, attn:1, ok:2, idle:3 };
    const openN = p => (D.byProj[idOf(p.url)]||[]).length;
    const list = D.projects.slice().sort((a,b)=>RANKST[projStatus(a,D)]-RANKST[projStatus(b,D)] || openN(b)-openN(a) || String(a.Proje).localeCompare(String(b.Proje),"tr"));
    const n=list.length, cx=200, cy=200, R=116;
    const step = n ? Math.min(40, Math.floor(560/n)) : 0;
    const svg=$("orbit");
    if(!orbitAnimated && n){ svg.classList.add("enter"); svg.style.setProperty("--step", step+"ms"); orbitAnimated=true; setTimeout(()=>svg.classList.remove("enter"), 700); }
    const head = s => String(s||"").split(/\s[·|]\s|\s\(/)[0].trim();
    const heads = list.map(p=>head(p.Proje)); const dup = h => heads.filter(x=>x===h).length>1;
    const cut = w => w.length>15 ? w.slice(0,14)+"…" : w;
    const WORD = { ok:"yolunda", attn:"dikkat", crit:"kritik", idle:"beklemede" };
    // Etiketler yarıçap boyunca dışa doğru yazılır; sol yarıda okunur kalsın diye 180° çevrilir
    g.innerHTML = list.map((p,i)=>{
      const a=(i/n)*2*Math.PI - Math.PI/2, x=cx+R*Math.cos(a), y=cy+R*Math.sin(a);
      const st=projStatus(p,D), deg=a*180/Math.PI, left=Math.cos(a)<-1e-6;
      const lx=cx+(R+12)*Math.cos(a), ly=cy+(R+12)*Math.sin(a);
      const label = cut((dup(heads[i]) || heads[i].length<8) ? String(p.Proje).replace(/\s·\s/g," ") : heads[i]);
      return `<g class="node ${st}" style="--i:${i}" tabindex="0" role="button" data-proj="${esc(idOf(p.url))}" aria-label="${esc(p.Proje)} · ${esc(p["Aşama"])} · ${WORD[st]}">
        <circle class="hit" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10"/>
        <circle class="pt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3.5+Math.min(4.5,Math.sqrt(openN(p))*1.1)).toFixed(1)}"/>
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" dy="3" text-anchor="${left?"end":"start"}" transform="rotate(${(left?deg+180:deg).toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})">${esc(label)}</text></g>`;
    }).join("");
  }
  function renderLedger(D){
    const t=D.tasks;
    $("k-late").textContent = t ? t.filter(x=>x.c.late).length : "–";
    $("k-block").textContent = t ? t.filter(x=>x.c.block).length : "–";
    $("k-review").textContent = t ? t.filter(x=>x.c.review).length : "–";
    $("k-contract").textContent = D.projects ? D.projects.filter(D.gapOf).length : "–";
  }
  function renderPeople(D){
    if(!D.tasks) return;
    const box=$("people"); if(!box) return;
    const rows = {};
    const active = (state.team||[]).filter(p=>p.Durum==="Aktif" && p["Tür"]!=="Müşteri Tarafı");
    active.forEach(p=>rows[idOf(p.url)] = { id:idOf(p.url), name:p.Ad||"—", ts:[] });
    const orphan = { id:"_", name:"Sahipsiz ya da ekip dışı", ts:[] };
    D.tasks.forEach(t=>{
      const hit = t.owners.filter(id=>rows[id]);
      if(hit.length) hit.forEach(id=>rows[id].ts.push(t)); else orphan.ts.push(t);
    });
    const list = Object.values(rows).sort((a,b)=>b.ts.length-a.ts.length);
    if(orphan.ts.length && state.team) list.push(orphan);
    if(!state.team){ box.innerHTML=`<div class="empty">Ekip okunuyor…</div>`; return; }
    if(!list.length){ box.innerHTML=`<div class="empty">Ekip tablosunda aktif kişi yok. Ekip'te Durum "Aktif" olan kişiler burada görünür.</div>`; return; }
    const scale = Math.max(12, ...list.map(p=>p.ts.length));
    const pct = n => (n/scale*100).toFixed(2)+"%";
    box.innerHTML = list.map(p=>{
      const block=p.ts.filter(t=>t.c.block).length, rev=p.ts.filter(t=>!t.c.block && t.c.review).length, late=p.ts.filter(t=>!t.c.block && !t.c.review && t.c.late).length, rest=p.ts.length-late-block-rev;
      const capN = Object.keys(CAPACITY).find(k=>p.name.startsWith(k));
      const capLine = capN ? `<span class="cap" style="left:${pct(CAPACITY[capN])}" title="Kapasite: ${CAPACITY[capN]} açık iş"><b>${CAPACITY[capN]}</b></span>` : "";
      const seg = (cls,n) => n ? `<i class="${cls}" style="width:${pct(n)}"></i>` : "";
      return `<button class="prow" type="button" data-person="${esc(p.id)}" aria-label="${esc(p.name)}: ${p.ts.length} açık iş, ${late} geciken, ${block} bloke, ${rev} onayda">
        <span class="nm">${esc(p.name)}</span><span class="ct">${p.ts.length}</span>
        <span class="bar">${seg("late",late)}${seg("block",block)}${seg("review",rev)}${seg("rest",rest)}${capLine}</span></button>`;
    }).join("");
  }
  function weekPosts(){
    return (state.posts||[]).map(r=>({r, d:dayOf(r["date:Yayın Tarihi:start"])}))
      .filter(x=> x.d && x.d>=WEEK[0] && x.d<=WEEK[6] && x.r.Durum!=="İptal" && x.r.Durum!=="Arşiv");
  }
  function renderWeek(){
    if(!state.posts) return;
    const byDay = {}; weekPosts().forEach(x=>(byDay[x.d] ||= []).push(x.r));
    const cls = s => s==="Yayında"?"ok":s==="Revize"?"crit":(s==="Onayda"||s==="Üretimde")?"attn":s==="Planlandı"?"idle":"";
    const wd = d => new Intl.DateTimeFormat("tr-TR",{weekday:"short",timeZone:"UTC"}).format(new Date(d+"T12:00:00Z"));
    $("weekgrid").innerHTML = WEEK.map(d=>{
      const items = byDay[d]||[];
      return `<div class="day${d===TODAY?" today":""}"><div class="dh"><div class="label">${esc(wd(d))}${d===TODAY?" · bugün":""}</div><div class="dn">${+d.slice(8)}</div></div>
        <div class="items">${items.length ? items.map(r=>`<a class="post" href="${esc(safeUrl(r.url)||"#")}" target="_blank" rel="noopener" title="${esc(r.Durum||"")}"><span class="dot ${cls(r.Durum)}"></span><span>${withCode(stripLead(r["İçerik"], r.Kod), r.Kod)}</span></a>`).join("")
          : `<div class="none">—</div>`}</div></div>`;
    }).join("");
    const n = weekPosts().length;
    $("m-posts").textContent = n ? `${n} yayın` : "Bu hafta planlı yayın yok";
  }
  function renderZ(){
    if(!state.z || !$("zlog")) return;
    const list = state.z.slice().sort((a,b)=> String(b["date:Tarih:start"]||"").localeCompare(String(a["date:Tarih:start"]||""))).slice(0,5);
    const dot = s => s==="Uygun"?"ok":s==="Eksik"?"attn":s==="Revize Haftaya"?"attn":"idle";
    $("zlog").innerHTML = list.length ? list.map(r=>`<button class="zrow${r["Şablon Uyumu"]==="Eksik"?" miss":""}" type="button" data-z="${esc(idOf(r.url))}">
        <span class="mono">${fmtDay(dayOf(r["date:Tarih:start"]))}</span><span>${esc(stripDate(r["Kayıt"])||"Adsız kayıt")}</span>
        <span class="fit"><span class="dot ${dot(r["Şablon Uyumu"])}"></span>${esc(r["Şablon Uyumu"]||"Değerlendirilmedi")}</span></button>`).join("")
      : `<div class="empty">Henüz kayıt yok. Ana Sistem, Ekip üyesi 2'nın Z raporu ya da iş maili geldiğinde buraya ekler.</div>`;
  }
  // ——— Sync State (Ana Sistem'in defteri): yalnızca üç bölüm okunur, gerisine dokunulmaz
  function syncText(result){
    let p = result && result.payload;
    if(typeof p==="string"){ try{ p=JSON.parse(p); }catch{} }
    let t = typeof p==="string" ? p : (p && typeof p.text==="string" ? p.text : null);
    if(!t && result && Array.isArray(result.content)){ t = result.content.filter(b=>b&&b.type==="text").map(b=>b.text).join("\n"); try{ const j=JSON.parse(t); if(j && typeof j.text==="string") t=j.text; }catch{} }
    if(!t) return null;
    const m = t.match(/<content>([\s\S]*?)<\/content>/); return m ? m[1] : t;
  }
  const unesc = v => String(v).replace(/\\([|$~*_])/g,"$1");
  function section(txt, key){
    const parts = txt.split(/^## /m); const hit = parts.find(x=>x.split("\n")[0].includes(key));
    return hit ? hit.split("\n").slice(1).map(l=>redact(md(unesc(l))).trim()).filter(Boolean) : null;
  }
  function dueOf(str){
    const m = String(str).match(/(\d{1,2})\.(\d{1,2})(?:\.(\d{2,4}))?(?:\s+(\d{1,2}:\d{2}))?/); if(!m) return null;
    const now = new Date(TODAY+"T12:00:00Z"); let y = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : now.getUTCFullYear();
    const mo=+m[2], d=+m[1]; if(!m[3] && mo < now.getUTCMonth()+1-6) y++;
    return { day:`${y}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`, time:m[4]||"" };
  }
  function parseSync(result){
    const txt = syncText(result); if(!txt || !/^## /m.test(txt)) return { raw: redact(String(txt||JSON.stringify(result&&result.payload)||"").slice(0,200)) };
    const tl = section(txt,"Taahhüt Defteri"), ap = section(txt,"Pending Approvals"), cash = section(txt,"Nakit Listesi");
    const commits = (tl||[]).filter(l=>/^T-\d+/.test(l)).map(l=>{
      const f = l.split(/\s\|\s/).map(x=>x.trim());
      const status = f[f.length-1]||""; const due = dueOf(f[3]||"");
      return { id:f[0], who:f[1]||"", what:f[2]||"", when:f[3]||"", ref:f[4]||"", status, due,
        open: /açık/i.test(status) && !/kapandı|tamamlandı|✓/i.test(status) };
    });
    const approvals = (ap||[]).filter(l=>/^(P-\S+|[A-Z] ·)/.test(l)).map(l=>({ line:l, open: !/✓\s*UYGULANDI|✗|İPTAL|UYGULANDI/i.test(l) }));
    const warn = tl && tl.some(l=>/\|/.test(l)) && !commits.length ? "Taahhüt Defteri'nde satır var ama hiçbiri okunamadı. Ana Sistem satır biçimini değiştirmiş olabilir; 'T-nn | kim → kime | ne | vade | kaynak | görev | durum' biçimi bekleniyor." : null;
    return { commits, approvals, cash: cash||[], warn, found:{ commits:!!tl, approvals:!!ap, cash:!!cash } };
  }

  // ——— Para: Projeler tablosundan aşamalar; tutarlar 🤝 Taahhütler tablosundan (projeye bağlı, Treera'ya gelen açık taahhüt).
  // "Tutar (TL)" alanı yalnızca eski kayıtlar için yedek; o da yoksa Sync State Nakit Listesi, en son "?"
  function incomingOf(p){
    const pid = idOf(p.url); if(!pid || !state.commits) return null;
    const RE = /(\d{1,3}(?:\.\d{3})+|\d+)\s?(TL|\$|USD|€|EUR)(?![A-Za-z])/i;
    const list = state.commits.filter(r=> rels(r.Proje).map(idOf).includes(pid) && /treera/i.test(String(r.Kime||"")) && (r.Durum==="Açık"||r.Durum==="Ertelendi"))
      .map(r=>{ const m = String(r["Taahhüt"]||"").match(RE); if(!m) return null; const n = Number(m[1].replace(/\./g,"")); if(!isFinite(n) || n<=0) return null;
        const c = m[2].toUpperCase(); return { n, cur: c==="EUR"?"€":c, due: dayOf(r["date:Vade:start"]), code: r.Kod||"", url: r.url }; })
      .filter(Boolean).sort((a,b)=> String(a.due||"9999").localeCompare(String(b.due||"9999")));
    return list[0] || null;
  }
  const fmtAmt = x => x.cur==="TL" ? tl(x.n) : `${x.n.toLocaleString("tr-TR")} ${x.cur}`;
  const CASH_STEPS = [
    { k:"collect", t:"Tahsil edilecek", d:"Sözleşme imzalı, ödeme bekliyor ya da Taahhütler'de açık gelen ödeme var", f:p=>(["İmzalı","Gerekmez"].includes(p["Sözleşme"]) && ["Bekliyor","Kısmi"].includes(p["Ödeme"])) || !!incomingOf(p) },
    { k:"invoice", t:"Faturalanabilir", d:"İmzalı, üretimde, ödeme kaydı yok", f:p=>p["Sözleşme"]==="İmzalı" && ["Aktif","Teslim/Bakım"].includes(p["Aşama"]) && (!p["Ödeme"]||p["Ödeme"]==="Yok") },
    { k:"sign", t:"İmza + peşinat bekleyen", d:"Üretim var ya da başlamak üzere, sözleşme yok", f:p=>PROD_STAGES.includes(p["Aşama"]) && ["Yok","Gönderildi",undefined,""].includes(p["Sözleşme"]) },
    { k:"offer", t:"Teklif bekleyen", d:"Teklif aşamasında", f:p=>p["Aşama"]==="Teklif" }
  ];
  function cashGroups(D){
    const pool = (D.projects||[]).filter(p=>p["Tür"]!=="İç" && !["Gerekmez","Alındı"].includes(p["Ödeme"]));
    const used = new Set();
    return CASH_STEPS.map(st=>{ const list = pool.filter(p=>!used.has(p.url) && st.f(p)).sort((a,b)=>(amountOf(a).amt==="?")-(amountOf(b).amt==="?")); list.forEach(p=>used.add(p.url)); return {...st, list}; });
  }
  function amountOf(p){
    const n = Number(p["Tutar (TL)"]);
    if(p["Tutar (TL)"]!=null && p["Tutar (TL)"]!=="" && isFinite(n) && n>0){
      const v = p["date:Ödeme Vadesi:start"] ? dayOf(p["date:Ödeme Vadesi:start"]) : null;
      return { amt:`${n.toLocaleString("tr-TR")} TL${p["Ücret Modeli"]==="Aylık Retainer"?"/ay":""}`, line:null, due:v, src:"alan" };
    }
    const inc = incomingOf(p);
    if(inc) return { amt:fmtAmt(inc), line:null, due:inc.due, src:"taahhüt", code:inc.code };
    const lines = state.sync && state.sync.cash || []; const low = x => String(x||"").toLocaleLowerCase("tr-TR");
    const head = low(String(p.Proje||"").split(/\s[·|]\s|\s\(/)[0]); const w = head.split(/\s+/);
    const firsts = (state.projects||[]).map(x=>low(String(x.Proje||"").split(/\s+/)[0]));
    // Tutar yalnızca satır projenin tam adıyla başlıyorsa okunur; tahminle eşleştirme yapılmaz
    const line = head.length>=6 ? lines.find(l=>low(l).startsWith(head)) : null;
    if(!line) return { amt:"?", line:null };
    const m = line.match(/(\d{1,3}(?:\.\d{3})+|\d+(?:\/\d+(?:\.\d{3})*)?)\s?(TL|\$|USD|€|EUR)(\/ay)?/);
    return { amt: m ? m[0].replace(/\s+/g," ") : "?", line };
  }
  function renderCash(D){
    if(!D.projects || !$("cash")) return;
    const g = cashGroups(D);
    $("cash").innerHTML = g.map((st,i)=>`<button class="cc" type="button" data-cash="${st.k}">
      <span class="step">${i+1} · ${esc(st.t)}</span><span class="n">${st.list.length}</span>
      ${st.list.length ? `<ul>${st.list.slice(0,3).map(p=>`<li><span>${esc(String(p.Proje).split(/\s·\s/)[0])}</span><span class="amt">${esc(amountOf(p).amt)}</span></li>`).join("")}${st.list.length>3?`<li><span class="label">+${st.list.length-3} proje</span></li>`:""}</ul>`
        : `<span class="label">${i===0?"Tahsil sırası boş":"Bu aşamada proje yok"}</span>`}</button>`).join("");
  }
  function openCash(k){
    const render = ()=>{
      const D=derive(); const st = cashGroups(D).find(x=>x.k===k); if(!st) return;
      const body = `<p style="margin:0;color:var(--fg-2)">${esc(st.d)}. Tutar 🤝 Taahhütler tablosundan okunur: projeye bağlı, Treera'ya gelen açık ya da ertelenmiş taahhütlerin vadesi en yakın olanı. Projeler'deki "Tutar (TL)" alanı yalnızca eski kayıtlar için yedektir; ikisi de yoksa Sync State Nakit Listesi'ne bakılır, o da yoksa "?" yazar.</p>
        ${st.list.length ? `<div class="tl">${st.list.map(p=>{ const a=amountOf(p); return `<button class="ti" type="button" data-proj="${esc(idOf(p.url))}"><span class="dot ${D.gapOf(p)?"crit":"attn"}"></span>
          <span class="tt">${withCode(p.Proje, p.Prefix)}</span>
          <span class="tm"><span>Tutar: ${esc(a.amt)}${a.src==="alan"?"":a.src==="taahhüt"?` (Taahhütler${a.code?" · "+esc(a.code):""})`:a.amt==="?"?"":" (metinden)"}</span>${a.due?`<span>·</span><span>Vade ${esc(fmtDay(a.due))}</span>`:""}<span>·</span><span>Sözleşme: ${esc(p["Sözleşme"]||"—")}</span><span>·</span><span>Ödeme: ${esc(p["Ödeme"]||"—")}</span></span>
          ${p["Sonraki Adım"]?`<span class="tb">${esc(String(p["Sonraki Adım"]).slice(0,200))}</span>`:""}</button>`; }).join("")}</div>` : `<div class="empty">Bu aşamada proje yok.</div>`}
        ${state.sync && state.sync.cash.length ? `<div><div class="label">Sync State · Nakit Listesi</div><div class="lines">${state.sync.cash.map(l=>`<div>${esc(l)}</div>`).join("")}</div></div>` : ""}`;
      openSheet("Para", st.t, body, render);
    };
    render();
  }

  // ——— Müşteriler · tahsilat (v1.9): tutar ve vade 🤝 Taahhütler tablosundan (projeye bağlı, Treera'ya gelen açık taahhüt); Tutar (TL) + Ödeme Vadesi yalnızca eski kayıtlar için yedek
  const PAID = ["Alındı","Gerekmez"];
  const CUST_STAGES = ["Lead","Teklif","Sözleşme Bekliyor","Aktif","Teslim/Bakım"];
  const tl = n => `${Number(n).toLocaleString("tr-TR")} TL`;
  function money(p){
    const n = Number(p["Tutar (TL)"]); const has = p["Tutar (TL)"]!=null && p["Tutar (TL)"]!=="" && isFinite(n) && n>0;
    if(!has){ const inc = incomingOf(p);
      if(inc){ const d = inc.due; const c = !d ? "" : d < TODAY ? "crit" : d <= addDays(TODAY,7) ? "attn" : "";
        return { n:inc.n, cur:inc.cur, amt:fmtAmt(inc), due:d, open:true, cls:c, code:inc.code }; } }
    const due = p["date:Ödeme Vadesi:start"] ? dayOf(p["date:Ödeme Vadesi:start"]) : null;
    const open = !PAID.includes(p["Ödeme"]);
    const cls = !open || !due ? "" : due < TODAY ? "crit" : due <= addDays(TODAY,7) ? "attn" : "";
    return { n: has?n:null, amt: has ? tl(n)+(p["Ücret Modeli"]==="Aylık Retainer"?"/ay":"") : "—", due, open, cls };
  }
  function custList(D){
    if(!D.projects) return null;
    return D.projects.filter(p=> p["Tür"]==="Müşteri" && (CUST_STAGES.includes(p["Aşama"]) || (money(p).due && money(p).open))).map(p=>{
      const ts = D.byProj[idOf(p.url)]||[]; const m = money(p);
      const days = ts.map(t=>t.c.day).filter(Boolean).sort();
      return { p, m, n:ts.length, late:ts.filter(t=>t.c.late).length, next:days[0]||null, st:projStatus(p,D) };
    }).sort((a,b)=> (a.m.cls==="crit"?0:1)-(b.m.cls==="crit"?0:1) || ({crit:0,attn:1,ok:2,idle:3}[a.st])-({crit:0,attn:1,ok:2,idle:3}[b.st]) || String(a.m.due||"9").localeCompare(String(b.m.due||"9")));
  }
  function collect(D){
    const L = custList(D)||[]; const lim = addDays(TODAY,30);
    const soon = L.filter(x=>x.m.open && x.m.n && x.m.due && x.m.due>=TODAY && x.m.due<=lim);
    const over = L.filter(x=>x.m.open && x.m.due && x.m.due<TODAY);
    return { soon, over, sum: soon.reduce((a,x)=>a+(x.m.cur && x.m.cur!=="TL" ? 0 : x.m.n),0) };
  }
  function renderCust(D){
    const box=$("cust"); if(!box || !D.projects) return;
    const L = custList(D); const C = collect(D);
    $("m-cust").textContent = `30 gün içinde ${tl(C.sum)} bekleniyor${C.over.length?` · ${C.over.length} vadesi geçti`:""}`;
    box.innerHTML = L.length ? `<div class="cr head"><span></span><span>Proje</span><span class="c">Açık iş</span><span class="c r">Tutar</span><span class="c r">Vade</span></div>` + L.map(x=>{
      const p=x.p; const sub=[p["Aşama"], `sözleşme ${String(p["Sözleşme"]||"—").toLocaleLowerCase("tr-TR")}`, p["Ödeme"]?`ödeme ${String(p["Ödeme"]).toLocaleLowerCase("tr-TR")}`:""].filter(Boolean).join(" · ");
      return `<button class="cr" type="button" data-proj="${esc(idOf(p.url))}"><span class="dot ${x.st}"></span>
        <span class="nm">${withCode(String(p.Proje).split(/\s·\s/)[0], p.Prefix)}<small>${esc(sub)}${x.next?` · sıradaki termin ${fmtDay(x.next)}`:""}${x.m.code?` · ${esc(x.m.code)}`:""}</small></span>
        <span class="c ${x.late?"crit":""}">${x.n}<span class="mo"> açık iş</span>${x.late?` · ${x.late} geciken`:""}</span>
        <span class="c r amt">${esc(x.m.amt)}</span>
        <span class="c r due ${x.m.cls}">${x.m.due?fmtDay(x.m.due)+(x.m.cls==="crit"?" · geçti":""):"—"}</span></button>`; }).join("")
      : `<div class="empty">Açık müşteri projesi yok.</div>`;
  }
  // ——— 🧊 Buzdolabı
  function openIce(){
    const render=()=>{ const D=derive(); const ice=D.ice||[];
      const byP={}; ice.forEach(t=>{ const pid=t.projs[0]||"_"; (byP[pid] ||= []).push(t); });
      const pname = id => { const p=(D.projects||[]).find(x=>idOf(x.url)===id); return p ? String(p.Proje).split(/\s·\s/)[0] : "Projesiz"; };
      const body = `<p style="margin:0;color:var(--fg-2)">Bloker alanı "🧊 Buzdolabı" ile başlayan işler. Bilinçli beklemede; geciken, bloke, kişi yükü ve sağlık sayımlarına girmez. Geri almak için Notion'da Bloker satırını değiştir.</p>
        ${ice.length ? Object.keys(byP).map(pid=>`<div><div class="label">${esc(pname(pid))} · ${byP[pid].length}</div><div class="tl">${byP[pid].map(t=>`<button class="ti" type="button" data-task="${esc(idOf(t.r.url))}"><span class="dot idle"></span><span class="tt">${withCode(t.r["Görev"], t.r["Task ID"])}</span><span class="tm"><span>${esc(t.r["Öncelik"]||"—")}</span><span>·</span><span>${esc(ownersText(t,D))}</span></span></button>`).join("")}</div></div>`).join("") : `<div class="empty">Buzdolabında iş yok.</div>`}`;
      openSheet("Detay", `🧊 Buzdolabı · ${ice.length}`, body, render); };
    render();
  }

  // ——— Taahhüt defteri
  const cleanRef = r => String(r||"").replace(/\bthreads?\s+[0-9a-f]{12,}(\s*·\s*[0-9a-f]{12,})*/gi,"mail").replace(/\b[0-9a-f]{16}\b/gi,"").trim();
  function commitClass(c){ if(!c.due) return ""; if(c.due.day < TODAY) return "late"; if(c.due.day <= addDays(TODAY,1)) return "soon"; return ""; }
  function renderCommit(){
    const box=$("commit"); const S=state.sync; if(!S || !box) return;
    if(!S.found.commits){ box.innerHTML=`<div class="empty">Sync State'te "Taahhüt Defteri" bölümü bulunamadı. Ana Sistem bir sonraki çalışmada ekler.</div>`; if($("m-commit")) $("m-commit").textContent=""; return; }
    const open = S.commits.filter(c=>c.open);
    const rank = c => { const k=commitClass(c); return k==="late"?0:k==="soon"?1:c.due?2:3; };
    const list = open.slice().sort((a,b)=> rank(a)-rank(b) || String(a.due&&a.due.day+a.due.time||"9").localeCompare(String(b.due&&b.due.day+b.due.time||"9")));
    const late = open.filter(c=>commitClass(c)==="late").length, soon = open.filter(c=>commitClass(c)==="soon").length;
    if($("m-commit")) $("m-commit").textContent = `${open.length} açık${late?` · ${late} vadesi geçti`:""}${soon?` · ${soon} bugün/yarın`:""}`;
    box.innerHTML = (S.warn?`<div class="warn">${esc(S.warn)}</div>`:"") + (list.length ? list.map(c=>`<div class="crow ${commitClass(c)}">
        <span class="when">${c.due?`${fmtDay(c.due.day)}${c.due.time?" "+esc(c.due.time):""}`:"tarihsiz"}</span>
        <span>${esc(c.what)} <span class="code">(${esc(c.id)})</span><span class="who">${esc(c.who)}${c.status.includes("·")?" · "+esc(c.status.split("·").slice(1).join("·").trim()).slice(0,160):""}</span></span>
        <span class="ref">${esc(cleanRef(c.ref))}</span></div>`).join("")
      : `<div class="empty">Açık taahhüt yok.</div>`);
  }
  function renderApprovals(){
    const b=$("approvals");
    if(!state.queue){ b.hidden=true; return; }
    const n = queueItems().filter(x=>x.k==="Bekliyor").length;
    b.hidden = false; b.textContent = n ? `Onayını bekleyen ${n} karar` : "Bekleyen karar yok";
  }

  // ——— Onay masası: Onay Kuyruğu tablosu. Panel yalnızca Karar, Karar Tarihi ve Not yazar; uygulamayı Ana Sistem yapar.
  let tab = ["bugun","onay","main","tasarim"].includes(store.get("tp-tab")) ? store.get("tp-tab") : "bugun";
  function showTab(t){
    tab = t; store.set("tp-tab", t);
    document.documentElement.dataset.activeView=t;
    $("view-bugun").hidden = t!=="bugun"; $("view-onay").hidden = t!=="onay"; $("view-main").hidden = t!=="main"; $("view-tasarim").hidden = t!=="tasarim"; if(t==="tasarim") window.dispatchEvent(new Event("ds-open"));
    $("tabs").querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.tab===t)));
  }
  $("tabs").addEventListener("click", e=>{ const b=e.target.closest("[data-tab]"); if(b) showTab(b.dataset.tab); });
  showTab(tab);

  const qact = {}; // satır id → { phase: idle|confirm|saving|ok|err|unverified, kind, note, msg }
  const QK = { onay:"Onay", revize:"Revize", ertele:"Ertele", ret:"Ret" };
  function ageOf(r){ const d=dayOf(r["date:Geldiği Tarih:start"]); return d ? Math.max(0, Math.round((new Date(TODAY+"T12:00:00Z")-new Date(d+"T12:00:00Z"))/864e5)) : null; }
  function queueItems(){ return (state.queue||[]).map(r=>({ r, id:idOf(r.url), age:ageOf(r), k:r.Karar||"Bekliyor" })); }
  const ageCls = a => a==null ? "" : a>=4 ? "crit" : a>=2 ? "attn" : "ok";
  function qCard(x){
    const meta=[x.r["Gönderen"],x.r["Tür"],x.age==null?"Tarih yok":x.age===0?"Bugün geldi":x.age+" gündür bekliyor"].filter(Boolean);
    return `<article class="qcard ops-queue-card"><div class="ops-feature-top"><span class="ops-eyebrow">Karar bekliyor</span><span class="ops-state ${ageCls(x.age)}">${esc(x.age==null?"Bekliyor":x.age===0?"Bugün":x.age+" gün")}</span></div>
      <h2 class="ops-card-name">${esc(x.r.Kalem||"Adsız kalem")}</h2>
      ${meta.length?`<p class="ops-copy">${meta.map(esc).join(" · ")}</p>`:""}
      <button class="ops-action" type="button" data-qd="open" data-q="${esc(x.id)}" aria-haspopup="dialog">Kararı incele <span aria-hidden="true">→</span></button></article>`;
  }
  function openDecision(id,focus){
    const x=queueItems().find(q=>q.id===id);
    if(!x||x.k!=="Bekliyor")return;
    const a=qact[id]||={phase:"idle",kind:"",note:"",msg:""};
    const saving=a.phase==="saving", editing=!!a.kind;
    const status=saving?`<p class="ops-copy" role="status">Karar kaydediliyor…</p>`:a.msg?`<p class="ops-error" role="alert">${esc(a.msg)}</p>`:"";
    const noteId="ops-decision-note";
    const choices=[["onay","Onayla"],["revize","Düzeltme iste"],["ertele","Ertele"],["ret","Reddet"]];
    const buttons=choices.map(([k,label])=>`<button class="ops-action${(a.kind===QK[k]||(!editing&&k==="onay"))?" primary":""}" type="button" data-qd="${k}" data-q="${esc(id)}" aria-pressed="${a.kind===QK[k]}" ${saving?"disabled":""}>${label}</button>`).join("");
    const options=`<div class="ops-decision-choices" role="group" aria-label="Karar seçenekleri">${buttons}</div>`;
    const form=editing?`<div class="ops-decision-form"><label for="${noteId}">${a.kind==="Revize"?"Düzeltme notu (zorunlu)":"Not (isteğe bağlı)"}</label><textarea id="${noteId}" class="search" rows="3" maxlength="600" data-qnote="${esc(id)}" data-keep="1" ${a.kind==="Revize"?"required":""} ${a.msg?"aria-invalid='true'":""} ${saving?"disabled":""}>${esc(a.note)}</textarea>
      <div class="ops-decision-actions"><button type="button" class="ops-action" data-qd="cancel" data-q="${esc(id)}" ${saving?"disabled":""}>Vazgeç</button><button type="button" class="ops-action primary" data-qd="save" data-q="${esc(id)}" ${saving?"disabled":""}>Kararı kaydet</button></div></div>`:"";
    const meta=`<dl class="ops-decision-meta"><dt>Durum</dt><dd>Karar bekliyor</dd><dt>Geldiği zaman</dt><dd>${esc(x.age==null?"Tarih yok":x.age===0?"Bugün":x.age+" gün önce")}</dd></dl>`;
    const sheet=$("sheet");sheet.dataset.decision="true";sheet.dataset.busy=String(saving);
    openSheet("Onay masası / Karar", x.r.Kalem||"Adsız kalem", `<div class="ops-decision"><p class="ops-copy">Kararın kaydedilir. Bu işlem içeriği yayına almaz.</p>${meta}${options}${form}${status}</div>`,null);
    $("sheet-close").disabled=saving;
    if(focus==="note") document.getElementById(noteId)?.focus();
    if(focus==="choices") $("sheet-body").querySelector("[data-qd=onay]")?.focus();
    if(focus==="status"){const t=$("sheet-body").querySelector("[role=status]");if(t){t.tabIndex=-1;t.focus()}}
  }
  let lastQ = "";
  function renderQueue(){
    if(!state.queue) return;
    const all = queueItems();
    const wait = all.filter(x=>x.k==="Bekliyor").sort((a,b)=>(b.age??-1)-(a.age??-1));
    const done = all.filter(x=>x.k!=="Bekliyor");
    const ages = wait.map(x=>x.age).filter(v=>v!=null);
    const avg = ages.length ? (ages.reduce((s,v)=>s+v,0)/ages.length) : 0, max = ages.length ? Math.max(...ages) : 0;
    $("tab-n").textContent = wait.length;
    $("q-stat").innerHTML = wait.length
      ? `<span><b>${wait.length}</b><span class="label">bekliyor</span></span><span class="${ageCls(Math.round(avg))}"><b>${avg.toFixed(1).replace(".",",")}</b><span class="label">gün ortalama</span></span><span class="${ageCls(max)}"><b>${max}</b><span class="label">gün en eski</span></span>${lastQ?`<span class="label" style="text-transform:none;letter-spacing:.02em" aria-live="polite">${esc(lastQ)}</span>`:""}`
      : `<span class="label" style="text-transform:none;letter-spacing:.02em">Masa temiz. ${esc(lastQ)}</span>`;
    // Not yazarken yeniden çizim imleci kaybettirmesin
    const ae = document.activeElement; const typing = ae && ae.dataset && ae.dataset.qnote;
    if(!typing) $("qlist").innerHTML = wait.length ? wait.map(qCard).join("") : `<div class="empty">Onayını bekleyen kalem yok. Ana Sistem her akşam Z raporundan ve kendi önerilerinden yenilerini ekler.</div>`;
    $("qdone").innerHTML = done.length ? done.map(x=>`<div><span class="k" style="color:var(--${x.k==="Onay"?"ok":x.k==="Revize"?"attn":x.k==="Ret"?"crit":"fg-2"})">${esc(x.k)}</span><span>${esc(x.r.Kalem||"")}</span>${x.r["date:Karar Tarihi:start"]?`<span class="code">${esc(fmtDay(dayOf(x.r["date:Karar Tarihi:start"])))}</span>`:""}</div>`).join("") : `<div class="empty" style="padding-inline:0">Uygulanmayı bekleyen karar yok.</div>`;
  }
  $("qlist").addEventListener("click", e=>{
    const button=e.target.closest("[data-qd=open]");
    if(button)openDecision(button.dataset.q);
  });
  $("sheet-body").addEventListener("input",e=>{
    const id=e.target.dataset.qnote;if(id&&qact[id]){
      const a=qact[id];a.note=e.target.value;
      if(e.target.value.trim()&&a.msg==="Neyin değişmesini istediğini bir cümleyle yaz."){
        a.msg="";e.target.removeAttribute("aria-invalid");$("sheet-body").querySelector(".ops-error")?.remove();
      }
    }
  });
  $("sheet-body").addEventListener("click", e=>{
    const b=e.target.closest("[data-qd]");if(!b)return;
    const id=b.dataset.q,k=b.dataset.qd,a=qact[id];if(!a||a.phase==="saving")return;
    if(QK[k]){a.kind=QK[k];a.phase="confirm";a.msg="";openDecision(id,"note");}
    else if(k==="cancel"){a.kind="";a.phase="idle";a.msg="";openDecision(id,"choices");}
    else if(k==="save")saveQ(id);
  });
  async function saveQ(id){
    const a=qact[id],x=queueItems().find(q=>q.id===id);if(!a||!x||!mcpRef||!a.kind||a.phase==="saving")return;
    const note=String(a.note||"").trim();
    if(a.kind==="Revize"&&!note){a.msg="Neyin değişmesini istediğini bir cümleyle yaz.";openDecision(id,"note");return;}
    const props={"Karar":a.kind,"date:Karar Tarihi:start":TODAY,"date:Karar Tarihi:is_datetime":0};
    if(note)props.Not=(x.r.Not?String(x.r.Not)+" · ":"")+`${fmtDay(TODAY)} İnceleyen: ${note}`;
    a.phase="saving";a.msg="";openDecision(id,"status");
    try{
      await mcpRef.callTool(SERVER, WRITE, {page_id:id,command:"update_properties",properties:props});
      const pr=await verifyTask(id);
      if(!pr||pr.Karar!==a.kind)throw Error("Karar geri okumada doğrulanamadı. Yeniden göndermeden önce kontrol et.");
    }catch(e){a.phase="err";a.msg=e instanceof Error ? e.message : writeErr(e);openDecision(id,"note");return;}
    x.r.Karar=a.kind;x.r["date:Karar Tarihi:start"]=TODAY;if(props.Not)x.r.Not=props.Not;delete qact[id];
    lastQ=`${a.kind} kaydedildi: ${x.r.Kalem}.`;
    $("sheet").dataset.busy="false";renderQueue();renderApprovals();closeSheet();
    try{await mcpRef.invalidate(SERVER,TOOL)}catch{}
  }
  function openApprovals(){
    const S=state.sync; if(!S) return;
    const open = S.approvals.filter(a=>a.open), done = S.approvals.length-open.length;
    const body = `<p style="margin:0;color:var(--fg-2)">Sync State · Pending Approvals. Uygulanan ve iptal edilen ${done} satır gizlendi. Karar vermek için Ana Sistem'e ya da bu sohbete yaz; panel karar kaydetmez.</p>
      ${open.length ? `<div class="lines">${open.map(a=>`<div>${esc(a.line)}</div>`).join("")}</div>` : `<div class="empty">Bekleyen karar yok.</div>`}`;
    openSheet("Karar", `Onayını bekleyen ${open.length} karar`, body, null);
  }

  // ——— Notion sağlığı
  function healthOf(D){
    if(!D.tasks) return null;
    const gone = new Set((state.team||[]).filter(p=>p.Durum==="Ayrıldı").map(p=>idOf(p.url)));
    // Termin yalnızca devam eden, onaydaki ve P0–P1 işlerde aranır; bilinçli olarak tarihsiz bırakılan işler eksik sayılmaz
    const needDate = t => ["Devam","Onayda"].includes(t.r.Durum) || ["P0","P1"].includes(t.r["Öncelik"]);
    const miss = D.tasks.map(t=>({t, m:[!t.owners.length&&"Sorumlu", needDate(t)&&!t.c.day&&"Termin", !t.projs.length&&"Proje", !t.r["Öncelik"]&&"Öncelik"].filter(Boolean), gone:t.owners.filter(o=>gone.has(o))}));
    const full = miss.filter(x=>!x.m.length).length;
    return { pct: D.tasks.length ? Math.round(full/D.tasks.length*100) : 100, total:D.tasks.length, full, missing:miss.filter(x=>x.m.length), departed: state.team ? miss.filter(x=>x.gone.length) : null };
  }
  function renderHealth(D){
    const h = healthOf(D); if(!h || !$("healthbox")) return;
    $("healthbox").innerHTML = `<button class="health" type="button" data-open="health">
      <span class="n">%${h.pct}</span>
      <span class="facts"><span class="meter"><i style="width:${h.pct}%"></i></span>
        <span>${h.full} / ${h.total} açık görevde Sorumlu, Proje ve Öncelik dolu; Termin yalnızca devam eden, onaydaki ve P0–P1 işlerde aranır.</span>
        <span>${h.missing.length} kayıtta alan eksik${h.departed?` · ${h.departed.length} kayıt ayrılan kişide`:""}.</span></span></button>`;
  }
  function openHealth(){
    const render = ()=>{
      const D=derive(); const h=healthOf(D); if(!h) return;
      const nm = id => nameOf(id,D);
      const body = `<dl class="kv"><dt>Doluluk</dt><dd class="mono">%${h.pct} · ${h.full}/${h.total}</dd><dt>Eksik alan</dt><dd class="mono">${h.missing.length} kayıt</dd><dt>Ayrılan kişide</dt><dd class="mono">${h.departed?h.departed.length:"—"} kayıt</dd></dl>
        ${h.departed && h.departed.length ? `<div><div class="label">Ayrılan kişiye atanmış</div><div class="tl">${h.departed.map(x=>`<button class="ti" type="button" data-task="${esc(idOf(x.t.r.url))}"><span class="dot crit"></span><span class="tt">${withCode(x.t.r["Görev"], x.t.r["Task ID"])}</span><span class="tm"><span>${esc(x.gone.map(nm).join(", "))}</span></span></button>`).join("")}</div></div>` : ""}
        <div><div class="label">Eksik alanı olan kayıtlar</div>${h.missing.length ? `<div class="tl">${h.missing.map(x=>`<button class="ti" type="button" data-task="${esc(idOf(x.t.r.url))}"><span class="dot attn"></span><span class="tt">${withCode(x.t.r["Görev"], x.t.r["Task ID"])}</span><span class="tm"><span>Eksik: ${esc(x.m.join(", "))}</span></span></button>`).join("")}</div>` : `<div class="empty">Eksik alan yok.</div>`}</div>`;
      openSheet("Sağlık", "Notion kayıt doluluğu", body, render);
    };
    render();
  }

  // ——— Bugünün hamleleri: taahhüt → geciken P0/P1 → onayını bekleyen → sözleşmesiz üretim
  function moveList(D){
    const out=[];
    if(state.sync) state.sync.commits.filter(c=>c.open && c.due && c.due.day<=addDays(TODAY,1)).forEach(c=>{
      const late=c.due.day<TODAY;
      out.push({ s: late?0:1, sub: c.due.day+" "+(c.due.time||"99:99"), html:`<button class="mv" type="button" data-sec="commit"><span class="dot ${late?"crit":"attn"}"></span><span class="tt">${esc(c.what)} <span class="code">(${esc(c.id)})</span></span><span class="go">Deftere bak</span><span class="why">Taahhüt · ${late?"vadesi geçti":"vade"} ${fmtDay(c.due.day)}${c.due.time?" "+esc(c.due.time):""}${c.who?" · "+esc(c.who):""}</span></button>` });
    });
    (custList(D)||[]).filter(x=>x.m.open && x.m.due && x.m.due<=addDays(TODAY,1)).forEach(x=>{
      const late=x.m.due<TODAY;
      out.push({ s: late?0:1, sub:x.m.due, html:`<button class="mv" type="button" data-proj="${esc(idOf(x.p.url))}"><span class="dot ${late?"crit":"attn"}"></span><span class="tt">${withCode(String(x.p.Proje).split(/\s·\s/)[0], x.p.Prefix)}<span class="vis-owner-only"> · ${esc(x.m.amt)}</span></span><span class="go">Projeyi aç</span><span class="why">Tahsilat · ${late?"vadesi geçti":"vade"} ${fmtDay(x.m.due)} · ödeme ${esc(String(x.p["Ödeme"]||"—").toLocaleLowerCase("tr-TR"))}</span></button>` });
    });
    (D.tasks||[]).filter(t=>t.c.late && ["P0","P1"].includes(t.r["Öncelik"]) && !t.c.review).forEach(t=>{
      out.push({ s:2, sub:String(9999-t.c.over).padStart(4,"0"), html:`<button class="mv" type="button" data-task="${esc(idOf(t.r.url))}"><span class="dot crit"></span><span class="tt">${withCode(t.r["Görev"], t.r["Task ID"])}</span><span class="go">Aç</span><span class="why">${esc(t.r["Öncelik"])} · ${t.c.over} gün gecikti${t.c.block?" · bloke":""} · ${esc(ownersText(t,D))}</span></button>` });
    });
    (D.tasks||[]).filter(t=>t.c.review).forEach(t=>{
      out.push({ s:3, sub:t.c.day||"9", html:`<button class="mv" type="button" data-task="${esc(idOf(t.r.url))}"><span class="dot attn"></span><span class="tt">${withCode(t.r["Görev"], t.r["Task ID"])}</span><span class="go">İncele</span><span class="why">Onayını bekliyor · ${esc(ownersText(t,D))}${t.c.late?` · ${t.c.over} gün gecikti`:""}</span></button>` });
    });
    (D.projects||[]).filter(p=>D.gapOf(p) && p["Aşama"]==="Aktif").forEach(p=>{
      out.push({ s:4, sub:String(999-(D.byProj[idOf(p.url)]||[]).length).padStart(3,"0"), html:`<button class="mv" type="button" data-proj="${esc(idOf(p.url))}"><span class="dot attn"></span><span class="tt">${withCode(p.Proje, p.Prefix)}</span><span class="go">Projeyi aç</span><span class="why">Üretim sürüyor, sözleşme ${esc(p["Sözleşme"]==="Gönderildi"?"gönderildi, imza yok":"yok")}</span></button>` });
    });
    return out.sort((a,b)=>a.s-b.s || String(a.sub).localeCompare(String(b.sub)));
  }
  function renderMoves(D){
    const box=$("moves"); if(!box) return;
    if(!D.tasks){ return; }
    const all = moveList(D), top = all.slice(0,3);
    box.innerHTML = top.length ? top.map(x=>x.html).join("") + (all.length>3?`<button class="mv-more" type="button" data-open="moves">+${all.length-3} hamle daha</button>`:"")
      : `<div class="empty">Bugün acil hamle yok: vadesi gelen taahhüt, geciken P0–P1 işi ve onayını bekleyen iş bulunmuyor.</div>`;
  }
  function openMoves(){
    const render=()=>{ const D=derive(); const all=moveList(D);
      openSheet("Bugün", `Tüm hamleler · ${all.length}`, all.length?`<div class="moves">${all.map(x=>x.html).join("")}</div>`:`<div class="empty">Acil hamle yok.</div>`, render); };
    render();
  }
  // ——— Detay kutuları
  function renderTiles(D){
    const box=$("tiles"); if(!box) return;
    const t=[];
    // Para
    if(D.projects){ const g=cashGroups(D); const total=g.reduce((n,x)=>n+x.list.length,0); const first=g.find(x=>x.list.length);
      t.push({k:"cash", l:"Para", n:`${total}`, c:"", sub: total?`proje nakit sırasında · ilk basamak: ${first.t.toLocaleLowerCase("tr-TR")} (${first.list.length})`:"Nakit sırasında proje yok"}); }
    else t.push({k:"cash", l:"Para", n:"–", c:"", sub: src.projects.code?esc(errText({code:src.projects.code})):"Projeler okunuyor…"});
    // Taahhüt
    if(state.sync){ const S=state.sync; const open=S.commits.filter(c=>c.open); const late=open.filter(c=>commitClass(c)==="late").length, soon=open.filter(c=>commitClass(c)==="soon").length;
      t.push({k:"commit", l:"Taahhüt defteri", n:`${open.length}`, c: late?"crit":soon?"attn":"", sub: S.warn?"Biçim okunamadı, ayrıntıya bak":!S.found.commits?"Bölüm bulunamadı":`açık${late?` · ${late} vadesi geçti`:""}${soon?` · ${soon} bugün/yarın`:""}`}); }
    else t.push({k:"commit", l:"Taahhüt defteri", n:"–", c:"", sub: src.sync.code?"Sync State okunamadı":"Sync State okunuyor…"});
    // Kişiler
    if(D.tasks && state.team){ const act=(state.team||[]).filter(p=>p.Durum==="Aktif" && p["Tür"]!=="Müşteri Tarafı");
      const load=act.filter(p=>!/^(İnceleyen|Claude)/.test(String(p.Ad))).map(p=>({n:p.Ad, c:D.tasks.filter(x=>x.owners.includes(idOf(p.url))).length})).sort((a,b)=>b.c-a.c)[0];
      const capN = load && Object.keys(CAPACITY).find(k=>String(load.n).startsWith(k)); const over = capN && load.c>CAPACITY[capN];
      t.push({k:"people", l:"Kişiler", n:`${act.length}`, c: over?"attn":"", sub: load?`en yüklü ekip: ${esc(load.n)} · ${load.c}${capN?` / ${CAPACITY[capN]}`:""} iş`:"Aktif kişi yok"}); }
    else t.push({k:"people", l:"Kişiler", n:"–", c:"", sub:"Görevler ve ekip okunuyor…"});
    // Z
    if(state.z){ const last=state.z.slice().sort((a,b)=>String(b["date:Tarih:start"]||"").localeCompare(String(a["date:Tarih:start"]||"")))[0];
      const miss=state.z.filter(r=>r["Şablon Uyumu"]==="Eksik").length;
      t.push({k:"z", l:"Z raporları", n: last?fmtDay(dayOf(last["date:Tarih:start"])):"—", c: miss?"attn":"", sub: last?`son kayıt${miss?` · ${miss} şablon eksiği`:""}`:"Henüz kayıt yok"}); }
    else t.push({k:"z", l:"Z raporları", n:"–", c:"", sub:"Kayıtlar okunuyor…"});
    // Buzdolabı
    t.push({k:"ice", l:"🧊 Buzdolabı", n: D.ice?`${D.ice.length}`:"–", c:"", sub: D.ice?"bilinçli beklemede · sayımlara girmez":"Görevler okunuyor…"});
    // Sağlık
    const h=healthOf(D);
    t.push({k:"health", l:"Notion sağlığı", n: h?`%${h.pct}`:"–", c: h&&h.pct<70?"attn":"", sub: h?`${h.missing.length} kayıtta alan eksik${h.departed&&h.departed.length?` · ${h.departed.length} ayrılan kişide`:""}`:"Görevler okunuyor…"});
    box.innerHTML = t.map(x=>`<button class="tile" type="button" data-sec="${x.k}"><span class="label">${esc(x.l)}</span><span class="n ${x.c}">${esc(x.n)}</span><span class="sub">${x.sub}</span></button>`).join("");
  }
  function openSection(k){
    if(k==="health") return openHealth();
    if(k==="ice") return openIce();
    const SEC = {
      cash:{e:"Detay", t:"Para · en hızlı nakde dönenden", priv:"owner", b:`<div class="cash" id="cash"></div><p style="margin:0;color:var(--fg-2);font-size:13px">Tutarlar 🤝 Taahhütler tablosundan okunur (projeye bağlı, Treera'ya gelen açık taahhütler). Projeler'deki "Tutar (TL)" yalnızca eski kayıtlar için yedek; o da yoksa Sync State Nakit Listesi'ne bakılır.</p>`},
      commit:{e:"Detay", t:"Taahhüt defteri", priv:"owner", b:`<div class="label" id="m-commit"></div><div class="list" id="commit"></div>`},
      people:{e:"Detay", t:"Kişiler", priv:"owner", b:`<div class="people" id="people"></div><div class="keys label"><span><i style="background:var(--crit);opacity:.55"></i>Bloke</span><span><i style="background:var(--attn)"></i>Onayda</span><span><i style="background:var(--crit)"></i>Geciken</span><span><i style="background:var(--fg-2);opacity:.35"></i>Diğer açık</span></div>`},
      z:{e:"Detay", t:"Z raporları · son 5", b:`<div class="list" id="zlog"></div>`}
    }[k]; if(!SEC) return;
    // Ekip modunda hassas bölümleri engelle
    if(SEC.priv === 'owner' && document.documentElement.dataset.vis === 'ekip') return;
    const render=()=>{ openSheet(SEC.e, SEC.t, SEC.b, render); const D=derive();
      if(k==="cash") renderCash(D); if(k==="commit"){ if(state.sync) renderCommit(); else $("commit").innerHTML=`<div class="empty">Sync State okunuyor…</div>`; }
      if(k==="people"){ if(D.tasks) renderPeople(D); else $("people").innerHTML=`<div class="empty">Görevler okunuyor…</div>`; }
      if(k==="z"){ if(state.z) renderZ(); else $("zlog").innerHTML=`<div class="empty">Kayıtlar okunuyor…</div>`; } };
    render();
  }

  function renderAll(){
    const D = derive();
    renderQueue(); renderSentence(D); renderOrbit(D); renderLedger(D); renderCash(D); renderCommit(); renderApprovals(); renderPeople(D); renderWeek(); renderZ(); renderHealth(D);
    renderMoves(D); renderTiles(D); renderCust(D); renderToday(D);
    const ae=document.activeElement;
    if(!$("sheet").hidden && sheetRefresh && !(ae && ae.dataset && ae.dataset.keep)) sheetRefresh();
  }

  // ——— Detay paneli
  let lastFocus=null, sheetRefresh=null;
  function openSheet(eyebrow, title, body, refresh){
    if($("sheet").hidden){lastFocus=document.activeElement;$("outerPanel").inert=true;}
    $("sheet-eyebrow").textContent=eyebrow; $("sheet-title").textContent=title; $("sheet-body").innerHTML=body;
    sheetRefresh = refresh || null;
    const s=$("sheet"); const wasHidden = s.hidden; s.hidden=false; $("scrim").hidden=false;
    if(wasHidden){ s.classList.remove("in"); void s.offsetWidth; s.classList.add("in"); $("sheet-close").focus(); }
  }
  function closeSheet(){
    const sheet=$("sheet");if(sheet.dataset.busy==="true")return;
    const decision=sheet.dataset.decision==="true";
    sheet.hidden=true;$("scrim").hidden=true;sheetRefresh=null;$("outerPanel").inert=false;
    $("sheet-close").disabled=false;delete sheet.dataset.decision;delete sheet.dataset.busy;
    if(lastFocus&&lastFocus.isConnected&&lastFocus.getClientRects().length)lastFocus.focus();
    else if(decision)$("onay-heading")?.focus();
    else $("tabs").querySelector('[aria-pressed="true"]')?.focus();
  }
  $("sheet-close").addEventListener("click", closeSheet);
  $("scrim").addEventListener("click", closeSheet);
  $("sheet").addEventListener("keydown", e=>{
    if(e.key!=="Tab") return;
    const f=[...$("sheet").querySelectorAll('a[href],button,input,[tabindex="0"]')].filter(el=>!el.hidden && el.offsetParent!==null);
    if(!f.length){e.preventDefault();return;}
    const first=f[0], last=f[f.length-1];
    if(!f.includes(document.activeElement)){e.preventDefault();(e.shiftKey?last:first).focus();return;}
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  });
  const openLink = u => safeUrl(u) ? `<a class="open" href="${esc(u)}" target="_blank" rel="noopener">Notion'da aç ↗</a>` : "";
  function taskItem(t, D, withOwner){
    const u=safeUrl(t.r.url);
    const meta = [tWord(t), t.c.day?`termin ${fmtDay(t.c.day)}`:"termin yok", t.r["Öncelik"]||"", withOwner?ownersText(t,D):""].filter(Boolean);
    return `<button class="ti" type="button" data-task="${esc(idOf(t.r.url))}"><span class="dot ${tStatus(t.c)}"></span>
      <span class="tt">${withCode(t.r["Görev"], t.r["Task ID"])}</span>
      <span class="tm">${meta.map(esc).join("<span>·</span>")}</span>
      ${t.c.block && t.r.Bloker ? `<span class="tb">${esc(String(t.r.Bloker).slice(0,160))}</span>`:""}</button>`;
  }

  // ——— Faz 3 · Güvenli aksiyonlar: yalnızca Tamamlandı yap ve Termini değiştir; her yazmadan önce sayfa içi onay
  const WRITE = "notion-update-page";
  const act = {};  // görev id → { phase, date, msg, snap }
  function writeErr(e){
    switch(e && e.code){
      case "server_unavailable": case "upstream_error": case "cancelled": return "Notion yanıt vermedi. Kaydın yazılıp yazılmadığından emin değiliz; tekrar denemeden önce Notion'da kontrol et.";
      case "not_in_manifest": case "consent_required": case "not_granted": return "Bu panelin Notion'a yazmasına izin verilmedi. Sayfanın İzinler menüsünden yazma iznini aç.";
      case "approval_required": case "blocked_by_policy": return "Kuruluş politikası bu yazmayı engelliyor.";
      case "needs_reauth": return "Notion bağlantısının süresi dolmuş. claude.ai → Ayarlar → Bağlayıcılar'dan yeniden bağla.";
      case "tool_error": return "Notion değişikliği reddetti. Kayıt değişmedi; ayrıntı için Notion'da aç.";
      default: return `Yazma tamamlanamadı (${(e&&e.code)||"hata"}). Notion'da kontrol et.`;
    }
  }
  async function verifyTask(id){
    const res = await mcpRef.callTool(SERVER, FETCH, { id }, { cache:{ refresh:true, staleTime:0 } });
    const t = syncText(res) || "";
    const m = t.match(/<properties>\s*([\s\S]*?)\s*<\/properties>/); if(!m) return null;
    try{ return JSON.parse(m[1]); }catch{ return null; }
  }
  // ——— Görev kartı aksiyonları (her biri sayfa içi onayla): Tamamlandı · Termin · 🧊 Buzdolabı · 📅 Takvim bloğu · ✉️ Mesaj taslağı
  const ICE_RE = /^\s*🧊|^\s*buzdolab/i;
  const addMin = (date, time, min) => { const [h,m]=time.split(":").map(Number); let t=h*60+m+min; if(t>23*60+59) t=23*60+59; return `${date}T${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}:00`; };
  async function runWrite(id, kind, T){
    const a = act[id]; if(!a || !mcpRef) return;
    a.phase="saving"; a.msg=""; sheetRefresh && sheetRefresh();
    const name = `${T.r["Görev"]||"Görev"}${T.r["Task ID"]?` (${T.r["Task ID"]})`:""}`;
    if(kind==="cal"){
      try{
        const r = await mcpRef.callTool(CAL, "create_event", { summary:`${String(T.r["Görev"]||"Odak").slice(0,90)}${T.r["Task ID"]?` (${T.r["Task ID"]})`:""}`,
          startTime:`${a.cdate}T${a.ctime}:00`, endTime:addMin(a.cdate, a.ctime, +a.cdur), description:`Treera paneli · odak bloğu\nNotion: ${T.r.url}`, overrideReminders:[{method:"popup", minutes:10}] });
        const pl = payloadOf(r); a.calLink = safeUrl(pl && pl.htmlLink) || "";
        a.phase="ok"; a.msg=`Takvime eklendi: ${fmtDay(a.cdate)} ${a.ctime} · ${a.cdur} dk.`; logAct(`Takvim bloğu ${name} ${fmtDay(a.cdate)} ${a.ctime}`);
        try{ await mcpRef.callTool(SERVER, WRITE, { page_id:id, command:"update_properties", properties:{ "Takvimde":"__YES__" } }); }catch{}
      }catch(e){ a.phase="err"; a.msg = (e && ["server_not_connected","needs_reauth","not_in_manifest","consent_required","not_granted"].includes(e.code)) ? calErr(e) : `Takvime eklenemedi (${(e&&e.code)||"hata"}).`; }
      sheetRefresh && sheetRefresh(); return;
    }
    const oldB = String(T.r.Bloker||"").trim();
    const props = kind==="done" ? { "Durum":"Tamamlandı" }
      : kind==="date" ? { "date:Termin:start":a.date, "date:Termin:is_datetime":0 }
      : kind==="ice" ? { "Durum":"Bloke", "Öncelik":"P3", "Bloker":`🧊 Buzdolabı ${fmtDay(TODAY)} (İnceleyen, panel): bilinçli beklemede${oldB?` · önceki not: ${oldB.slice(0,300)}`:""}` }
      : { "Durum":"Yapılacak", "Bloker":oldB.replace(/^\s*🧊[^·]*·?\s*(önceki not:\s*)?/,"").trim() || "" };
    try{ await mcpRef.callTool(SERVER, WRITE, { page_id:id, command:"update_properties", properties:props }); }
    catch(e){ a.phase="err"; a.msg=writeErr(e); sheetRefresh && sheetRefresh(); return; }
    let ok=false;
    try{ const pr = await verifyTask(id); ok = !!pr && (kind==="done" ? pr["Durum"]==="Tamamlandı" : kind==="date" ? String(pr["date:Termin:start"]||"").slice(0,10)===a.date : kind==="ice" ? ICE_RE.test(String(pr["Bloker"]||"")) : pr["Durum"]==="Yapılacak"); }catch{}
    const WORD = { done:"Tamamlandı olarak kaydedildi", date:`Termin ${fmtDay(a.date)} olarak kaydedildi`, ice:"Buzdolabına alındı (Bloke · P3)", unice:"Buzdolabından çıkarıldı (Yapılacak)" };
    a.phase = ok ? "ok" : "unverified"; a.lastKind = kind;
    a.msg = ok ? `${WORD[kind]} ve Notion'dan tekrar okunarak doğrulandı.` : "Değişiklik gönderildi ama geri okumada doğrulanamadı. Notion'da kontrol et.";
    if(ok) logAct(`${name} · ${WORD[kind]}`);
    try{ await mcpRef.invalidate(SERVER, TOOL); }catch{}
    sheetRefresh && sheetRefresh();
  }
  async function draftMsg(id, T, D){
    const a = act[id]; if(!sampleRef || !a) return;
    a.mctl = new AbortController(); a.mphase="thinking"; a.mtext=""; a.merr=""; sheetRefresh && sheetRefresh();
    const proj = T.projs.map(pid=>(D.projects||[]).find(x=>idOf(x.url)===pid)).filter(Boolean)[0];
    const ctx = { gorev:T.r["Görev"], kod:T.r["Task ID"]||"", durum:T.r.Durum, termin:T.c.day||"", bloker:redact(String(T.r.Bloker||"")).slice(0,400), aciklama:redact(String(T.r["Stratejik Açıklama"]||"")).replace(/<br\s*\/?>/g," ").slice(0,700),
      proje: proj ? String(proj.Proje) : "", kontak: proj ? (contactName(proj.Kontak)||"") : "", sorumlu: ownersText(T,D), musteride_bekliyor: isYes(T.r["Müşteride Bekliyor"]) };
    const prompt = `İnceleyen (Treera kurucusu) adına, bu işi ilerletmek için gönderilecek KISA bir WhatsApp mesajı yaz. Alıcı: iş müşteride bekliyorsa ya da bloker müşteriyi gösteriyorsa müşteri kontağı; işi ekip yapıyorsa sorumlu kişi. Ton: samimi, net, saygılı; 3–6 satır; tek net istek ve tarih. Uydurma bilgi, telefon, mail, adres yazma. Yalnızca mesaj metnini yaz, ilk satırda "Kime: <ad>" olsun.
İŞ: ${JSON.stringify(ctx)}`;
    try{ await sampleRef(prompt, { signal:a.mctl.signal, cache:false, onText:({text})=>{ a.mtext=text; const ta=$("sheet-body").querySelector("[data-tmsg]"); if(ta) ta.value=text; } }); }
    catch(e){ a.merr = sampleErr(e); if(e && e.text) a.mtext=String(e.text); }
    a.mphase="idle"; sheetRefresh && sheetRefresh();
  }
  function openTask(id){
    const render = ()=>{
      const D=derive(); const t=(D.tasks||[]).concat(D.ice||[]).find(x=>idOf(x.r.url)===id);
      const a = act[id] ||= { phase:"idle", date:"", msg:"", snap:null, cdate:TODAY, ctime:"10:00", cdur:"60", mphase:"idle", mtext:"", merr:"" };
      if(t) a.snap = t; const T = t || a.snap; if(!T){ closeSheet(); return; }
      const plainName = `${T.r["Görev"]||"Adsız görev"}${T.r["Task ID"]?` (${T.r["Task ID"]})`:""}`;
      const proj = T.projs.map(pid=>{ const p=(D.projects||[]).find(x=>idOf(x.url)===pid); return p ? String(p.Proje).split(/\s·\s/)[0] : null; }).filter(Boolean).join(", ");
      const iced = ICE_RE.test(String(T.r.Bloker||""));
      const busy = a.phase==="saving";
      const cf = (txt, yes) => `<div class="confirm" role="alertdialog" aria-live="polite"><p>${txt} Onaylıyor musun?</p><div class="acts"><button class="tbtn primary" type="button" data-act="${yes}">Onayla</button><button class="tbtn" type="button" data-act="cancel">Vazgeç</button></div></div>`;
      let panel = "";
      if(a.phase==="confirmDone") panel = cf(`${esc(plainName)} → <strong>Tamamlandı</strong>.`, "yes-done");
      else if(a.phase==="confirmDate") panel = cf(`${esc(plainName)} · termin ${esc(T.c.day?fmtDay(T.c.day):"yok")} → <strong>${esc(fmtDay(a.date))}</strong>.`, "yes-date");
      else if(a.phase==="confirmIce") panel = cf(`${esc(plainName)} → <strong>🧊 Buzdolabı</strong> (Bloke · P3). Geciken, bloke ve yük sayımlarından çıkar; Ana Sistem yalnızca Pazartesi tek satır gösterir.`, "yes-ice");
      else if(a.phase==="confirmUnice") panel = cf(`${esc(plainName)} buzdolabından çıksın → <strong>Yapılacak</strong>.`, "yes-unice");
      else if(a.phase==="pickDate") panel = `<div class="confirm"><label class="label" for="newdate">Yeni termin</label><input class="search" id="newdate" type="date" value="${esc(a.date||T.c.day||TODAY)}"><div class="acts"><button class="tbtn primary" type="button" data-act="ask-date">Devam</button><button class="tbtn" type="button" data-act="cancel">Vazgeç</button></div></div>`;
      else if(a.phase==="pickCal") panel = `<div class="confirm"><div class="label">Takvime odak bloğu</div><div class="ntrow">
          <label class="label">Gün<input class="search" id="cdate" type="date" value="${esc(a.cdate)}"></label>
          <label class="label">Saat<input class="search" id="ctime" type="time" step="900" value="${esc(a.ctime)}"></label>
          <label class="label">Süre<select class="search" id="cdur">${["30","60","90","120"].map(m=>`<option value="${m}" ${m===a.cdur?"selected":""}>${m} dk</option>`).join("")}</select></label></div>
          <div class="acts"><button class="tbtn primary" type="button" data-act="ask-cal">Devam</button><button class="tbtn" type="button" data-act="cancel">Vazgeç</button></div></div>`;
      else if(a.phase==="confirmCal") panel = cf(`Google Takvim'e <strong>${esc(fmtDay(a.cdate))} ${esc(a.ctime)} · ${esc(a.cdur)} dk</strong> blok: “${esc(plainName)}”.`, "yes-cal");
      else if(a.phase==="saving") panel = `<div class="confirm"><p>Yazılıyor…</p></div>`;
      else if(a.msg) panel = `<div class="confirm ${a.phase==="ok"?"good":"bad"}" aria-live="polite"><p>${esc(a.msg)}</p>${a.calLink?`<div class="acts"><a class="open" href="${esc(a.calLink)}" target="_blank" rel="noopener">Takvimde aç ↗</a></div>`:""}${a.phase!=="ok"?`<div class="acts">${openLink(T.r.url)}</div>`:""}</div>`;
      const closed = a.phase==="ok" && a.lastKind==="done";
      const dis = busy||closed||a.phase.startsWith("confirm")||a.phase.startsWith("pick") ? "disabled" : "";
      const msgBox = !sampleRef ? "" : `<div><div class="label">Mesaj taslağı · gönderilmez, kopyalayıp sen gönderirsin</div>
        ${a.mtext||a.mphase==="thinking"?`<textarea class="search msgbox" data-keep="1" data-tmsg="1" readonly style="min-height:120px;margin-top:8px">${esc(a.mtext||"Düşünüyor…")}</textarea>`:""}
        ${a.merr?`<div class="confirm bad"><p>${esc(a.merr)}</p></div>`:""}
        <div class="acts" style="margin-top:8px"><button class="tbtn" type="button" data-act="msg" ${a.mphase==="thinking"?"disabled":""}>${a.mphase==="thinking"?"Yazıyor…":a.mtext?"Yeniden yaz":"✉️ Mesaj taslağı yaz"}</button>${a.mtext&&a.mphase!=="thinking"?`<button class="tbtn" type="button" data-act="copy">Kopyala</button><span class="label" id="tcopy-ok" style="text-transform:none"></span>`:""}</div></div>`;
      const body = `<dl class="kv">
        <dt>Durum</dt><dd><span class="dot ${closed?"ok":iced?"idle":tStatus(T.c)}"></span>${esc(closed ? "Tamamlandı" : iced ? "🧊 Buzdolabı" : (T.c.late?"Gecikti · ":"")+(T.r.Durum||"—"))}</dd>
        <dt>Termin</dt><dd class="mono">${esc(T.c.day?fmtDay(T.c.day):"yok")}</dd>
        <dt>Öncelik</dt><dd>${esc(T.r["Öncelik"]||"—")}</dd>
        <dt>Sorumlu</dt><dd>${esc(ownersText(T,D))}</dd>
        <dt>Proje</dt><dd>${esc(proj||"—")}</dd>
        ${T.r.Bloker?`<dt>Bloker</dt><dd>${esc(String(T.r.Bloker).slice(0,300))}</dd>`:""}</dl>
        ${panel}
        <div class="acts">
          <button class="tbtn" type="button" data-act="done" ${dis}>✓ Tamamlandı</button>
          <button class="tbtn" type="button" data-act="date" ${dis}>Termin</button>
          <button class="tbtn" type="button" data-act="cal" ${dis}>📅 Takvime blok</button>
          <button class="tbtn" type="button" data-act="${iced?"unice":"ice"}" ${dis}>${iced?"Buzdolabından çıkar":"🧊 Buzdolabına al"}</button>
          ${openLink(T.r.url)}
        </div>
        ${msgBox}
        <p class="label" style="margin:0;text-transform:none;letter-spacing:.02em">Her değişiklik senin onayınla yazılır ve geri okunarak doğrulanır. Takvim bloğu Google Takvim'e eklenir; mesaj gönderilmez.</p>`;
      openSheet("Görev", T.r["Görev"]||"Adsız görev", body, render);
      const di=$("newdate"); if(di) di.addEventListener("change",()=>{ a.date=di.value; });
      ["cdate","ctime","cdur"].forEach(k=>{ const el=$(k); if(el) el.addEventListener("change",()=>{ a[k]=el.value; }); });
      $("sheet-body").querySelectorAll("[data-act]").forEach(b=>b.addEventListener("click",()=>{
        const k=b.dataset.act;
        if(k==="done"){ a.phase="confirmDone"; a.msg=""; a.calLink=""; }
        else if(k==="date"){ a.phase="pickDate"; a.msg=""; a.calLink=""; }
        else if(k==="ice"){ a.phase="confirmIce"; a.msg=""; a.calLink=""; }
        else if(k==="unice"){ a.phase="confirmUnice"; a.msg=""; a.calLink=""; }
        else if(k==="cal"){ a.phase="pickCal"; a.msg=""; a.calLink=""; if(T.c.day && T.c.day>=TODAY) a.cdate=T.c.day; }
        else if(k==="ask-date"){ const v=$("newdate").value; if(!/^\d{4}-\d{2}-\d{2}$/.test(v)) return; a.date=v; a.phase="confirmDate"; }
        else if(k==="ask-cal"){ a.cdate=$("cdate").value; a.ctime=$("ctime").value; a.cdur=$("cdur").value; if(!/^\d{4}-\d{2}-\d{2}$/.test(a.cdate)||!/^\d{2}:\d{2}$/.test(a.ctime)) return; a.phase="confirmCal"; }
        else if(k==="cancel"){ a.phase="idle"; a.msg=""; }
        else if(k==="yes-done"){ runWrite(id,"done",T); return; }
        else if(k==="yes-date"){ runWrite(id,"date",T); return; }
        else if(k==="yes-ice"){ runWrite(id,"ice",T); return; }
        else if(k==="yes-unice"){ runWrite(id,"unice",T); return; }
        else if(k==="yes-cal"){ runWrite(id,"cal",T); return; }
        else if(k==="msg"){ draftMsg(id,T,D); return; }
        else if(k==="copy"){ const ta=$("sheet-body").querySelector("[data-tmsg]"); const done=()=>{ const s=$("tcopy-ok"); if(s) s.textContent="Kopyalandı."; };
          try{ navigator.clipboard.writeText(a.mtext).then(done, ()=>{ ta.select(); document.execCommand && document.execCommand("copy"); done(); }); }catch{ ta && ta.select(); } return; }
        render(); const f=$("sheet-body").querySelector('[data-act^="yes-"],#newdate,#cdate'); if(f) f.focus();
      }));
    };
    render();
  }
  const rank = t => t.c.late?0:t.c.block?1:t.c.review?2:3;
  const pri = p => ({P0:0,P1:1,P2:2,P3:3}[p] ?? 4);
  const sortTasks = ts => ts.slice().sort((a,b)=> rank(a)-rank(b) || pri(a.r["Öncelik"])-pri(b.r["Öncelik"]) || String(a.c.day||"9").localeCompare(String(b.c.day||"9")));

  function openProject(id){
    const render = ()=>{
      const D=derive(); const p=(D.projects||[]).find(x=>idOf(x.url)===id); if(!p){ closeSheet(); return; }
      const ts = sortTasks(D.byProj[id]||[]);
      const st = projStatus(p,D), WORD={ok:"Yolunda",attn:"Dikkat",crit:"Kritik",idle:"Beklemede"};
      const kontak = contactName(p.Kontak);
      const lead = rels(p["Proje Sorumlusu"]).map(u=>nameOf(idOf(u),D)).join(", ");
      const body = `<dl class="kv">
        <dt>Durum</dt><dd><span class="dot ${st}"></span>${WORD[st]}</dd>
        <dt>Aşama</dt><dd>${esc(p["Aşama"]||"—")}</dd>
        <dt>Sözleşme</dt><dd>${D.gapOf(p)?'<span class="dot crit"></span>':""}${esc(p["Sözleşme"]||"—")}</dd>
        <dt>Ödeme</dt><dd>${esc(p["Ödeme"]||"—")}</dd>
        <dt>Sonraki adım</dt><dd>${esc(p["Sonraki Adım"]||"Yazılmamış. Projeler tablosundaki Sonraki Adım alanından dolar.")}</dd>
        <dt>Sorumlu</dt><dd>${esc(lead||"—")}</dd>
        <dt>Kontak</dt><dd>${esc(kontak||"—")}</dd></dl>
        ${openLink(p.url)}
        <div><div class="label">Açık görevler · ${ts.length}</div>
        ${ts.length ? `<div class="tl">${ts.map(t=>taskItem(t,D,true)).join("")}</div>` : `<div class="empty">Bu projeye bağlı açık görev yok.</div>`}</div>
        ${newTaskSection(p, D)}
        ${askSection(id)}
        ${canvaSection(p)}`;
      openSheet(`Proje${p.Prefix?" · "+p.Prefix:""}`, p.Proje||"Adsız proje", body, render);
      bindAsk(id, p, ts, D); bindNewTask(p); startCanva(p);
    };
    render();
  }

  // ——— F4 · Canva köprüsü (yalnızca okuma): Projeler'deki "Canva" alanı → klasör / tasarım / kısa link
  const CANVA = "Canva";
  function canvaRef(u){
    u=String(u||""); let m;
    if((m=u.match(/canva\.com\/folder\/([A-Za-z0-9_-]+)/))) return {kind:"folder", id:m[1], url:u};
    if((m=u.match(/canva\.com\/design\/([A-Za-z0-9_-]+)/))) return {kind:"design", id:m[1], url:u};
    if((m=u.match(/canva\.link\/([A-Za-z0-9_-]+)/))) return {kind:"short", id:m[1], url:u};
    return null;
  }
  function payloadOf(r){
    let p = r && r.payload;
    if(p==null && r && Array.isArray(r.content)){ const b=r.content.find(x=>x&&x.type==="text"); p=b?b.text:null; }
    if(typeof p==="string"){ try{ return JSON.parse(p); }catch{ return p; } }
    return p;
  }
  function canvaErr(e){
    switch(e && e.code){
      case "needs_reauth": return "Canva bağlantısının süresi dolmuş. claude.ai → Ayarlar → Bağlayıcılar'dan yeniden bağla.";
      case "server_not_connected": case "selection_required": return "Canva bağlı değil. claude.ai → Ayarlar → Bağlayıcılar'dan bağla.";
      case "not_in_manifest": case "consent_required": case "not_granted": return "Bu panelin Canva'yı okumasına izin verilmedi. Sayfanın İzinler menüsünden açabilirsin.";
      case "rate_limited": case "server_unavailable": return "Canva şu an yanıt vermiyor. Biraz sonra kartı yeniden aç.";
      default: return `Canva okunamadı (${(e&&e.code)||"hata"}).`;
    }
  }
  const cv = {};           // klasör id → {phase, items, err}
  const cvShort = {};      // kısa link id → {phase, ref, err}
  const cvOpen = new Set();
  async function loadFolder(fid){
    const c = cv[fid] ||= {phase:"idle"}; if(!mcpRef || c.phase==="loading" || c.phase==="ok") return;
    c.phase="loading"; sheetRefresh && sheetRefresh();
    try{
      const r = await mcpRef.callTool(CANVA, "list-folder-items", { folder_id:fid, item_types:["design","folder"], sort_by:"modified_descending", user_intent:"Treera paneli: proje klasöründeki Canva tasarımlarını listele" });
      const pl = payloadOf(r); c.items = (pl && Array.isArray(pl.items)) ? pl.items : []; c.phase="ok";
    }catch(e){ c.phase="err"; c.err=canvaErr(e); }
    sheetRefresh && sheetRefresh();
  }
  async function resolveShort(sid){
    const c = cvShort[sid] ||= {phase:"idle"}; if(!mcpRef || c.phase!=="idle") return;
    c.phase="loading"; sheetRefresh && sheetRefresh();
    try{
      const r = await mcpRef.callTool(CANVA, "resolve-shortlink", { shortlink_id:sid, user_intent:"Treera paneli: projenin Canva kısa linkini aç" });
      const pl = payloadOf(r); const u = typeof pl==="string" ? pl : (pl && (pl.url||pl.design_url)) || "";
      c.ref = canvaRef(u); c.phase = c.ref ? "ok" : "err"; if(!c.ref) c.err="Kısa link çözülemedi.";
    }catch(e){ c.phase="err"; c.err=canvaErr(e); }
    sheetRefresh && sheetRefresh();
  }
  function effRef(p){ const r=canvaRef(p.Canva); if(r && r.kind==="short"){ const c=cvShort[r.id]; return c && c.ref ? c.ref : r; } return r; }
  function startCanva(p){ const r=effRef(p); if(!r) return; if(r.kind==="short") resolveShort(r.id); else if(r.kind==="folder") loadFolder(r.id); }
  const upd = t => { if(!t) return ""; const d=new Date(Number(t)*1000); return isNaN(d)?"":fmtDay(ymd(d)); };
  function cvRows(fid){
    const c = cv[fid];
    if(!c || c.phase==="idle" || c.phase==="loading") return `<div class="empty" style="padding-inline:0">Canva okunuyor…</div>`;
    if(c.phase==="err") return `<div class="empty err" style="padding-inline:0">${esc(c.err)}</div>`;
    if(!c.items.length) return `<div class="empty" style="padding-inline:0">Klasör boş.</div>`;
    return c.items.map(it=>{
      if(it.type==="folder" && it.folder){ const f=it.folder, open=cvOpen.has(f.id);
        return `<button class="cvf" type="button" data-cvf="${esc(f.id)}" aria-expanded="${open}"><span class="car">${open?"▾":"▸"}</span><span>${esc(f.name||"Klasör")}</span></button>${open?`<div class="cvsub">${cvRows(f.id)}</div>`:""}`; }
      const d = it.design || {}; const u = d.urls || {};
      const th = d.thumbnail && /^https:\/\//.test(d.thumbnail.url||"") ? `<img alt="" loading="lazy" data-thumb src="${esc(d.thumbnail.url)}">` : "";
      const ed = safeUrl(u.edit_url), vw = safeUrl(u.view_url);
      return `<div class="cvr"><span class="th">${th}<span>${d.page_count||""}</span></span>
        <span><span class="tt">${esc(d.title||"Adsız tasarım")}</span><br><span class="tm">${d.page_count?`${d.page_count} sayfa · `:""}güncellendi ${esc(upd(d.updated_at))}</span></span>
        <span class="ln">${ed?`<a class="open" href="${esc(ed)}" target="_blank" rel="noopener">Aç ↗</a>`:""}${vw?`<a class="open" href="${esc(vw)}" target="_blank" rel="noopener" style="color:var(--fg-2)">Görüntüle</a>`:""}</span></div>`;
    }).join("");
  }
  function canvaSection(p){
    const r = effRef(p); const head = `<div class="label">Canva</div>`;
    if(!r) return `<div>${head}<div class="empty" style="padding-inline:0">Bu projenin Canva linki yok. Projeler tablosundaki "Canva" alanına proje klasörünün linkini ekleyince tasarımlar burada listelenir.</div></div>`;
    const top = safeUrl(r.url) ? `<a class="open" href="${esc(r.url)}" target="_blank" rel="noopener">Canva'da aç ↗</a>` : "";
    if(r.kind==="short"){ const c=cvShort[r.id]; return `<div>${head}<div class="acts" style="margin:8px 0">${top}</div><div class="empty ${c&&c.phase==="err"?"err":""}" style="padding-inline:0">${c&&c.phase==="err"?esc(c.err):"Kısa link çözülüyor…"}</div></div>`; }
    if(r.kind==="design") return `<div>${head}<div class="acts" style="margin:8px 0">${top}</div><p class="label" style="margin:0;text-transform:none;letter-spacing:.02em">Bu alan tek bir tasarıma bağlı. Tüm tasarımları görmek için alana klasör linki koy.</p></div>`;
    return `<div>${head}<div class="acts" style="margin:8px 0">${top}</div><div class="cv">${cvRows(r.id)}</div></div>`;
  }
  // küçük resim yüklenemezse (sayfa dış görsellere kapalıysa) sessizce kaldır
  document.addEventListener("error", e=>{ const t=e.target; if(t && t.tagName==="IMG" && t.hasAttribute("data-thumb")) t.remove(); }, true);
  document.addEventListener("click", e=>{ const b=e.target.closest("[data-cvf]"); if(!b) return; const id=b.dataset.cvf; if(cvOpen.has(id)) cvOpen.delete(id); else { cvOpen.add(id); loadFolder(id); } sheetRefresh && sheetRefresh(); });

  // ——— F4 · Asistana sor: projenin bağlamıyla soru-cevap; değişiklik önerileri liste + tek "Uygula"
  let sampleRef = null, sampleOff = false;
  const ASK = {};  // proje id → {q, phase, answer, props, msg, err}
  const TASK_STATES = ["Yapılacak","Devam","Onayda","Bloke","Tamamlandı","İptal"];
  function askSection(pid){
    if(sampleOff || !sampleRef) return `<div><div class="label">Asistana sor</div><div class="empty" style="padding-inline:0">${sampleOff?"Bu görünümde asistan kullanılamıyor.":"Asistan hazırlanıyor…"}</div></div>`;
    const a = ASK[pid] ||= {q:"", phase:"idle", answer:"", props:[], msg:"", err:""};
    const busy = a.phase==="thinking" || a.phase==="applying";
    const sel = a.props.filter(x=>x.on && x.status!=="ok").length;
    return `<div class="ask"><div class="label">Asistana sor</div>
      <textarea class="search" data-keep="1" data-askq="${esc(pid)}" placeholder="Örn: Bu hafta neyi kapatmalıyım? · DEMO-P2 için Müşteri'e ne yazayım? · Terminleri gerçekçi hale getir" ${busy?"disabled":""}>${esc(a.q)}</textarea>
      <div class="acts"><button class="tbtn primary" type="button" data-ask="go" ${busy?"disabled":""}>${a.phase==="thinking"?"Düşünüyor…":"Sor"}</button>${a.phase==="thinking"?`<button class="tbtn" type="button" data-ask="stop">Durdur</button>`:""}</div>
      ${a.err?`<div class="confirm bad"><p>${esc(a.err)}</p></div>`:""}
      ${a.answer?`<div class="ans">${esc(a.answer)}</div>`:""}
      ${a.props.length?`<div><div class="label">Önerilen değişiklikler · istemediğinin işaretini kaldır</div><div class="props">${a.props.map((x,i)=>`<label class="prop"><input type="checkbox" data-prop="${i}" ${x.on?"checked":""} ${busy||x.status==="ok"?"disabled":""}>
        <span>${esc(x.label)} · <b>${esc(x.field)}</b> → ${esc(x.show)}</span>
        <span class="pw">${esc(x.old!=null?`şu an: ${String(x.old).slice(0,120)||"boş"} · `:"")}${esc(x.why||"")}</span>
        ${x.status?`<span class="ps ${x.status==="ok"?"ok":x.status==="err"?"err":""}">${esc(x.statusText||"")}</span>`:""}</label>`).join("")}</div>
        <div class="acts" style="margin-top:16px"><button class="tbtn primary" type="button" data-ask="apply" ${busy||!sel?"disabled":""}>${a.phase==="applying"?"Yazılıyor…":`Uygula (${sel})`}</button><span class="label" style="text-transform:none;letter-spacing:.02em">Her değişiklik Notion'a yazılır ve geri okunarak doğrulanır.</span></div></div>`:""}
      ${a.msg?`<div><div class="label">Mesaj taslağı · gönderilmez, kopyalayıp sen gönderirsin</div><textarea class="search msgbox" data-keep="1" data-msg="${esc(pid)}" readonly style="min-height:120px">${esc(a.msg)}</textarea><div class="acts" style="margin-top:8px"><button class="tbtn" type="button" data-ask="copy">Kopyala</button><span class="label" id="copy-ok" style="text-transform:none"></span></div></div>`:""}
    </div>`;
  }
  let askCtl = null;
  function bindAsk(pid, p, ts, D){
    const box = $("sheet-body"); const a = ASK[pid]; if(!a) return;
    const qa = box.querySelector(`[data-askq]`); if(qa) qa.addEventListener("input", ()=>{ a.q = qa.value; });
    box.querySelectorAll("[data-prop]").forEach(cb=>cb.addEventListener("change", ()=>{ const x=a.props[+cb.dataset.prop]; if(x) x.on=cb.checked; sheetRefresh && sheetRefresh(); }));
    box.querySelectorAll("[data-ask]").forEach(b=>b.addEventListener("click", ()=>{
      const k=b.dataset.ask;
      if(k==="go") runAsk(pid, p, ts, D);
      else if(k==="stop"){ askCtl && askCtl.abort(); }
      else if(k==="apply") applyProps(pid);
      else if(k==="copy"){ const ta=box.querySelector("[data-msg]"); const done=()=>{ const s=$("copy-ok"); if(s) s.textContent="Kopyalandı."; };
        try{ navigator.clipboard.writeText(a.msg).then(done, ()=>{ ta.select(); document.execCommand && document.execCommand("copy"); done(); }); }catch{ ta.select(); } }
    }));
  }
  function askPrompt(p, ts, q){
    const proj = { proje:p.Proje, kod:p.Prefix||"", asama:p["Aşama"], tur:p["Tür"], sozlesme:p["Sözleşme"], odeme:p["Ödeme"], tutar_tl:p["Tutar (TL)"]??null,
      odeme_vadesi:dayOf(p["date:Ödeme Vadesi:start"]), ucret_modeli:p["Ücret Modeli"]||"", sonraki_adim:redact(String(p["Sonraki Adım"]||"")).slice(0,700), kontak:contactName(p.Kontak)||"" };
    const tasks = ts.slice(0,40).map(t=>({ kod:t.r["Task ID"]||"", gorev:String(t.r["Görev"]||"").slice(0,140), durum:t.r.Durum, oncelik:t.r["Öncelik"]||"", termin:t.c.day||"", bloker:redact(String(t.r.Bloker||"")).slice(0,200) }));
    return `Sen Treera'nın kurucusu İnceleyen'in operasyon asistanısın. Bugün ${TODAY}. Türkçe, kısa ve net yaz.
Kurallar: uydurma yok; bilmediğin şeye "?" de. Telefon, mail, adres, TC, banka gibi hassas veri yazma. Mail/mesaj göndermezsin; yalnızca İnceleyen'in kopyalayacağı taslak yazabilirsin. Değişiklik önerisi yalnızca aşağıdaki görevler ve proje için, yalnızca şu alanlarda: görevde "Durum" (${TASK_STATES.join(", ")}), "Termin" (YYYY-MM-DD), "Bloker" (tam yeni metin); projede "Sonraki Adım" (tam yeni metin). Gerekmiyorsa öneri verme.

PROJE: ${JSON.stringify(proj)}
AÇIK GÖREVLER: ${JSON.stringify(tasks)}

İNCELEYEN'İN SORUSU: ${q}

Yalnızca şu JSON'u döndür:
{"cevap":"en fazla 8 satır","oneriler":[{"hedef":"görev kodu ya da \"proje\"","alan":"Durum|Termin|Bloker|Sonraki Adım","deger":"yeni değer","neden":"tek cümle"}],"mesaj":"istenirse müşteri/ekip mesaj taslağı, yoksa boş string"}`;
  }
  async function runAsk(pid, p, ts, D){
    const a = ASK[pid]; const q = String(a.q||"").trim(); if(!q || !sampleRef) return;
    askCtl = new AbortController(); a.phase="thinking"; a.err=""; a.answer=""; a.props=[]; a.msg=""; sheetRefresh && sheetRefresh();
    try{
      const out = await sampleRef.json(askPrompt(p, ts, q), { signal: askCtl.signal });
      a.answer = String(out && out.cevap || "").trim();
      a.msg = String(out && out.mesaj || "").trim();
      const byCode = {}; ts.forEach(t=>{ if(t.r["Task ID"]) byCode[String(t.r["Task ID"]).toUpperCase()] = t; });
      a.props = (Array.isArray(out && out.oneriler) ? out.oneriler : []).slice(0,12).map(o=>{
        const hedef = String(o.hedef||"").trim(), alan = String(o.alan||"").trim(); let v = String(o.deger??"").trim();
        if(/^proje$/i.test(hedef)){ if(alan!=="Sonraki Adım" || !v) return null;
          return { kind:"project", id:pid, label:String(p.Proje).split(/\s·\s/)[0], field:alan, value:redact(v).slice(0,900), show:redact(v).slice(0,160), old:p["Sonraki Adım"]||"", why:String(o.neden||""), on:true }; }
        const t = byCode[hedef.toUpperCase()]; if(!t) return null;
        if(alan==="Durum"){ if(!TASK_STATES.includes(v)) return null; }
        else if(alan==="Termin"){ if(!/^\d{4}-\d{2}-\d{2}$/.test(v)) return null; }
        else if(alan==="Bloker"){ v = redact(v).slice(0,900); }
        else return null;
        const old = alan==="Durum" ? t.r.Durum : alan==="Termin" ? (t.c.day||"") : (t.r.Bloker||"");
        return { kind:"task", id:idOf(t.r.url), label:`${t.r["Task ID"]} ${String(t.r["Görev"]||"").slice(0,48)}`, field:alan, value:v, show:alan==="Termin"?fmtDay(v):v.slice(0,160), old, why:String(o.neden||""), on:true };
      }).filter(x=> x && String(x.old??"").trim()!==String(x.value).trim());
      a.phase="idle";
    }catch(e){
      a.phase="idle";
      if(e && e.code==="cancelled"){ a.answer = e.text ? String(e.text) : ""; }
      else if(e && ["not_granted","sampling_disabled","not_declared","capability_disabled","capability_removed"].includes(e.code)){ a.err="Bu panelde Claude kullanımına izin verilmedi. Sayfanın İzinler menüsünden açabilirsin."; }
      else if(e && e.code==="rate_limited"){ a.err="Şu an çok fazla istek var ya da kullanım sınırına gelindi. Biraz sonra tekrar sor."; }
      else if(e && e.code==="invalid_json"){ a.answer = String(e.text||"").slice(0,1500); a.err="Yanıt beklenen biçimde gelmedi; öneri listesi çıkarılamadı. Soruyu daraltıp tekrar sor."; }
      else { a.err=`Claude yanıtı alınamadı (${(e&&e.code)||"hata"}). Tekrar sorabilirsin.`; if(e && e.text) a.answer=String(e.text); }
    }
    sheetRefresh && sheetRefresh();
  }
  function openPerson(id){
    const render = ()=>{
      const D=derive(); if(!D.tasks) return;
      const ts = sortTasks(id==="_" ? D.tasks.filter(t=>!t.owners.some(o=>D.people[o] && D.people[o].Durum==="Aktif" && D.people[o]["Tür"]!=="Müşteri Tarafı")) : D.tasks.filter(t=>t.owners.includes(id)));
      const name = id==="_" ? "Sahipsiz ya da ekip dışı" : nameOf(id,D);
      const c = k => ts.filter(t=>t.c[k]).length;
      const capN = Object.keys(CAPACITY).find(k=>name.startsWith(k));
      const body = `<dl class="kv"><dt>Açık iş</dt><dd class="mono">${ts.length}${capN?` / ${CAPACITY[capN]} kapasite`:""}</dd>
        <dt>Geciken</dt><dd class="mono">${c("late")}</dd><dt>Bloke</dt><dd class="mono">${c("block")}</dd><dt>Onayda</dt><dd class="mono">${c("review")}</dd></dl>
        ${ts.length ? `<div class="tl">${ts.map(t=>taskItem(t,D,id==="_")).join("")}</div>` : `<div class="empty">Açık iş yok.</div>`}`;
      openSheet("Kişi", name, body, render);
    };
    render();
  }
  let query="";
  function openTasks(filter, focusSearch){
    if(filter){ listFilter=filter; store.set("tp-filter",filter); }
    const render = ()=>{
      const D=derive();
      if(!D.tasks){ openSheet("Görevler", FLABEL[listFilter], `<div class="empty">Görevler henüz okunmadı.</div>`, render); return; }
      const cnt = f => f==="all" ? D.tasks.length : D.tasks.filter(t=>t.c[f]).length;
      const q = query.trim().toLocaleLowerCase("tr-TR");
      const ts = sortTasks(D.tasks.filter(t=> (listFilter==="all" || t.c[listFilter]) && (!q || (String(t.r["Görev"]||"")+" "+String(t.r["Task ID"]||"")).toLocaleLowerCase("tr-TR").includes(q))));
      const hadFocus = document.activeElement && document.activeElement.id==="q";
      const body = `<div class="chips" role="group" aria-label="Filtre">${FILTERS.map(f=>`<button class="chip" type="button" data-f="${f}" aria-pressed="${f===listFilter}">${FLABEL[f]}<span class="c">${cnt(f)}</span></button>`).join("")}</div>
        <input class="search" id="q" type="text" autocomplete="off" placeholder="İş adı ya da kod ara" value="${esc(query)}" aria-label="Görev ara">
        ${ts.length ? `<div class="tl">${ts.map(t=>taskItem(t,D,true)).join("")}</div>` : `<div class="empty">${q?"Aramaya uyan iş yok.":"Bu filtrede iş yok."}</div>`}`;
      openSheet("Görevler", FLABEL[listFilter], body, render);
      const inp=$("q");
      inp.addEventListener("input", ()=>{ if($("sheet").hidden) return; query=inp.value; const pos=inp.selectionStart; render(); const n=$("q"); n.focus(); try{ n.setSelectionRange(pos,pos); }catch{} });
      $("sheet-body").querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>{ listFilter=b.dataset.f; store.set("tp-filter",listFilter); render(); const nb=$("sheet-body").querySelector(`.chip[data-f="${listFilter}"]`); if(nb) nb.focus(); }));
      if(hadFocus) inp.focus();
    };
    render();
    if(focusSearch){ const i=$("q"); if(i) i.focus(); }
  }
  function openContracts(){
    const render = ()=>{
      const D=derive(); const list=(D.projects||[]).filter(D.gapOf);
      const body = !D.projects ? `<div class="empty">Projeler henüz okunmadı.</div>` : list.length ? `<div class="tl">${list.map(p=>`<button class="ti" type="button" data-proj="${esc(idOf(p.url))}"><span class="dot crit"></span><span class="tt">${withCode(p.Proje, p.Prefix)}</span><span class="tm"><span>${esc(p["Aşama"])}</span><span>·</span><span>Sözleşme: ${esc(p["Sözleşme"])}</span><span>·</span><span>Ödeme: ${esc(p["Ödeme"]||"—")}</span></span></button>`).join("")}</div>`
        : `<div class="empty">Üretimdeki her projenin sözleşmesi var.</div>`;
      openSheet("Defter", "Sözleşmesiz üretim", body, render);
    };
    render();
  }
  function openZ(id){
    const r=(state.z||[]).find(x=>idOf(x.url)===id); if(!r) return;
    const gm = /^https:\/\/mail\.google\.com\//.test(r["Gmail Linki"]||"") ? r["Gmail Linki"] : "";
    const body = `<dl class="kv"><dt>Tarih</dt><dd class="mono">${fmtDay(dayOf(r["date:Tarih:start"]))}</dd><dt>Tür</dt><dd>${esc(r["Tür"]||"—")}</dd>
      <dt>Şablon</dt><dd>${r["Şablon Uyumu"]==="Eksik"?'<span class="dot attn"></span>':""}${esc(r["Şablon Uyumu"]||"Değerlendirilmedi")}</dd></dl>
      <p style="margin:0;max-width:60ch">${esc(r["Özet"]||"Özet yazılmamış.")}</p>
      <div style="display:flex;gap:24px;flex-wrap:wrap">${gm?`<a class="open" href="${esc(gm)}" target="_blank" rel="noopener">Gmail'de aç ↗</a>`:""}${openLink(r.url)}</div>`;
    openSheet("Z raporu", r["Kayıt"]||"Adsız kayıt", body, null);
  }

  // Tıklama yönlendirme
  document.addEventListener("click", e=>{
    const el = e.target.closest("[data-open],[data-proj],[data-person],[data-z],[data-cash],[data-sec],[data-task]"); if(!el) return;
    if(el.dataset.task){ openTask(el.dataset.task); return; }
    if(el.dataset.sec) openSection(el.dataset.sec);
    else if(el.dataset.cash) openCash(el.dataset.cash);
    else if(el.dataset.open==="moves") openMoves();
    else if(el.dataset.open==="contract") openContracts();
    else if(el.dataset.open==="approvals"){ showTab("onay"); window.scrollTo(0,0); }
    else if(el.dataset.open==="health") openHealth();
    else if(el.dataset.open) openTasks(el.dataset.open);
    else if(el.dataset.proj) openProject(el.dataset.proj);
    else if(el.dataset.person) openPerson(el.dataset.person);
    else if(el.dataset.z) openZ(el.dataset.z);
  });
  $("nodes").addEventListener("keydown", e=>{ const n=e.target.closest(".node"); if(n && (e.key==="Enter"||e.key===" ")){ e.preventDefault(); openProject(n.dataset.proj); } });

  // ——— Sistem paneli
  const diag = { perm:"—", mcp:"bekliyor", list:null, listErr:null, desc:null, descErr:null };
  function sysBody(){
    const conn = [["İzin (mcp:Notion)", diag.perm], ["mcp yeteneği", diag.mcp],
      ["Bağlayıcı", diag.list ? `${diag.list.server} · ${diag.list.authStatus}` : (diag.listErr || "okunuyor…")],
      ["Araçlar", diag.list ? (diag.list.tools||[]).map(t=>t.name).join(", ")||"—" : "—"],
      ["Sorgular", `${KEYS.length} izleme · Notion görünümleri 5 dk (kotasız), İçerik Takvimi 15 dk, Sync State 15 dk`]];
    const props = diag.desc && diag.desc.inputSchema && diag.desc.inputSchema.properties ? Object.keys(diag.desc.inputSchema.properties) : null;
    return `<div><div class="label">Bağlantı</div><dl class="kv">${conn.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></div>
      <div><div class="label">Kaynaklar</div><div style="overflow-x:auto"><table><thead><tr><th>Kaynak</th><th>Durum</th><th>Satır</th><th>Saat</th></tr></thead><tbody>${
        KEYS.map(k=>{ const s=src[k]; const st = s.code ? `<span class="dot crit"></span> ${esc(s.code)}` : s.status==="ok" ? `<span class="dot ok"></span> ok` : esc(s.status);
          return `<tr><td>${esc(LABEL[k])}</td><td>${st}</td><td class="mono">${s.count??"—"}${s.hasMore?" +":""}</td><td class="mono">${s.storedAt?hm(s.storedAt):"—"}</td></tr>`; }).join("")}</tbody></table></div>
        ${KEYS.filter(k=>src[k].raw).map(k=>`<pre class="raw">${esc(LABEL[k])} · beklenmeyen yanıt: ${esc(src[k].raw)}</pre>`).join("")}</div>
      <div><div class="label">Araç şeması</div><dl class="kv">${diag.desc
        ? `<dt>Araç</dt><dd>${esc(diag.desc.name)}</dd><dt>Girdi</dt><dd>${esc(props?props.join(", "):"şema yok")}</dd><dt>Salt okuma</dt><dd>${diag.desc.annotations&&diag.desc.annotations.readOnlyHint===true?"evet":"belirtilmemiş"}</dd>`
        : `<dt>Durum</dt><dd>${esc(diag.descErr || "okunuyor…")}</dd>`}</dl></div>
      <div><div class="label">Kısayollar</div><dl class="kv"><dt><kbd>/</kbd></dt><dd>Görev ara (ad ya da kod)</dd><dt><kbd>G</kbd></dt><dd>Geciken işler</dd><dt><kbd>B</kbd></dt><dd>Bloke işler</dd><dt><kbd>R</kbd></dt><dd>Yenile</dd><dt><kbd>S</kbd></dt><dd>Sistem paneli</dd><dt><kbd>Esc</kbd></dt><dd>Paneli kapat</dd></dl></div>
      <div class="label">v1.9 · Kokpit: Bugün · Soru turu · Aksiyonlar · Günü kapat · Görünürlük kontrolü · Obsidian Forest v2.0</div>`;
  }
  let mcpRef=null, permRef=null;
  function openSys(){ const r=()=>openSheet("Teşhis","Sistem",sysBody(),r); r(); loadDiag(); }
  async function loadDiag(){
    if(permRef){ try{ diag.perm = await permRef.state(PERM); }catch{ diag.perm="okunamadı"; } }
    if(mcpRef){
      try{ const r = await mcpRef.listTools(SERVER); diag.list = (r.servers||[])[0] || null; diag.listErr = diag.list?null:"listede yok"; }catch(e){ diag.listErr = (e&&e.code)||"hata"; }
      try{ diag.desc = await mcpRef.describeTool(SERVER, TOOL); diag.descErr=null; }catch(e){ diag.desc=null; diag.descErr = `şema alınamadı (${(e&&e.code)||"hata"})`; }
    }
    if(!$("sheet").hidden && $("sheet-title").textContent==="Sistem" && sheetRefresh) sheetRefresh();
  }
  $('sys-open').addEventListener('click', openSys);

  // ——— Görünürlük Modu: Yönetici ↔ Ekip ———
  const VIS_KEY = 'treera-vis-mode';
  const VIS_MODES = ['yonetici','ekip'];
  const VIS_LABELS = { yonetici:'Yönetici', ekip:'Ekip' };
  function setVisMode(mode){
    document.documentElement.dataset.vis = mode;
    const btn = $('vis-btn');
    btn.dataset.vis = mode;
    btn.querySelector('.vis-label').textContent = VIS_LABELS[mode];
    try{ localStorage.setItem(VIS_KEY, mode); }catch{}
  }
  // Başlangıçta kayıtlı modu yükle
  (function(){
    let saved = 'yonetici';
    try{ saved = localStorage.getItem(VIS_KEY) || 'yonetici'; }catch{}
    if(!VIS_MODES.includes(saved)) saved = 'yonetici';
    setVisMode(saved);
  })();
  $('vis-btn').addEventListener('click', ()=>{
    const cur = document.documentElement.dataset.vis || 'yonetici';
    const next = cur === 'yonetici' ? 'ekip' : 'yonetici';
    setVisMode(next);
  });

  async function refresh(){
    if(!mcpRef) return;
    $("fresh").textContent="Yenileniyor…"; $("fresh").classList.remove("amber");
    try{ await mcpRef.invalidate(SERVER); }catch{ updateFresh(); }
  }
  $("refresh").addEventListener("click", refresh);
  $("page-refresh").addEventListener("click", refresh);

  document.addEventListener("keydown", e=>{
    if(e.metaKey||e.ctrlKey||e.altKey) return;
    if(!$("sheet").hidden){if(e.key==="Escape"){e.preventDefault();closeSheet();}if(tab==="bugun"||tab==="onay"||e.key==="Escape")return;}
    const t=e.target; if(t && (t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)) return;
    const k=e.key.toLowerCase();
    if(k==="/"){ e.preventDefault(); openTasks(null,true); }
    else if(k==="g"){ openTasks("late"); }
    else if(k==="b"){ openTasks("block"); }
    else if(k==="r"){ refresh(); }
    else if(k==="s"){ ($("sheet").hidden || $("sheet-title").textContent!=="Sistem") ? openSys() : closeSheet(); }
  });

  // ——— Tazelik ve sayfa düzeyi hata
  function updateFresh(){
    const ts = KEYS.map(k=>src[k].storedAt).filter(Boolean); const el=$("fresh");
    if(!ts.length) return;
    const oldest = Math.min(...ts), old = Date.now()-oldest > STALE_MS;
    const cut = KEYS.filter(k=>src[k].hasMore).map(k=>LABEL[k]);
    el.textContent = `Örnek veri · ${hm(oldest)} itibarıyla${old?" · eski olabilir":""}${cut.length?` · ${cut.join(", ")} 100 kayıtla sınırlı, eksik olabilir`:""}`;
    el.classList.toggle("amber", old || cut.length>0);
  }
  setInterval(updateFresh, 60000);
  function pageLevel(){
    const codes = KEYS.map(k=>src[k].code);
    if(codes.every(c=>c) && new Set(codes).size===1){
      $("page-msg-text").textContent = errText({code:codes[0]}); $("page-msg").hidden=false;
      $("sentence").textContent="Notion okunamadı.";
      ["moves","tiles","weekgrid","qlist","cust"].forEach(id=>{ if($(id)) $(id).innerHTML=`<div class="empty">—</div>`; }); $("approvals").hidden=true;
      $("fresh").textContent="Notion okunamadı"; $("fresh").classList.remove("amber");
    } else $("page-msg").hidden=true;
  }
  const TARGET = { tasks:"moves", projects:"cust", posts:"weekgrid", queue:"qlist" };
  function showErr(key, e){
    const id=TARGET[key];
    if(id && $(id)) $(id).innerHTML=`<div class="empty err">${esc(errText(e))}</div>`;
    renderTiles(derive());
    if(key==="projects"){ $("nodes").innerHTML=""; }
    renderLedger(derive());
    if(key==="tasks"||key==="projects") $("sentence").textContent = errText(e);
  }

  // ——— İzin
  async function checkPerm(){
    if(!permRef) return;
    let st; try{ st = await permRef.state(PERM); }catch{ return; }
    diag.perm = st;
    const box=$("perm");
    if(st==="prompt"){ box.hidden=false; }
    else if(st==="denied"){ box.hidden=false; $("perm-text").textContent="Notion erişimi bu sayfa için kapalı. Sayfanın İzinler menüsünden açabilirsin; panel o zamana kadar veri göstermez."; $("perm-btn").hidden=true; }
    else box.hidden=true;
  }
  $("perm-btn").addEventListener("click", async ()=>{
    if(!permRef) return;
    $("perm-btn").disabled=true;
    let res={}; try{ res = await permRef.request([PERM]); }catch{}
    $("perm-btn").disabled=false;
    if(res[PERM]==="granted"){ $("perm").hidden=true; refresh(); } else checkPerm();
  });

  // ——— Taahhütler tablosu: doluysa Sync State'teki metin satırlarının yerine geçer
  function commitsFromDb(){
    const rows = state.commits||[];
    state.commitsDb = rows.map(r=>{
      const raw = r["date:Vade:start"]; const day = dayOf(raw);
      const time = raw && String(raw).includes("T") && Number(r["date:Vade:is_datetime"])===1 ? hm(raw) : "";
      const st = r.Durum||"Açık";
      return { id:r.Kod||"T-?", who:[r.Kim,r.Kime].filter(Boolean).join(" → "), what:r["Taahhüt"]||"Adsız taahhüt",
        when: day?fmtDay(day)+(time?" "+time:""):"—", ref:r.Kaynak||"", status: st+(r.Not?" · "+String(r.Not):""),
        due: day?{day, time}:null, open: st==="Açık"||st==="Ertelendi", url:r.url };
    });
    applyCommits();
  }
  function applyCommits(){
    if(!state.commitsDb || !state.commitsDb.length) return;
    if(!state.sync) state.sync = { commits:[], approvals:[], cash:[], warn:null, found:{commits:true, approvals:false, cash:false} };
    state.sync.commits = state.commitsDb; state.sync.found.commits = true; state.sync.warn = null; state.sync.fromDb = true;
  }

  // ——— Canlı okuma
  function onEvent(key, ev){
    const s = src[key];
    if(ev.type==="data"){
      if(key==="sync"){
        const S = parseSync(ev.result);
        if(S.raw!==undefined){ s.status="hata"; s.code="unexpected"; s.raw=S.raw; if(!state.sync) showErr(key,{code:"unexpected"}); pageLevel(); return; }
        state.sync = S; applyCommits();
        Object.assign(s,{status:"ok", code:null, raw:null, count:S.commits.length, hasMore:false, storedAt: ev.result.cache && ev.result.cache.storedAt ? ev.result.cache.storedAt : Date.now()});
        $("perm").hidden = true; renderAll(); updateFresh(); pageLevel(); return;
      }
      const out = parse(ev.result);
      if(!out.rows){ s.status="hata"; s.code="unexpected"; s.raw=out.raw; if(!state[key]) showErr(key,{code:"unexpected"}); pageLevel(); return; }
      // Ekip: yalnızca ad, durum ve tür tutulur; telefon ve mail belleğe bile alınmaz
      if(key==="queue") out.rows = out.rows.filter(r=>!isYes(r["Uygulandı"]));
      state[key] = key==="team" ? out.rows.map(r=>({url:r.url, Ad:md(r.Ad), Durum:r.Durum, "Tür":r["Tür"], Kapasite:r.Kapasite})) : out.rows.map(clean);
      if(key==="team") state.team.forEach(p=>{ const k=Number(p.Kapasite); if(p.Ad && p.Kapasite!=null && p.Kapasite!=="" && isFinite(k) && k>0) CAPACITY[String(p.Ad)]=k; });
      if(key==="commits") commitsFromDb();
      Object.assign(s,{status:"ok", code:null, raw:null, count:out.rows.length, hasMore:out.hasMore,
        storedAt: ev.result.cache && ev.result.cache.storedAt ? ev.result.cache.storedAt : Date.now()});
      $("perm").hidden = true;
      renderAll(); updateFresh(); pageLevel();
    } else {
      const e = ev.error||{};
      s.status="hata"; s.code=e.code||"hata";
      if(DENY.has(e.code)){ state[key]=null; showErr(key,e); if(e.code==="not_in_manifest"||e.code==="consent_required") checkPerm(); }
      else if(!state[key]) showErr(key,e);
      else { $("fresh").textContent = `Son veri gösteriliyor · ${errText(e)}`; $("fresh").classList.add("amber"); }
      pageLevel();
    }
  }


  // ═════════ v1.8 · Kokpit: Bugün · Soru turu · Aksiyonlar · Günü kapat ═════════
  const CAL = "Google Calendar";
  const TASK_VIEW_ALL = "https://www.notion.so/000000000000000000000000000003f0?v=000000000000000000000000000003fc";
  const DS_TASKS_ID = "00000000-0000-0000-0000-0000000003e8", DS_QUEUE_ID = "00000000-0000-0000-0000-0000000003ee";
  const PRIS = ["P0","P1","P2","P3"];
  const plain = html => { const d=document.createElement("div"); d.innerHTML=html; return d.textContent.replace(/\s+/g," ").trim(); };
  const nowHM = () => hm(Date.now());
  const sampleErr = e => {
    if(!e) return "Claude yanıtı alınamadı.";
    if(["not_granted","sampling_disabled","not_declared","capability_disabled","capability_removed"].includes(e.code)) return "Bu panelde Claude kullanımına izin verilmedi. Sayfanın İzinler menüsünden açabilirsin.";
    if(e.code==="rate_limited") return "Şu an çok fazla istek var ya da kullanım sınırına gelindi. Biraz sonra tekrar dene.";
    if(e.code==="invalid_json") return "Yanıt beklenen biçimde gelmedi. Tekrar dene.";
    if(e.code==="cancelled") return "";
    return `Claude yanıtı alınamadı (${e.code||"hata"}). Tekrar deneyebilirsin.`;
  };
  // Panelden yapılan doğrulanmış her değişiklik günlüğe düşer (yalnızca bu tarayıcıda; Günü kapat bunu kullanır)
  function logAct(text){ const k="tp-log-"+TODAY; let a=[]; try{ a=JSON.parse(store.get(k)||"[]"); }catch{} a.push({t:nowHM(), text:String(text).slice(0,200)}); store.set(k, JSON.stringify(a.slice(-80))); }
  function todayLog(){ try{ return JSON.parse(store.get("tp-log-"+TODAY)||"[]"); }catch{ return []; } }

  // ——— Değişiklik öğesi: Claude önerisi ya da tek tık → {kind, id, label, field, value, show, old, why}
  const FIELDS_TASK = ["Durum","Termin","Bloker","Öncelik"];
  function taskIndex(D){ const m={}; (D.tasks||[]).concat(D.ice||[]).forEach(t=>{ if(t.r["Task ID"]) m[String(t.r["Task ID"]).toUpperCase()] = t; }); return m; }
  function projIndex(D){ const c={}, m={}; (D.projects||[]).forEach(p=>{ const k=String(p.Prefix||"").toUpperCase(); if(k) c[k]=(c[k]||0)+1; }); (D.projects||[]).forEach(p=>{ const k=String(p.Prefix||"").toUpperCase(); if(k && c[k]===1) m[k]=p; }); return m; }
  function taskItemOf(t, field, value, why){
    let v = String(value??"").trim();
    if(field==="Durum"){ if(!TASK_STATES.includes(v)) return null; }
    else if(field==="Termin"){ if(!/^\d{4}-\d{2}-\d{2}$/.test(v)) return null; }
    else if(field==="Öncelik"){ v=v.toUpperCase(); if(!PRIS.includes(v)) return null; }
    else if(field==="Bloker"){ v = redact(v).slice(0,900); }
    else return null;
    const old = field==="Durum" ? t.r.Durum : field==="Termin" ? (t.c.day||"") : field==="Öncelik" ? (t.r["Öncelik"]||"") : (t.r.Bloker||"");
    if(String(old||"").trim()===v) return null;
    return { kind:"task", id:idOf(t.r.url), label:`${t.r["Task ID"]||""} ${String(t.r["Görev"]||"").slice(0,56)}`.trim(), field, value:v, show: field==="Termin"?fmtDay(v):v.slice(0,160), old, why:String(why||""), on:true };
  }
  function projItemOf(p, value, why){
    const v = redact(String(value??"").trim()).slice(0,900); if(!v || v===String(p["Sonraki Adım"]||"").trim()) return null;
    return { kind:"project", id:idOf(p.url), label:String(p.Proje).split(/\s·\s/)[0], field:"Sonraki Adım", value:v, show:v.slice(0,160), old:p["Sonraki Adım"]||"", why:String(why||""), on:true };
  }
  function buildItem(o, D, defProj){
    const hedef = String(o && o.hedef || "").trim(), alan = String(o && o.alan || "").trim(), why = o && o.neden;
    if(/^proje/i.test(hedef) || alan==="Sonraki Adım"){
      let p = null; const m = hedef.match(/^proje\s*[:·-]?\s*([A-Za-z0-9]+)$/i);
      if(m) p = projIndex(D)[m[1].toUpperCase()]; else if(/^proje$/i.test(hedef)) p = defProj||null;
      return p && alan==="Sonraki Adım" ? projItemOf(p, o.deger, why) : null;
    }
    const t = taskIndex(D)[hedef.toUpperCase()]; if(!t || !FIELDS_TASK.includes(alan)) return null;
    return taskItemOf(t, alan, o.deger, why);
  }
  function propsOf(x){
    if(x.kind==="project") return { "Sonraki Adım": x.value };
    if(x.field==="Durum") return { "Durum": x.value };
    if(x.field==="Öncelik") return { "Öncelik": x.value };
    if(x.field==="Termin") return { "date:Termin:start": x.value, "date:Termin:is_datetime": 0 };
    return { "Bloker": x.value };
  }
  function verified(pr, x){
    if(!pr) return false;
    if(x.field==="Termin") return String(pr["date:Termin:start"]||"").slice(0,10)===x.value;
    if(x.field==="Durum"||x.field==="Öncelik") return String(pr[x.field]||"")===x.value;
    const got = String(pr[x.kind==="project"?"Sonraki Adım":x.field]||"");
    return got.replace(/\s+/g," ").trim().slice(0,40)===x.value.replace(/\s+/g," ").trim().slice(0,40);
  }
  async function applyItems(items, rerender){
    for(const x of items){
      x.status="saving"; x.statusText="Yazılıyor…"; rerender && rerender();
      try{ await mcpRef.callTool(SERVER, WRITE, { page_id:x.id, command:"update_properties", properties:propsOf(x) }); }
      catch(e){ x.status="err"; x.statusText=writeErr(e); rerender && rerender(); continue; }
      let ok=false; try{ ok = verified(await verifyTask(x.id), x); }catch{}
      x.status = ok ? "ok" : "unverified"; x.statusText = ok ? "✓ Yazıldı ve doğrulandı" : "Gönderildi ama geri okumada doğrulanamadı. Notion'da kontrol et.";
      if(ok) logAct(`${x.label} · ${x.field} → ${x.show}`);
      rerender && rerender();
    }
    try{ await mcpRef.invalidate(SERVER); }catch{}
  }
  async function applyProps(pid){
    const a = ASK[pid]; if(!a || !mcpRef) return;
    a.phase="applying"; sheetRefresh && sheetRefresh();
    await applyItems(a.props.filter(y=>y.on && y.status!=="ok"), ()=>sheetRefresh && sheetRefresh());
    a.phase="idle"; sheetRefresh && sheetRefresh();
  }
  function propList(items, attr, busy){
    return `<div class="props">${items.map((x,i)=>`<label class="prop"><input type="checkbox" ${attr}="${i}" ${x.on?"checked":""} ${busy||x.status==="ok"?"disabled":""}>
      <span>${esc(x.label)} · <b>${esc(x.field)}</b> → ${esc(x.show)}${x.src?` <span class="code">· ${esc(x.src)}</span>`:""}</span>
      <span class="pw">${esc(x.old!=null&&x.old!==""?`şu an: ${String(x.field==="Termin"?fmtDay(x.old):x.old).slice(0,120)} · `:"şu an: boş · ")}${esc(x.why||"")}</span>
      ${x.status?`<span class="ps ${x.status==="ok"?"ok":x.status==="err"?"err":""}">${esc(x.statusText||"")}</span>`:""}</label>`).join("")}</div>`;
  }

  // ——— Değişiklik sepeti (Bugün sekmesi): tek tıklar + soru turu + kapanış önerileri → tek "Uygula"
  const BK = { items:[], phase:"idle" };
  function bkAdd(x, src){ if(!x) return; x.src=src||""; BK.items = BK.items.filter(y=>!(y.id===x.id && y.field===x.field && y.status!=="ok")); BK.items.push(x); renderToday(derive()); }
  function bkDropSrc(src){ BK.items = BK.items.filter(y=>y.src!==src || y.status==="ok"); }
  function renderBasket(){
    const box=$("basket"); if(!box) return;
    const open = BK.items.filter(x=>x.status!=="ok"), sel = open.filter(x=>x.on).length, busy = BK.phase==="applying";
    $("m-basket").textContent = open.length ? `${open.length} değişiklik bekliyor` : "";
    box.innerHTML = BK.items.length ? propList(BK.items, "data-bk", busy) + `<div class="acts" style="margin-top:16px"><button class="tbtn primary" type="button" data-bka="apply" ${busy||!sel?"disabled":""}>${busy?"Yazılıyor…":`Uygula (${sel})`}</button><button class="tbtn" type="button" data-bka="clear" ${busy?"disabled":""}>Sepeti boşalt</button><span class="label" style="text-transform:none;letter-spacing:.02em">Her değişiklik Notion'a yazılır ve geri okunarak doğrulanır.</span></div>`
      : `<div class="empty" style="padding-inline:0">Sepet boş. Aşağıdaki işlerde "Bitti" ya da "Yarına" bas, soru turunda bir seçenek seç; değişiklikler burada toplanır, tek tuşla uygulanır.</div>`;
  }

  // ——— Takvim (Google Calendar, yalnızca okuma: bugün + yarın)
  const calState = { phase:"idle", events:null, err:"", storedAt:null };
  function calErr(e){
    switch(e && e.code){
      case "needs_reauth": return "Google Takvim bağlantısının süresi dolmuş. claude.ai → Ayarlar → Bağlayıcılar'dan yeniden bağla.";
      case "server_not_connected": case "selection_required": return "Google Takvim bağlı değil. claude.ai → Ayarlar → Bağlayıcılar'dan bağla.";
      case "not_in_manifest": case "consent_required": case "not_granted": return "Bu panelin takvimi okumasına izin verilmedi. Sayfanın İzinler menüsünden açabilirsin.";
      default: return `Takvim okunamadı (${(e&&e.code)||"hata"}).`;
    }
  }
  function onCal(ev){
    if(ev.type==="data"){ const pl = payloadOf(ev.result); calState.events = (pl && Array.isArray(pl.events)) ? pl.events.filter(x=>x.status!=="cancelled") : []; calState.phase="ok"; calState.err=""; }
    else { calState.phase="err"; calState.err = calErr(ev.error); }
    renderToday(derive());
  }
  const evDay = e => e.start && (e.start.date || dayOf(e.start.dateTime));
  const evTime = e => e.start && e.start.dateTime ? `${hm(e.start.dateTime)}–${e.end&&e.end.dateTime?hm(e.end.dateTime):""}` : "Tüm gün";
  function calRows(){
    if(calState.phase==="idle") return `<div class="empty">Takvim okunuyor…</div>`;
    if(calState.phase==="err" && !calState.events) return `<div class="empty err">${esc(calState.err)}</div>`;
    const ev = calState.events||[]; const days=[TODAY, addDays(TODAY,1)];
    return days.map(d=>{ const list = ev.filter(e=>evDay(e)===d);
      return `<div class="cal-d"><div class="label">${d===TODAY?"Bugün":"Yarın"} · ${fmtDay(d)}</div>${list.length ? list.map(e=>`<a class="cal-e" href="${esc(safeUrl(e.htmlLink)||"#")}" target="_blank" rel="noopener"><span class="mono">${esc(evTime(e))}</span><span>${esc(String(e.summary||"Başlıksız").slice(0,120))}</span></a>`).join("") : `<div class="none">Etkinlik yok</div>`}</div>`; }).join("");
  }
  const calLines = d => (calState.events||[]).filter(e=>evDay(e)===d).map(e=>`${evTime(e)} ${String(e.summary||"").slice(0,90)}`);

  // ——— Bugün termini olan / geciken işler
  function dueTasks(D){ return sortTasks((D.tasks||[]).filter(t=>t.c.day && t.c.day<=TODAY)); }
  function inBk(t, field, value){ return BK.items.find(x=>x.id===idOf(t.r.url) && x.field===field && x.status!=="ok" && (value==null || x.value===value)); }
  function renderDue(D){
    const box=$("tdue"); if(!box || !D.tasks) return;
    const ts = dueTasks(D); $("m-due").textContent = ts.length ? `${ts.length} iş · ${ts.filter(t=>t.c.late).length} geciken` : "";
    box.innerHTML = ts.length ? ts.slice(0,30).map(t=>{ const id=idOf(t.r.url), d1=inBk(t,"Durum","Tamamlandı"), d2=inBk(t,"Termin",addDays(TODAY,1));
      return `<div class="due"><span class="dot ${tStatus(t.c)}"></span><button class="tt" type="button" data-task="${esc(id)}">${withCode(t.r["Görev"], t.r["Task ID"])}</button>
        <span class="dm">${esc([t.c.late?`${t.c.over} gün gecikti`:"bugün", t.r.Durum, t.r["Öncelik"]||"", ownersText(t,D)].filter(Boolean).join(" · "))}</span>
        <span class="db"><button class="chip" type="button" data-due="done" data-id="${esc(id)}" aria-pressed="${!!d1}">Bitti</button><button class="chip" type="button" data-due="tmr" data-id="${esc(id)}" aria-pressed="${!!d2}">Yarına</button></span></div>`; }).join("")
      : `<div class="empty">Bugün termini olan ya da geciken iş yok.</div>`;
  }

  // ——— Sabah brifingi (Claude)
  const BR = { phase:"idle", text:"", err:"" };
  try{ BR.text = store.get("tp-brief-"+TODAY) || ""; }catch{}
  let brCtl=null;
  function dayContext(D){
    const C = D.projects ? collect(D) : {soon:[],over:[],sum:0};
    const due = dueTasks(D).slice(0,25).map(t=>`${t.r["Task ID"]||""} ${String(t.r["Görev"]||"").slice(0,90)} · ${t.r.Durum} · ${t.r["Öncelik"]||""} · ${t.c.late?t.c.over+" gün gecikti":"bugün"} · ${ownersText(t,D)}`);
    const moves = moveList(D).slice(0,10).map(x=>plain(x.html));
    const waitQ = queueItems().filter(x=>x.k==="Bekliyor").length;
    return { bugun:TODAY, takvim_bugun:calLines(TODAY), takvim_yarin:calLines(addDays(TODAY,1)), hamleler:moves, termini_gelen_isler:due,
      tahsilat_30_gun:C.soon.map(x=>`${String(x.p.Proje).split(/\s·\s/)[0]} ${x.m.amt} · vade ${fmtDay(x.m.due)}`), vadesi_gecen_tahsilat:C.over.map(x=>`${String(x.p.Proje).split(/\s·\s/)[0]} ${x.m.amt} · vade ${fmtDay(x.m.due)}`),
      onay_bekleyen_karar:waitQ, buzdolabi:(D.ice||[]).length, panel_gunlugu_bugun:todayLog().map(l=>`${l.t} ${l.text}`).slice(-30) };
  }
  async function runBrief(){
    if(!sampleRef) return; const D=derive(); if(!D.tasks){ BR.err="Görevler henüz okunmadı."; renderToday(D); return; }
    brCtl=new AbortController(); BR.phase="thinking"; BR.err=""; BR.text=""; renderToday(D);
    const prompt = `Sen Treera'nın kurucusu İnceleyen'in operasyon asistanısın. Aşağıdaki canlı veriden İnceleyen'e SABAH BRİFİNGİ yaz. Türkçe, kısa, net, samimi.
Biçim (başka hiçbir şey yazma):
☀️ <tek cümle: günün durumu>
⛔ <varsa söz/vade/tahsilat riski, yoksa "temiz">
🎯 1) … 2) … 3) …   (bugünün en önemli 3 işi; işin adı + kod parantezde)
📅 <takvim: saatli kritik 1–2 satır>
⏳ <onay bekleyen karar sayısı ve öneri>
💡 <tek cümlelik öneri: neyi devret/ertele/Claude'a bırak>
Kurallar: uydurma yok, veride olmayanı yazma; telefon/mail/adres yazma; en fazla 8 satır.
VERİ: ${JSON.stringify(dayContext(D))}`;
    try{ await sampleRef(prompt, { signal:brCtl.signal, cache:false, onText:({text})=>{ BR.text=text; const el=$("brief-text"); if(el) el.textContent=text; } }); BR.phase="idle"; store.set("tp-brief-"+TODAY, BR.text); }
    catch(e){ BR.phase="idle"; BR.err=sampleErr(e); if(e && e.text) BR.text=String(e.text); }
    renderToday(derive());
  }
  function renderBrief(){
    const box=$("brief"); if(!box) return;
    if(sampleOff || !sampleRef){ box.innerHTML=`<div class="empty" style="padding-inline:0">${sampleOff?"Bu görünümde asistan kullanılamıyor.":"Asistan hazırlanıyor…"}</div>`; return; }
    const busy = BR.phase==="thinking";
    box.innerHTML = `${BR.text?`<div class="brief" id="brief-text">${esc(BR.text)}</div>`:(busy?`<div class="brief" id="brief-text">Düşünüyor…</div>`:`<p class="label" style="margin:0;text-transform:none;letter-spacing:.02em">Takvim, termini gelen işler, tahsilat ve onay kuyruğundan günün özetini çıkarır.</p>`)}
      ${BR.err?`<div class="confirm bad"><p>${esc(BR.err)}</p></div>`:""}
      <div class="acts"><button class="tbtn primary" type="button" data-br="go" ${busy?"disabled":""}>${busy?"Hazırlanıyor…":BR.text?"Brifingi yenile":"Brifingi hazırla"}</button>${busy?`<button class="tbtn" type="button" data-br="stop">Durdur</button>`:""}</div>`;
  }

  // ——— F2 · Soru turu: Claude bloke/eksik işleri en fazla 5 kısa soruyla çözer; cevaplar sepete düşer
  const QZ = { phase:"idle", qs:[], err:"" }; let qzCtl=null;
  function quizContext(D){
    const cand = (D.tasks||[]).filter(t=>t.c.block || t.c.late || t.c.review || isYes(t.r["Müşteride Bekliyor"]) || (["P0","P1"].includes(t.r["Öncelik"]) && !t.c.day));
    const tasks = sortTasks(cand).slice(0,40).map(t=>({ kod:t.r["Task ID"]||"", gorev:String(t.r["Görev"]||"").slice(0,110), durum:t.r.Durum, oncelik:t.r["Öncelik"]||"", termin:t.c.day||"", gecikme:t.c.over||0, bloker:redact(String(t.r.Bloker||"")).slice(0,180), sorumlu:ownersText(t,D) }));
    const pidx = projIndex(D);
    const projs = (custList(D)||[]).filter(x=>pidx[String(x.p.Prefix||"").toUpperCase()] && (x.m.cls==="crit" || D.gapOf(x.p))).slice(0,8).map(x=>({ hedef:`proje:${x.p.Prefix}`, proje:String(x.p.Proje).split(/\s·\s/)[0], sozlesme:x.p["Sözleşme"], odeme:x.p["Ödeme"], vade:x.m.due||"", sonraki_adim:redact(String(x.p["Sonraki Adım"]||"")).slice(0,240) }));
    return { tasks, projs };
  }
  async function runQuiz(){
    if(!sampleRef) return; const D=derive(); if(!D.tasks) return;
    const ctx = quizContext(D); if(!ctx.tasks.length && !ctx.projs.length){ QZ.qs=[]; QZ.err="Sorulacak bir şey yok: bloke, geciken ya da onay bekleyen iş bulunmuyor."; renderToday(D); return; }
    qzCtl=new AbortController(); QZ.phase="thinking"; QZ.err=""; QZ.qs.forEach((_,i)=>bkDropSrc(`Soru ${i+1}`)); QZ.qs=[]; renderToday(D);
    const prompt = `Sen Treera'nın kurucusu İnceleyen'in operasyon asistanısın. Bugün ${TODAY}. Aşağıdaki bloke, geciken ya da karar bekleyen işleri çözmek için İnceleyen'e EN FAZLA 5 kısa soru sor. Her soru tek konu; 2–4 net seçenek; her seçenek Notion'da ne değişeceğini söylesin.
Kurallar: uydurma yok. Telefon/mail/adres yazma. Hedef yalnızca listedeki görev kodları ya da "proje:<KOD>". Alanlar: görevde "Durum" (${TASK_STATES.join(", ")}), "Termin" (YYYY-MM-DD), "Öncelik" (P0–P3), "Bloker" (tam yeni metin, kısa); projede "Sonraki Adım" (tam yeni metin). Para, sözleşme ve takvimle ilgili seçeneklerde yalnızca Bloker/Sonraki Adım metnini güncelle. Önce para ve yasal, sonra müşteri, sonra ekip, sonra iç işler.
GÖREVLER: ${JSON.stringify(ctx.tasks)}
PROJELER: ${JSON.stringify(ctx.projs)}
Yalnızca şu JSON'u döndür:
{"sorular":[{"soru":"kısa soru","baglam":"tek satır: neden soruyorum","secenekler":[{"etiket":"kısa cevap","degisiklikler":[{"hedef":"KOD ya da proje:KOD","alan":"Durum|Termin|Öncelik|Bloker|Sonraki Adım","deger":"yeni değer","neden":"tek cümle"}]}]}]}`;
    try{
      const out = await sampleRef.json(prompt, { signal:qzCtl.signal });
      const D2 = derive();
      QZ.qs = (Array.isArray(out && out.sorular) ? out.sorular : []).slice(0,5).map(q=>({ soru:String(q.soru||"").slice(0,240), baglam:String(q.baglam||"").slice(0,240), chosen:-1,
        secenekler:(Array.isArray(q.secenekler)?q.secenekler:[]).slice(0,4).map(o=>({ etiket:String(o.etiket||"").slice(0,80), items:(Array.isArray(o.degisiklikler)?o.degisiklikler:[]).slice(0,6).map(c=>buildItem(c, D2, null)).filter(Boolean) })).filter(o=>o.etiket) })).filter(q=>q.soru && q.secenekler.length);
      if(!QZ.qs.length) QZ.err="Claude soru üretmedi; şu an karar gerektiren bir şey görmüyor.";
    }catch(e){ QZ.err=sampleErr(e); }
    QZ.phase="idle"; renderToday(derive());
  }
  function chooseQuiz(qi, oi){
    const q = QZ.qs[qi]; if(!q) return; const src=`Soru ${qi+1}`;
    bkDropSrc(src); q.chosen = oi;
    if(oi>=0) (q.secenekler[oi]||{items:[]}).items.forEach(x=>bkAdd({...x, status:undefined, statusText:undefined, on:true}, src));
    renderToday(derive());
  }
  function renderQuiz(){
    const box=$("quiz"); if(!box) return;
    if(sampleOff || !sampleRef){ box.innerHTML=`<div class="empty" style="padding-inline:0">${sampleOff?"Bu görünümde asistan kullanılamıyor.":"Asistan hazırlanıyor…"}</div>`; return; }
    const busy = QZ.phase==="thinking";
    box.innerHTML = `${QZ.qs.length?`<div class="qz">${QZ.qs.map((q,qi)=>`<div class="qzc"><div class="qzq"><span class="code">${qi+1}</span> ${esc(q.soru)}</div>${q.baglam?`<div class="pw">${esc(q.baglam)}</div>`:""}
        <div class="chips">${q.secenekler.map((o,oi)=>`<button class="chip" type="button" data-qz="${qi}:${oi}" aria-pressed="${q.chosen===oi}">${esc(o.etiket)}${o.items.length?`<span class="c">${o.items.length} değişiklik</span>`:""}</button>`).join("")}<button class="chip" type="button" data-qz="${qi}:-2" aria-pressed="${q.chosen===-2}">Atla</button></div></div>`).join("")}</div>`:""}
      ${QZ.err?`<div class="confirm ${QZ.qs.length?"bad":""}"><p>${esc(QZ.err)}</p></div>`:""}
      <div class="acts"><button class="tbtn ${QZ.qs.length?"":"primary"}" type="button" data-qzgo="1" ${busy?"disabled":""}>${busy?"Sorular hazırlanıyor…":QZ.qs.length?"Yeni soru turu":"Soru turunu başlat"}</button>${busy?`<button class="tbtn" type="button" data-qzstop="1">Durdur</button>`:""}<span class="label" style="text-transform:none;letter-spacing:.02em">Seçtiğin cevaplar sepete düşer; "Uygula"ya basmadan hiçbir şey yazılmaz.</span></div>`;
  }

  // ——— F5 · Günü kapat: özet + yarının 3 işi → Onay Kuyruğu'na "Gün kapanışı" kalemi (Ana Sistem sabah okur)
  const CL = { phase:"idle", ozet:"", yarin:[], err:"", saved:false, msg:"" }; let clCtl=null;
  try{ const s = JSON.parse(store.get("tp-close-"+TODAY)||"null"); if(s){ Object.assign(CL, s); } }catch{}
  async function runClose(){
    if(!sampleRef) return; const D=derive(); if(!D.tasks) return;
    clCtl=new AbortController(); CL.phase="thinking"; CL.err=""; CL.saved=false; CL.msg=""; bkDropSrc("Kapanış"); renderToday(D);
    const ctx = dayContext(D); ctx.takvim_yarin = calLines(addDays(TODAY,1));
    const prompt = `Sen Treera'nın kurucusu İnceleyen'in operasyon asistanısın. Bugün ${TODAY}. Günün kapanışını hazırla.
Kurallar: uydurma yok; yalnızca verideki bilgiyi kullan. Telefon/mail/adres yazma. Bugün termini olup kapanmamış işler için gerçekçi yeni termin öner (YYYY-MM-DD, hafta sonuna atma), yalnızca listedeki kodlarla. Öneri alanları: "Termin", "Durum" (${TASK_STATES.join(", ")}), "Bloker".
VERİ: ${JSON.stringify(ctx)}
Yalnızca şu JSON'u döndür:
{"ozet":"en fazla 5 satır: bugün ne bitti, ne kaydı, risk","yarin":["yarının 1. işi (ad + kod)","2.","3."],"oneriler":[{"hedef":"KOD","alan":"Termin|Durum|Bloker","deger":"…","neden":"tek cümle"}]}`;
    try{
      const out = await sampleRef.json(prompt, { signal:clCtl.signal });
      CL.ozet = redact(String(out && out.ozet || "")).trim().slice(0,1200);
      CL.yarin = (Array.isArray(out && out.yarin) ? out.yarin : []).slice(0,3).map(s=>redact(String(s)).slice(0,160));
      const D2 = derive(); (Array.isArray(out && out.oneriler) ? out.oneriler : []).slice(0,10).map(c=>buildItem(c, D2, null)).filter(Boolean).forEach(x=>bkAdd(x, "Kapanış"));
    }catch(e){ CL.err=sampleErr(e); }
    CL.phase="idle"; store.set("tp-close-"+TODAY, JSON.stringify({ozet:CL.ozet, yarin:CL.yarin, saved:CL.saved})); renderToday(derive());
  }
  async function saveClose(){
    if(!mcpRef || !CL.ozet) return;
    CL.phase="saving"; CL.msg=""; renderToday(derive());
    const not = `${CL.ozet}\nYarın: ${CL.yarin.map((s,i)=>`${i+1}) ${s}`).join(" ")}\nPanelden bugün yapılan değişiklik: ${todayLog().length}`;
    try{
      await mcpRef.callTool(SERVER, "notion-create-pages", { parent:{ type:"data_source_id", data_source_id:DS_QUEUE_ID }, pages:[{ properties:{
        "Kalem":`Gün kapanışı · ${fmtDay(TODAY)}`, "Tür":"Sistem Önerisi", "Gönderen":"Claude", "Karar":"Onay", "Seviye":"L1",
        "date:Geldiği Tarih:start":TODAY, "date:Geldiği Tarih:is_datetime":0, "date:Karar Tarihi:start":TODAY, "date:Karar Tarihi:is_datetime":0,
        "Not":not.slice(0,1900), "Kaynak":"Panel · Günü kapat", "Uygulandı":"__NO__" } }] });
      CL.saved=true; CL.msg="Kapanış Onay Kuyruğu'na yazıldı. Ana Sistem sabah 06:45'te okur, yarının işlerini rapora alır ve kalemi uygulandı yapar.";
      logAct("Gün kapanışı Onay Kuyruğu'na yazıldı");
      try{ await mcpRef.invalidate(SERVER); }catch{}
    }catch(e){ CL.msg=writeErr(e); }
    CL.phase="idle"; store.set("tp-close-"+TODAY, JSON.stringify({ozet:CL.ozet, yarin:CL.yarin, saved:CL.saved})); renderToday(derive());
  }
  function renderClose(){
    const box=$("close"); if(!box) return;
    if(sampleOff || !sampleRef){ box.innerHTML=`<div class="empty" style="padding-inline:0">${sampleOff?"Bu görünümde asistan kullanılamıyor.":"Asistan hazırlanıyor…"}</div>`; return; }
    const busy = CL.phase==="thinking"||CL.phase==="saving", log=todayLog();
    box.innerHTML = `<p class="label" style="margin:0;text-transform:none;letter-spacing:.02em">Panelden bugün ${log.length} değişiklik yapıldı.${log.length?` Son: ${esc(log[log.length-1].t)} ${esc(log[log.length-1].text)}`:""}</p>
      ${CL.ozet?`<div class="brief">${esc(CL.ozet)}${CL.yarin.length?`\n\nYarın:\n${CL.yarin.map((s,i)=>`${i+1}) ${esc(s)}`).join("\n")}`:""}</div>`:""}
      ${CL.err?`<div class="confirm bad"><p>${esc(CL.err)}</p></div>`:""}
      ${CL.msg?`<div class="confirm ${CL.saved?"good":"bad"}"><p>${esc(CL.msg)}</p></div>`:""}
      <div class="acts"><button class="tbtn ${CL.ozet?"":"primary"}" type="button" data-cl="go" ${busy?"disabled":""}>${CL.phase==="thinking"?"Hazırlanıyor…":CL.ozet?"Yeniden hazırla":"Günü kapat"}</button>
        ${CL.ozet&&!CL.saved?`<button class="tbtn primary" type="button" data-cl="save" ${busy?"disabled":""}>${CL.phase==="saving"?"Yazılıyor…":"Kapanışı kaydet"}</button>`:""}
        ${CL.phase==="thinking"?`<button class="tbtn" type="button" data-cl="stop">Durdur</button>`:""}</div>
      ${CL.ozet&&!CL.saved?`<p class="label" style="margin:0;text-transform:none;letter-spacing:.02em">Kaydet, özeti ve yarının 3 işini Onay Kuyruğu'na "Gün kapanışı" kalemi olarak yazar. Termin önerileri sepete düştü.</p>`:""}`;
  }

  function renderOpsFocus(D){
    const title=$("ops-focus-title"),meta=$("ops-focus-meta"),code=$("ops-focus-code"),badge=$("ops-focus-state"),button=$("ops-focus-action");
    if(!title||!meta||!code||!badge||!button)return;
    const days=(D.tasks||[]).filter(t=>t.c.day&&t.c.day<=TODAY);
    const priority=t=>t.c.block?0:t.c.late?1:t.c.review?2:3;
    const focus=days.sort((a,b)=>priority(a)-priority(b)||a.c.day.localeCompare(b.c.day)||String(a.r["Task ID"]).localeCompare(String(b.r["Task ID"])))[0];
    const id=focus?idOf(focus.r.url):"";
    badge.hidden=!focus;button.hidden=!id;
    code.textContent=focus?.r["Task ID"]||"";code.hidden=!code.textContent;
    if(id)button.dataset.task=id;else delete button.dataset.task;
    if(!focus){
      title.textContent=D.tasks?"Bugüne ait açık iş yok":"Görevler okunuyor…";
      meta.textContent=D.tasks?"Takvim ve bekleyen kararlar aşağıda.":"";
      return;
    }
    title.textContent=focus.r["Görev"]||"Sıradaki görev";
    badge.textContent=tWord(focus);
    badge.className="ops-state "+(focus.c.block||focus.c.late?"crit":focus.c.review?"attn":"neutral");
    meta.textContent=[focus.c.day?"Termin "+fmtDay(focus.c.day):"",ownersText(focus,D)].filter(Boolean).join(" · ");
  }

  // ——— Bugün sekmesi
  function renderToday(D){
    if(!$("view-bugun")) return;
    const ae=document.activeElement; if(ae && ae.closest && ae.closest("#view-bugun") && ae.tagName==="TEXTAREA") return;
    renderOpsFocus(D);renderBrief(); $("cal").innerHTML = calRows(); renderDue(D); renderQuiz(); renderBasket(); renderClose();
    const tm=$("tmoves"); if(tm && D.tasks){ const all=moveList(D); tm.innerHTML = all.length ? all.slice(0,6).map(x=>x.html).join("") + (all.length>6?`<button class="mv-more" type="button" data-open="moves">+${all.length-6} hamle daha</button>`:"") : `<div class="empty">Acil hamle yok.</div>`; }
    const w = queueItems().filter(x=>x.k==="Bekliyor").length, qb=$("t-queue");
    if(qb) qb.innerHTML = state.queue ? (w ? `<button class="mv" type="button" data-tab-go="onay"><span class="dot ${w>3?"crit":"attn"}"></span><span class="tt">Onayını bekleyen ${w} karar</span><span class="go">Onay masası</span><span class="why">Hedef: 1 gün içinde karar</span></button>` : `<div class="empty">Onayını bekleyen karar yok.</div>`) : "";
    const tn=$("tab-t"); if(tn) tn.textContent = D.tasks ? dueTasks(D).length : "–";
  }
  document.addEventListener("click", e=>{
    const t=e.target;
    const tg=t.closest("[data-tab-go]"); if(tg){ showTab(tg.dataset.tabGo); window.scrollTo(0,0); return; }
    const br=t.closest("[data-br]"); if(br){ if(br.dataset.br==="go") runBrief(); else brCtl && brCtl.abort(); return; }
    const du=t.closest("[data-due]"); if(du){ const D=derive(); const tk=(D.tasks||[]).find(x=>idOf(x.r.url)===du.dataset.id); if(!tk) return;
      const field = du.dataset.due==="done" ? "Durum" : "Termin", ex = inBk(tk, field, field==="Durum" ? "Tamamlandı" : addDays(TODAY,1));
      if(ex){ BK.items = BK.items.filter(y=>y!==ex); renderToday(D); return; }
      bkAdd(du.dataset.due==="done" ? taskItemOf(tk,"Durum","Tamamlandı","Bugün bitti") : taskItemOf(tk,"Termin",addDays(TODAY,1),"Yarına alındı"), "Bugün"); return; }
    const qz=t.closest("[data-qz]"); if(qz){ const [qi,oi]=qz.dataset.qz.split(":").map(Number); const q=QZ.qs[qi]; chooseQuiz(qi, q && q.chosen===oi ? -1 : oi); return; }
    if(t.closest("[data-qzgo]")){ runQuiz(); return; } if(t.closest("[data-qzstop]")){ qzCtl && qzCtl.abort(); return; }
    const bka=t.closest("[data-bka]"); if(bka){ if(bka.dataset.bka==="clear"){ BK.items=[]; QZ.qs.forEach(q=>q.chosen=-1); renderToday(derive()); }
      else { (async()=>{ BK.phase="applying"; renderToday(derive()); await applyItems(BK.items.filter(x=>x.on && x.status!=="ok"), ()=>renderBasket()); BK.phase="idle"; renderToday(derive()); })(); } return; }
    const cl=t.closest("[data-cl]"); if(cl){ const k=cl.dataset.cl; if(k==="go") runClose(); else if(k==="save") saveClose(); else clCtl && clCtl.abort(); return; }
  });
  document.addEventListener("change", e=>{ const cb=e.target.closest && e.target.closest("[data-bk]"); if(cb){ const x=BK.items[+cb.dataset.bk]; if(x) x.on=cb.checked; renderBasket(); } });

  // ——— F3 · Yeni görev (proje kartında): kod otomatik (öneki + son numara + 1), onayla oluşturulur
  const NT = {};
  async function nextCode(prefix){
    if(!prefix) return "";
    const re = new RegExp("^"+prefix.replace(/[^A-Za-z0-9]/g,"")+"-(\\d+)$","i"); let max=0, cursor=null;
    for(let i=0;i<12;i++){
      const data = { mode:"view", view_url:TASK_VIEW_ALL, page_size:100 }; if(cursor) data.start_cursor=cursor;
      const pl = payloadOf(await mcpRef.callTool(SERVER, TOOL, { data }, { cache:{ refresh:true, staleTime:0 } }));
      (pl && pl.results || []).forEach(r=>{ const m=String(r["Task ID"]||"").trim().match(re); if(m) max=Math.max(max, +m[1]); });
      if(!(pl && pl.has_more && pl.next_cursor)) break; cursor = pl.next_cursor;
    }
    return `${prefix.toUpperCase()}-${String(max+1).padStart(2,"0")}`;
  }
  function newTaskSection(p, D){
    const id=idOf(p.url); const n = NT[id] ||= { open:false, title:"", pri:"P2", due:"", owner:"", phase:"idle", msg:"", code:"" };
    if(!n.open) return `<div class="ask">${n.phase==="ok"&&n.msg?`<div class="confirm good"><p>${esc(n.msg)}</p></div>`:""}<div><button class="tbtn" type="button" data-nt="open">+ Yeni görev</button></div></div>`;
    const team = (state.team||[]).filter(x=>x.Durum==="Aktif" && x["Tür"]!=="Müşteri Tarafı");
    if(!n.owner){ const er = team.find(x=>/^İnceleyen/.test(String(x.Ad))); n.owner = er ? idOf(er.url) : ""; }
    const busy = n.phase==="saving"||n.phase==="coding";
    const dup = (D.byProj[id]||[]).find(t=>String(t.r["Görev"]||"").trim().toLocaleLowerCase("tr-TR")===n.title.trim().toLocaleLowerCase("tr-TR"));
    return `<div class="ask"><div class="label">Yeni görev · ${esc(String(p.Proje).split(/\s·\s/)[0])}</div>
      <input class="search" data-keep="1" data-ntf="title" placeholder="Görev adı (fiille başla: “Müşteri'den adresi al”)" value="${esc(n.title)}" ${busy||n.phase==="confirm"?"disabled":""}>
      <div class="ntrow"><label class="label">Öncelik<select class="search" data-ntf="pri" ${busy||n.phase==="confirm"?"disabled":""}>${PRIS.map(x=>`<option ${x===n.pri?"selected":""}>${x}</option>`).join("")}</select></label>
        <label class="label">Termin<input class="search" type="date" data-ntf="due" value="${esc(n.due)}" ${busy||n.phase==="confirm"?"disabled":""}></label>
        <label class="label">Sorumlu<select class="search" data-ntf="owner" ${busy||n.phase==="confirm"?"disabled":""}>${team.map(x=>`<option value="${esc(idOf(x.url))}" ${idOf(x.url)===n.owner?"selected":""}>${esc(x.Ad)}</option>`).join("")}</select></label></div>
      ${dup?`<div class="confirm"><p>Bu projede aynı adla açık bir görev var: ${withCode(dup.r["Görev"], dup.r["Task ID"])}. Kopya açmamak için kontrol et.</p></div>`:""}
      ${n.phase==="confirm"?`<div class="confirm" role="alertdialog"><p><b>${esc(n.code||"(kodsuz)")}</b> · ${esc(n.title)} · ${esc(n.pri)} · termin ${esc(n.due?fmtDay(n.due):"yok")} · ${esc((team.find(x=>idOf(x.url)===n.owner)||{}).Ad||"—")}. Görevler tablosuna eklensin mi?</p><div class="acts"><button class="tbtn primary" type="button" data-nt="save">Ekle</button><button class="tbtn" type="button" data-nt="back">Düzenle</button></div></div>`:""}
      ${n.msg?`<div class="confirm ${n.phase==="ok"?"good":"bad"}"><p>${esc(n.msg)}</p></div>`:""}
      ${n.phase!=="confirm"?`<div class="acts"><button class="tbtn primary" type="button" data-nt="ask" ${busy||n.title.trim().length<3?"disabled":""}>${n.phase==="coding"?"Kod hesaplanıyor…":n.phase==="saving"?"Ekleniyor…":"Önizle"}</button><button class="tbtn" type="button" data-nt="close" ${busy?"disabled":""}>Kapat</button></div>`:""}</div>`;
  }
  function bindNewTask(p){
    const id=idOf(p.url), n=NT[id], box=$("sheet-body"); if(!n) return;
    box.querySelectorAll("[data-ntf]").forEach(el=>el.addEventListener(el.tagName==="INPUT"&&el.type!=="date"?"input":"change", ()=>{ n[el.dataset.ntf]=el.value; if(el.dataset.ntf==="title"){ const b=box.querySelector('[data-nt="ask"]'); if(b) b.disabled = n.title.trim().length<3; } }));
    box.querySelectorAll("[data-nt]").forEach(b=>b.addEventListener("click", async ()=>{
      const k=b.dataset.nt;
      if(k==="open"){ n.open=true; n.msg=""; if(n.phase==="ok"){ n.phase="idle"; n.title=""; n.due=""; } }
      else if(k==="close"){ n.open=false; }
      else if(k==="back"){ n.phase="idle"; }
      else if(k==="ask"){ n.phase="coding"; n.msg=""; sheetRefresh&&sheetRefresh(); try{ n.code = await nextCode(String(p.Prefix||"")); n.phase="confirm"; }catch(e){ n.phase="idle"; n.msg="Görev kodu hesaplanamadı: "+writeErr(e); } }
      else if(k==="save"){ n.phase="saving"; sheetRefresh&&sheetRefresh();
        const props = { "Görev":n.title.trim(), "Durum":"Yapılacak", "Öncelik":n.pri, "Proje":[p.url], "Kaynak DB":"Yeni" };
        if(n.code) props["Task ID"]=n.code; if(n.owner) props["Sorumlu"]=[`https://app.notion.com/p/${n.owner}`];
        if(n.due){ props["date:Termin:start"]=n.due; props["date:Termin:is_datetime"]=0; }
        try{ await mcpRef.callTool(SERVER, "notion-create-pages", { parent:{ type:"data_source_id", data_source_id:DS_TASKS_ID }, pages:[{ properties:props }] });
          n.phase="ok"; n.open=false; n.msg=`${n.code||"Görev"} eklendi: ${n.title.trim()}. Liste birkaç saniye içinde yenilenir.`; logAct(`Yeni görev ${n.code} ${n.title.trim()}`);
          try{ await mcpRef.invalidate(SERVER); }catch{}
        }catch(e){ n.phase="idle"; n.msg=writeErr(e); } }
      sheetRefresh&&sheetRefresh(); const f=$("sheet-body").querySelector('[data-ntf="title"]'); if(f && k==="open") f.focus();
    }));
  }

  (async ()=>{
    const use = window.claude && window.claude.use ? window.claude.use.bind(window.claude) : null;
    const [mcp, perms] = use ? await Promise.all([use("mcp").catch(()=>null), use("permissions").catch(()=>null)]) : [null,null];
    permRef = perms;
    if(window.TOS){ try{ await window.TOS.ready; }catch{} if(window.TOS.real!=="yonetici" && window.TOS.role!=="operasyon"){ $("fresh").textContent=""; return; } }
    if(!mcp){
      diag.mcp="yok";
      $("sentence").textContent = "Canlı veri bu görünümde kullanılamıyor.";
      const msg = `<div class="empty">Paneli claude.ai içinde, Notion bağlıyken aç.</div>`;
      ["moves","weekgrid","tiles","qlist","cust","tmoves","tdue","cal"].forEach(id=>{ if($(id)) $(id).innerHTML=msg; });
      $("fresh").textContent="Çevrimdışı"; return;
    }
    mcpRef = mcp; diag.mcp="hazır";
    use("sample").then(s=>{ sampleRef=s; sampleOff=!s; sheetRefresh && sheetRefresh(); renderToday(derive()); }).catch(()=>{ sampleOff=true; renderToday(derive()); });
    try{ mcp.watchTool(CAL, "list_events", { startTime:`${TODAY}T00:00:00`, endTime:`${addDays(TODAY,2)}T00:00:00`, orderBy:"startTime", pageSize:40 }, onCal, { cache:{ staleTime:300000, gcTime:3600000 }, refetchInterval:900000 }); }
    catch(e){ onCal({type:"error", error:{code:(e&&e.code)||"bad_request"}}); }
    checkPerm();
    KEYS.forEach(key=>{
      const slow = key==="sync" || key==="posts";
      try{ mcp.watchTool(SERVER, toolOf(key), Q[key], ev=>onEvent(key,ev), { cache:{ staleTime: slow?300000:60000, gcTime:3600000 }, refetchInterval: slow?900000:300000 }); }
      catch(e){ onEvent(key,{type:"error", error:{code:(e&&e.code)||"bad_request"}}); }
    });
  })();
})();
;
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const root=document.documentElement;
  const IV="0.0.6", TASK_DS="00000000-0000-0000-0000-0000000003e8";
  const ROLES={yonetici:"Yönetici",operasyon:"Operasyon",tasarim:"Tasarım",kapali:"Kapalı"};
  const TABS={yonetici:null,operasyon:["bugun","main","tasarim"],tasarim:["tasarim"],kapali:[]};
  const PEOPLE=[["000000000000000000000000000003fd","Üreten"],["000000000000000000000000000003fe","Ekip üyesi 3"],["000000000000000000000000000003ff","Ekip üyesi 4"],["00000000000000000000000000000400","Ekip üyesi 2"],["00000000000000000000000000000401","Ekip üyesi 5"],["00000000000000000000000000000402","Ekip üyesi 6"],["00000000000000000000000000000403","Ekip üyesi 7"]];
  const BR=[["00000000000000000000000000000404","Örnek Marka"],["00000000000000000000000000000405","Örnek Kafe"],["00000000000000000000000000000406","Örnek Atölye"],["00000000000000000000000000000407","Örnek Stüdyo"]];
  const pName=id=>(PEOPLE.find(p=>p[0]===id)||[])[1]||"";
  const bName=id=>(BR.find(b=>b[0]===id)||[])[1]||"";
  // Ekibe giden kopyada para ve sözleşme izi bırakmamak için
  const PRIV=/tutar|ücret|fatura|ödeme|tahsil|sözleşme|teklif|maaş|komisyon|marj|₺|\bTL\b|\bEUR\b|\bUSD\b/i;
  const T={real:"pending",role:"pending",uid:null,me:null,brands:null,db:null,user:null,map:{},moves:[],myMoves:[],access:[],snapAt:null,lastSnap:{}};
  let resolveReady;const ready=new Promise(r=>resolveReady=r);
  root.dataset.role="pending";

  window.TOS={ready,
    get role(){return T.role},get real(){return T.real},get kisi(){return T.me&&T.me.kisi||null},
    brandOK:id=>T.real==="yonetici"&&T.role==="yonetici"?true:!T.brands||!T.brands.length||T.brands.includes(id),
    snap:readSnap,publishSnap,queueMove,myMoves:()=>T.myMoves.slice(),studioCtx:null,priv:s=>PRIV.test(String(s||""))};

  function setRole(role){
    T.role=role;root.dataset.role=role;root.dataset.vis=role==="yonetici"?"yonetici":"ekip";
    const allowed=TABS[role];const tabs=[...document.querySelectorAll("#tabs [data-tab]")];
    if(allowed&&allowed.length){const cur=tabs.find(b=>b.getAttribute("aria-pressed")==="true");if(!cur||!allowed.includes(cur.dataset.tab)){const t=tabs.find(b=>b.dataset.tab===allowed[0]);if(t)t.click()}}
    const v=$("tos-view");v.dataset.vis=role==="yonetici"?"yonetici":"ekip";v.querySelector(".vis-label").textContent=(T.real==="yonetici"&&role!=="yonetici"?"Önizleme · ":"")+(ROLES[role]||"");
    $("tos-ask").hidden=!["yonetici","operasyon","tasarim"].includes(role);
    const who=$("tos-who");who.hidden=T.real==="yonetici";who.textContent=T.me&&T.me.kisi?`${pName(T.me.kisi)} · ${ROLES[role]||""}`:(ROLES[role]||"");
    window.dispatchEvent(new Event("tos-role"));
  }
  function gate(text,btn){const g=$("tos-gate");g.hidden=!text;$("tos-gate-t").textContent=text||"";const b=$("tos-gate-b");b.hidden=!btn;if(btn)b.textContent=btn}

  async function getDb(){if(T.db)return T.db;try{T.db=await window.claude?.use?.("db")}catch(e){T.db=null}return T.db}
  const snapData=s=>s&&s.exists?s.data():null;

  async function init(){
    let user=null;try{user=await window.claude?.use?.("user")}catch(e){}
    T.user=user;
    const owner=user?await user.isOwner():false;
    if(!user||owner){
      // Sahip ya da claude.ai dışı önizleme: tüm görünüm. Veriler yine açan kişinin kendi Notion izniyle okunur.
      T.real="yonetici";root.dataset.real="yonetici";
      setRole(["yonetici","operasyon","tasarim"].includes(store("tos-preview"))?store("tos-preview"):"yonetici");
      resolveReady();
      if(user)watchOwner();
      return;
    }
    T.real="ekip";root.dataset.real="ekip";
    T.uid=await user.id();
    const db=await getDb();
    if(!T.uid||!db){setRole("kapali");gate("Bu sayfayı claude.ai hesabınla giriş yapmış olarak aç. Giriş yapılmadan ekip görünümü açılmaz.");resolveReady();return}
    let first=true;
    db.doc("roles/map").onSnapshot(s=>{
      T.map=(snapData(s)||{});const me=T.map[T.uid];T.me=me||null;
      if(!me){setRole("kapali");gate("Hoş geldin. Erişimin henüz tanımlanmadı. Aşağıdaki düğmeye bas; İnceleyen rolünü tanımlayınca bu sayfa kendiliğinden açılır.","Erişim iste")}
      else if(me.role==="kapali"||!ROLES[me.role]){setRole("kapali");gate("Bu panelde erişimin şu an kapalı.")}
      else{T.brands=Array.isArray(me.brands)?me.brands:null;gate("");setRole(me.role==="yonetici"?"operasyon":me.role)}
      if(first){first=false;loadMine().finally(resolveReady)}
    },e=>{setRole("kapali");gate("Erişim bilgisi okunamadı ("+(e&&e.code||"hata")+"). Sayfayı yenile.");resolveReady()});
  }
  const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};

  $("tos-gate-b").addEventListener("click",async()=>{
    const b=$("tos-gate-b");b.disabled=true;
    try{await T.db.doc("access/"+T.uid).set({at:new Date().toISOString()});gate("İstek gönderildi. İnceleyen rolünü tanımlayınca bu sayfa açılır; açık bırakabilirsin.")}
    catch(e){gate(e&&["permission_denied","not_granted"].includes(e.code)?"Bu sayfada yalnız görüntüleme iznin var. İnceleyen'den bu sayfa için 'Katkıda bulunan' erişimi iste.":"İstek gönderilemedi ("+(e&&e.code||"hata")+"). Biraz sonra tekrar dene.")}
    finally{b.disabled=false}
  });

  // ——— Ekip kopyası: sahibin Notion okumasından süzülmüş içerik takvimi; Notion'a girmeyen ekip buradan okur
  async function publishSnap(rows,tasks){
    if(T.real!=="yonetici")return;const db=await getDb();if(!db)return;
    const n=new Date(),lo=new Date(n.getFullYear(),n.getMonth()-1,1),hi=new Date(n.getFullYear(),n.getMonth()+3,1);
    const at=new Date().toISOString();
    for(const [id] of BR){
      let list=rows.filter(r=>r.proje===id&&r.d&&r.d>=lo&&r.d<hi).map(r=>({kod:r.kod,ad:r.ad,durum:r.durum,tarih:r.tarih,bitis:r.bitis,format:r.format,platform:r.platform,tema:r.tema,brief:PRIV.test(r.brief)?"":String(r.brief).slice(0,700),caption:String(r.caption).slice(0,2200),link:r.link,gorsel:r.gorsel,url:r.url,gorev:[],erisim:r.erisim,proje:r.proje}));
      let body=JSON.stringify(list);if(body.length>200000){list=list.map(x=>({...x,brief:x.brief.slice(0,200),caption:x.caption.slice(0,600)}));body=JSON.stringify(list)}
      if(T.lastSnap[id]===body)continue;
      try{await db.doc("snap/"+id).set({at,rows:list});T.lastSnap[id]=body}catch(e){}
    }
    const tl=tasks.filter(t=>!PRIV.test(t.ad)).map(t=>({id:t.id,ad:t.ad,durum:t.durum,termin:t.termin||"",kim:t.kim,url:t.url,proje:t.proje,bloker:""}));
    const tb=JSON.stringify(tl);if(T.lastSnap.tasks!==tb){try{await db.doc("snap/tasks").set({at,tasks:tl});T.lastSnap.tasks=tb}catch(e){}}
    T.snapAt=at;
  }
  async function readSnap(){
    const db=await getDb();if(!db)return null;
    try{const docs=await Promise.all([...BR.map(b=>db.doc("snap/"+b[0]).get()),db.doc("snap/tasks").get()]);
      const rows=[];let at="";docs.slice(0,BR.length).forEach(s=>{const d=snapData(s);if(d){(d.rows||[]).forEach(r=>rows.push(r));if(d.at>at)at=d.at}});
      const td=snapData(docs[BR.length])||{};if(!rows.length)return null;
      return{rows,tasks:td.tasks||[],at,when:new Date(at).toLocaleString("tr-TR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}}
    catch(e){return null}
  }

  // ——— Hareket kuyruğu: ekip tıklar, İnceleyen onaylar, panel Notion'a işler
  async function loadMine(){try{const d=snapData(await T.db.doc("moves/"+T.uid).get());T.myMoves=(d&&d.items)||[]}catch(e){T.myMoves=[]}}
  async function queueMove(item){
    if(T.real==="yonetici")throw{code:"owner"};
    const ref=T.db.doc("moves/"+T.uid);const d=snapData(await ref.get());const items=((d&&d.items)||[]).slice(-49);
    const it={...item,id:Math.random().toString(36).slice(2,10),at:new Date().toISOString(),kisi:T.me&&T.me.kisi||""};
    items.push(it);await ref.set({items});T.myMoves=items;return it;
  }
  function watchOwner(){
    getDb().then(db=>{if(!db)return;
      db.collection("moves").onSnapshot(s=>{T.moves=[];s.docs.forEach(d=>{const b=d.data()||{};(b.items||[]).forEach(it=>T.moves.push({...it,uid:d.id}))});T.moves.sort((a,b)=>a.at<b.at?-1:1);badge();if(sheet==="team")renderTeam()},()=>{});
      db.collection("access").onSnapshot(s=>{T.access=s.docs.map(d=>({uid:d.id,at:(d.data()||{}).at||""}));badge();if(sheet==="team")renderTeam()},()=>{});
      db.doc("roles/map").onSnapshot(s=>{T.map=snapData(s)||{};badge();if(sheet==="team")renderTeam()},()=>{});
      db.doc("snap/tasks").get().then(s=>{const d=snapData(s);if(d)T.snapAt=d.at}).catch(()=>{});
    });
  }
  function badge(){const waiting=T.access.filter(a=>!T.map[a.uid]).length,n=T.moves.length+waiting;$("tos-team").innerHTML=`Ekip${n?`<span class="tos-n">${n}</span>`:""}`}

  // ——— Yan panel
  let sheet=null,last=null;
  function openSheet(kind,e,t){if($("tos-sheet").hidden)last=document.activeElement;sheet=kind;$("tos-sh-e").textContent=e;$("tos-sh-t").textContent=t;$("tos-sheet").hidden=false;$("tos-scrim").hidden=false;$("tos-sh-x").focus()}
  function closeSheet(){sheet=null;$("tos-sheet").hidden=true;$("tos-scrim").hidden=true;if(last&&last.focus&&document.contains(last))last.focus()}
  $("tos-sh-x").onclick=closeSheet;$("tos-scrim").onclick=closeSheet;
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&sheet)closeSheet()});

  // Ekip yönetimi (yalnız sahip)
  const pend={};let names={};
  async function resolveNames(ids){if(!T.user||!ids.length)return;try{const p=await T.user.profiles(ids);ids.forEach(id=>{if(p[id]&&p[id].name)names[id]=p[id].name})}catch(e){}}
  async function renderTeam(){
    const ids=[...new Set([...T.access.map(a=>a.uid),...Object.keys(T.map),...T.moves.map(m=>m.uid)])];
    const unknown=ids.filter(id=>!(id in names));if(unknown.length){unknown.forEach(id=>names[id]=names[id]||"");resolveNames(unknown).then(()=>{if(sheet==="team")renderTeam()})}
    const nm=id=>names[id]||("Adı görünmeyen kişi · "+id.slice(-4));
    const people=ids.map(id=>{const m=T.map[id]||{};const p=pend[id]||(pend[id]={role:m.role||"",kisi:m.kisi||"",brands:Array.isArray(m.brands)?m.brands.slice():[],msg:"",cls:""});return{id,m,p}});
    const peopleHtml=people.length?people.map(({id,m,p})=>`<div class="tos-row" data-u="${esc(id)}"><div class="h"><span>${esc(nm(id))}</span><span class="m">${m.role?"Rol · "+esc(ROLES[m.role]||m.role):"Erişim istiyor"}</span></div>
      <div class="tos-grid"><label class="label">Rol<select class="search" data-f="role"><option value="">Seç</option>${["operasyon","tasarim","kapali"].map(r=>`<option value="${r}"${p.role===r?" selected":""}>${ROLES[r]}</option>`).join("")}</select></label>
      <label class="label">Notion kişisi<select class="search" data-f="kisi"><option value="">Seç</option>${PEOPLE.map(x=>`<option value="${x[0]}"${p.kisi===x[0]?" selected":""}>${esc(x[1])}</option>`).join("")}</select></label></div>
      <div class="tos-br"><span class="label">Markalar</span>${BR.map(b=>`<label><input type="checkbox" data-b="${b[0]}"${p.brands.includes(b[0])?" checked":""}>${esc(b[1])}</label>`).join("")}<span class="m">Hiçbiri seçilmezse hepsi</span></div>
      <div class="acts"><button class="tbtn primary" type="button" data-save>Kaydet</button>${p.msg?`<p class="tos-msg ${p.cls}">${esc(p.msg)}</p>`:""}</div></div>`).join(""):`<p class="empty" style="padding-inline:0">Henüz kimse erişim istemedi.</p>`;
    const mv=T.moves.length?T.moves.map(x=>`<div class="tos-row" data-mv="${esc(x.uid)}:${esc(x.id)}"><div class="h"><span>${x.t==="durum"?`${esc(x.kod||"")} · Durum → <b>${esc(x.durum)}</b>${x.link?" · link var":""}`:`Not · ${esc(bName(x.brand)||"genel")}`}</span><span class="m">${esc(pName(x.kisi)||nm(x.uid))} · ${esc(new Date(x.at).toLocaleString("tr-TR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}))}</span></div>
      ${x.t==="not"?`<p class="tos-q">${esc(x.text)}</p>`:x.ad?`<p class="tos-q">${esc(x.ad)}</p>`:""}${x.link?`<a class="open" href="${esc(/^https:\/\//.test(x.link)?x.link:"#")}" target="_blank" rel="noopener">Linki aç ↗</a>`:""}
      <div class="acts"><button class="tbtn primary" type="button" data-apply>${x.t==="durum"?"Notion'a işle":"Görev aç"}</button><button class="tbtn" type="button" data-drop>Sil</button>${x._msg?`<p class="tos-msg ${x._cls||""}">${esc(x._msg)}</p>`:""}</div></div>`).join(""):`<p class="empty" style="padding-inline:0">Bekleyen hareket yok.</p>`;
    const snapTxt=T.snapAt?new Date(T.snapAt).toLocaleString("tr-TR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):"henüz yok";
    $("tos-sh-b").innerHTML=`<div><div class="label">Ekipten gelen hareketler · ${T.moves.length}</div>${mv}</div>
      <div><div class="label">Kişiler ve roller</div>${peopleHtml}</div>
      <div><div class="label">Ekip kopyası</div><p class="tos-q">Notion'a girmeyen ekip İçerik Takvimi'ni bu kopyadan görür. Tasarım stüdyosunu her açtığında kendiliğinden güncellenir. Son: ${esc(snapTxt)}</p><div class="acts"><button class="tbtn" type="button" id="tos-snapnow">Şimdi güncelle</button></div></div>
      <div><div class="label">Ekibi ekleme</div><ol class="tos-steps"><li>Sağ üstteki Paylaş menüsünden kişiyi e-postasıyla ekle; seviye: Katkıda bulunan (Contributor). Düzenleyici verme.</li><li>Kişi paneli açıp "Erişim iste"ye basar; burada adı görünür.</li><li>Rolünü, Notion kişisini ve markalarını seçip Kaydet. Sayfa onda kendiliğinden açılır.</li></ol></div>`;
    const body=$("tos-sh-b");
    body.querySelectorAll("[data-u]").forEach(row=>{const id=row.dataset.u,p=pend[id];
      row.querySelectorAll("select[data-f]").forEach(s=>s.onchange=()=>{p[s.dataset.f]=s.value});
      row.querySelectorAll("input[data-b]").forEach(c=>c.onchange=()=>{p.brands=[...row.querySelectorAll("input[data-b]:checked")].map(x=>x.dataset.b)});
      row.querySelector("[data-save]").onclick=async e=>{if(!p.role){p.msg="Önce rol seç.";p.cls="err";renderTeam();return}e.target.disabled=true;
        try{const db=await getDb();const map={...T.map,[id]:{role:p.role,kisi:p.kisi||"",brands:p.brands}};await db.doc("roles/map").set(map);T.map=map;p.msg="Kaydedildi. Kişinin sayfası kendiliğinden güncellenir.";p.cls="ok"}
        catch(err){p.msg="Kaydedilemedi ("+(err&&err.code||"hata")+").";p.cls="err"}renderTeam()}});
    body.querySelectorAll("[data-mv]").forEach(row=>{const [uid,mid]=row.dataset.mv.split(":");const x=T.moves.find(m=>m.uid===uid&&m.id===mid);if(!x)return;
      row.querySelector("[data-apply]").onclick=e=>{e.target.disabled=true;applyMove(x)};
      row.querySelector("[data-drop]").onclick=e=>{e.target.disabled=true;dropMove(x)}});
    const sn=$("tos-snapnow");if(sn)sn.onclick=()=>{sn.disabled=true;sn.textContent="Güncelleniyor…";window.dispatchEvent(new Event("tos-snap"))};
  }
  async function dropMove(x){try{const db=await getDb();const ref=db.doc("moves/"+x.uid);const d=snapData(await ref.get())||{};await ref.set({items:(d.items||[]).filter(i=>i.id!==x.id)})}catch(e){x._msg="Silinemedi ("+(e&&e.code||"hata")+").";x._cls="err";renderTeam()}}
  async function applyMove(x){
    let mcp=null;try{mcp=await window.claude.use("mcp")}catch(e){}
    if(!mcp){x._msg="Notion bağlantısı yok; işlenemedi.";x._cls="err";renderTeam();return}
    try{
      if(x.t==="durum"){const props={"Durum":x.durum};if(x.link&&/^https:\/\//.test(x.link))props["Canlı Link"]=x.link;
        await mcp.callTool("Notion","notion-update-page",{page_id:x.url,command:"update_properties",properties:props,instructions_version:IV})}
      else{const props={"Görev":String(x.text||"").slice(0,180),"Durum":"Yapılacak","Öncelik":"P2","Kaynak DB":"Yeni"};
        if(x.brand)props["Proje"]=["https://app.notion.com/p/"+x.brand];if(x.kisi)props["Sorumlu"]=["https://app.notion.com/p/"+x.kisi];
        await mcp.callTool("Notion","notion-create-pages",{parent:{type:"data_source_id",data_source_id:TASK_DS},pages:[{properties:props}],instructions_version:IV})}
      try{await mcp.invalidate("Notion")}catch(e){}
      await dropMove(x);
    }catch(e){const k=e&&e.code;x._msg=k==="approval_required"?"Notion yazma izni verilmedi; tekrar bas ve izin ver.":k==="tool_error"?"Notion reddetti: "+String(e.message||"").slice(0,140):"İşlenemedi ("+(k||"hata")+").";x._cls="err";renderTeam()}
  }
  window.addEventListener("tos-snapped",()=>{if(sheet==="team")renderTeam()});
  $("tos-team").onclick=()=>{openSheet("team","Yönetici","Ekip erişimi ve hareketler");renderTeam()};
  $("tos-view").onclick=()=>{const o=["yonetici","operasyon","tasarim"];const n=o[(o.indexOf(T.role)+1)%3];store("tos-preview",n);setRole(n)};

  // ——— Asistan: her kişi kendi hesabıyla; panelde gördüğü veriyle sınırlı
  const AS={hist:[],busy:false,err:"",q:"",ctl:null,note:"",nb:"",nmsg:"",ncls:""};
  const QUICK={tasarim:["Bu hafta hangi tasarımları bitirmeliyim?","Seçili ayda eksik tasarım dosyası olanlar hangileri?","Marka rehberine göre bir post için kontrol listesi çıkar"],operasyon:["Bugün neyi bitirmeliyim?","Gecikmede ya da linki eksik içerikler hangileri?","Tasarımcılara bu haftanın listesini kısa mesaj olarak yaz"],yonetici:["Bu ay hangi markada risk var?","Ekipten gelen hareketleri özetle","Bu haftanın yayın listesini çıkar"]};
  function ctxText(){
    const c=window.TOS.studioCtx?window.TOS.studioCtx():null;
    const tasks=c?c.tasks.filter(t=>!PRIV.test(t.ad)):[];
    return c?JSON.stringify({marka:c.marka,ay:c.ay,bugun:new Date().toLocaleDateString("tr-TR"),icerikler:c.rows,acik_isler:tasks,rehber:c.rehber}):"{}";
  }
  function instr(){
    const role=T.role,who=T.me&&T.me.kisi?pName(T.me.kisi):(T.real==="yonetici"?"İnceleyen":"ekip üyesi");
    const scope={tasarim:"Tasarımcısın: işin, İçerik Takvimi'ndeki içeriklerin tasarımını marka rehberine uygun hazırlamak.",operasyon:"Operasyon sorumlususun: içeriklerin zamanında hazırlanıp yayınlanmasını, linklerin ve durumların güncel olmasını takip edersin.",yonetici:"Kurucusun; tüm markaları yönetirsin."}[role]||"";
    return`Sen Treera ekibinin panel içi asistanısın. Kullanıcı: ${who}. ${scope}
Kurallar: Türkçe, kısa ve net yaz; en fazla 10 satır; gerekirse madde kullan. Yalnız aşağıdaki VERİ'ye dayan; veride olmayan tarih, sayı, kişi ya da durum uydurma; bilmiyorsan "veride yok" de. Para, ücret, sözleşme, telefon, adres, şifre yazma. İçerik metni önerirken fiyat, önce/sonra, tıbbi iddia ve doğrulanmamış uzmanlık ifadesi kullanma. İçerik kodlarını (ör. DEMO-P1) adıyla birlikte yaz.
VERİ (şu an açık marka ve ay): ${ctxText()}`;
  }
  function renderAsk(){
    const role=T.role,team=T.real!=="yonetici";
    const hist=AS.hist.map(h=>h.role==="user"?`<p class="tos-q">› ${esc(h.show||h.content)}</p>`:`<div class="tos-ans">${esc(h.content)}</div>`).join("");
    const allowed=BR.filter(b=>window.TOS.brandOK(b[0]));
    $("tos-sh-b").innerHTML=`<div class="chips">${(QUICK[role]||[]).map((q,i)=>`<button class="chip" type="button" data-qq="${i}" ${AS.busy?"disabled":""}>${esc(q)}</button>`).join("")}</div>
      ${hist||`<p class="tos-q">Tasarım stüdyosunda açık olan marka ve ay üzerinden cevap verir. Marka ya da ay değiştirince yeni soruda o veri kullanılır.</p>`}
      ${AS.busy?`<p class="tos-msg">Yazıyor…</p>`:""}${AS.err?`<p class="tos-msg err">${esc(AS.err)}</p>`:""}
      <label class="label">Sor<textarea class="search" id="tos-q" rows="3" placeholder="Ör. DEMO-P1 için kapak metni öner" ${AS.busy?"disabled":""}>${esc(AS.q)}</textarea></label>
      <div class="acts"><button class="tbtn primary" type="button" id="tos-send" ${AS.busy?"disabled":""}>Gönder</button>${AS.busy?`<button class="tbtn" type="button" id="tos-stop">Durdur</button>`:""}${AS.hist.length&&!AS.busy?`<button class="tbtn" type="button" id="tos-clear">Temizle</button>`:""}</div>
      ${team?`<div><div class="label">İş bildir · İnceleyen'e gider</div><div class="tos-grid" style="margin-top:8px"><label class="label">Marka<select class="search" id="tos-nb">${allowed.map(b=>`<option value="${b[0]}"${AS.nb===b[0]?" selected":""}>${esc(b[1])}</option>`).join("")}</select></label></div>
      <label class="label" style="margin-top:8px;display:flex;flex-direction:column;gap:4px">Ne yaptın ya da ne gerekiyor?<textarea class="search" id="tos-nt" rows="3" placeholder="Ör. W14 kapakları bitti, Canva'da Onaylı klasöründe">${esc(AS.note)}</textarea></label>
      <div class="acts" style="margin-top:8px"><button class="tbtn" type="button" id="tos-ns">Gönder</button>${AS.nmsg?`<p class="tos-msg ${AS.ncls}">${esc(AS.nmsg)}</p>`:""}</div></div>`:""}`;
    const b=$("tos-sh-b");
    b.querySelectorAll("[data-qq]").forEach(x=>x.onclick=()=>ask((QUICK[role]||[])[+x.dataset.qq]));
    const q=$("tos-q");q.oninput=()=>{AS.q=q.value};q.onkeydown=e=>{if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)){e.preventDefault();ask(q.value)}};
    $("tos-send").onclick=()=>ask(q.value);
    const st=$("tos-stop");if(st)st.onclick=()=>AS.ctl&&AS.ctl.abort();
    const cl=$("tos-clear");if(cl)cl.onclick=()=>{AS.hist=[];AS.err="";renderAsk()};
    if(team){const nt=$("tos-nt"),nb=$("tos-nb");nt.oninput=()=>{AS.note=nt.value};nb.onchange=()=>{AS.nb=nb.value};if(!AS.nb&&allowed[0])AS.nb=allowed[0][0];
      $("tos-ns").onclick=async e=>{const t=AS.note.trim();if(t.length<3){AS.nmsg="Biraz daha yaz.";AS.ncls="err";renderAsk();return}e.target.disabled=true;
        try{await queueMove({t:"not",brand:nb.value,text:t.slice(0,600)});AS.note="";AS.nmsg="Gönderildi. İnceleyen onaylayınca görev olarak açılır.";AS.ncls="ok"}catch(err){AS.nmsg="Gönderilemedi ("+(err&&err.code||"hata")+").";AS.ncls="err"}renderAsk()}}
  }
  async function ask(text){
    const t=String(text||"").trim();if(!t||AS.busy)return;
    let sample=null;try{sample=await window.claude?.use?.("sample")}catch(e){}
    if(!sample){AS.err="Asistan bu görünümde kullanılamıyor.";renderAsk();return}
    AS.err="";AS.q="";AS.busy=true;
    const msgs=AS.hist.slice(-8).map(h=>({role:h.role,content:h.content}));
    const first=!msgs.length;msgs.push({role:"user",content:(first?instr()+"\n\nSORU: ":"(Veri güncel hali)\n"+instr()+"\n\nSORU: ")+t});
    AS.hist.push({role:"user",content:t,show:t});const ans={role:"assistant",content:""};AS.hist.push(ans);
    AS.ctl=new AbortController();renderAsk();
    try{await sample(msgs,{signal:AS.ctl.signal,cache:false,onText:({text})=>{ans.content=text;const els=$("tos-sh-b").querySelectorAll(".tos-ans");const el=els[els.length-1];if(el)el.textContent=text}})}
    catch(e){const c=e&&e.code;if(e&&e.text)ans.content=String(e.text);AS.err=c==="aborted"||c==="AbortError"?"Durduruldu.":c==="not_granted"?"Asistan bu sayfa için kapalı; sayfanın İzinler menüsünden açabilirsin.":c==="rate_limited"?"Çok sık soruldu; bir dakika sonra tekrar dene.":"Cevap alınamadı ("+(c||"hata")+")."}
    finally{AS.busy=false;if(!ans.content)AS.hist.pop();if(sheet==="ask")renderAsk()}
  }
  $("tos-ask").onclick=()=>{openSheet("ask",ROLES[T.role]||"","Asistan");renderAsk()};

  init().catch(()=>{T.real="yonetici";root.dataset.real="yonetici";setRole("yonetici");resolveReady()});
  setTimeout(()=>{if(T.role==="pending"){T.real="yonetici";root.dataset.real="yonetici";setRole("yonetici");resolveReady()}},12000);
})();
;
(function(){
  const S="Notion",Q="notion-query-data-sources",F="notion-fetch",W="notion-update-page",IV="0.0.6";
  const CAL="https://www.notion.so/00000000000000000000000000000408?v=00000000000000000000000000000409";
  const TASKS="https://www.notion.so/000000000000000000000000000003f0?v=000000000000000000000000000003f1";
  const cf=id=>"https://www.canva.com/folder/"+id, cd=id=>"https://www.canva.com/design/"+id+"/edit";
  const BRANDS=[{"id":"00000000000000000000000000000404","name":"Örnek Marka","handle":"ornekmarka","tag":"Örnek proje","pal":["#C66035","#ACCE8C","#F4EEE4","#24301F"],"ink":["#FFF8F0","#24301F","#C66035","#F4EEE4"],"font":"600 1em Georgia,serif","up":0,"motif":"bowl","g":{"renk":[["Krem","#F4EEE4"],["Sage","#ACCE8C"]],"font":"Örnek marka tipografisi","ton":"Yalnızca örnek içerik.","seri":["Ürün hikâyeleri"],"cekim":["Gerçek çekim kullan."],"yasak":["Teyitsiz bilgi"],"links":[],"eksik":[]}},{"id":"00000000000000000000000000000405","name":"Örnek Kafe","handle":"ornekkafe","tag":"Örnek proje","pal":["#C66035","#ACCE8C","#F4EEE4","#24301F"],"ink":["#FFF8F0","#24301F","#C66035","#F4EEE4"],"font":"600 1em Georgia,serif","up":0,"motif":"bowl","g":{"renk":[["Krem","#F4EEE4"],["Sage","#ACCE8C"]],"font":"Örnek marka tipografisi","ton":"Yalnızca örnek içerik.","seri":["Ürün hikâyeleri"],"cekim":["Gerçek çekim kullan."],"yasak":["Teyitsiz bilgi"],"links":[],"eksik":[]}},{"id":"00000000000000000000000000000406","name":"Örnek Atölye","handle":"ornekatolye","tag":"Örnek proje","pal":["#C66035","#ACCE8C","#F4EEE4","#24301F"],"ink":["#FFF8F0","#24301F","#C66035","#F4EEE4"],"font":"600 1em Georgia,serif","up":0,"motif":"bowl","g":{"renk":[["Krem","#F4EEE4"],["Sage","#ACCE8C"]],"font":"Örnek marka tipografisi","ton":"Yalnızca örnek içerik.","seri":["Ürün hikâyeleri"],"cekim":["Gerçek çekim kullan."],"yasak":["Teyitsiz bilgi"],"links":[],"eksik":[]}},{"id":"00000000000000000000000000000407","name":"Örnek Stüdyo","handle":"ornekstudyo","tag":"Örnek proje","pal":["#C66035","#ACCE8C","#F4EEE4","#24301F"],"ink":["#FFF8F0","#24301F","#C66035","#F4EEE4"],"font":"600 1em Georgia,serif","up":0,"motif":"bowl","g":{"renk":[["Krem","#F4EEE4"],["Sage","#ACCE8C"]],"font":"Örnek marka tipografisi","ton":"Yalnızca örnek içerik.","seri":["Ürün hikâyeleri"],"cekim":["Gerçek çekim kullan."],"yasak":["Teyitsiz bilgi"],"links":[],"eksik":[]}}];
  const PEOPLE={"0000000000000000000000000000040b":"İnceleyen","000000000000000000000000000003fd":"Üreten","00000000000000000000000000000400":"Ekip üyesi 2","00000000000000000000000000000401":"Ekip üyesi 5","0000000000000000000000000000040c":"Treera OS","00000000000000000000000000000402":"Ekip üyesi 6","00000000000000000000000000000403":"Ekip üyesi 7"};
  const DUR=["Fikir","Üretimde","Onayda","Revize","Planlandı","Yayında","İptal"];
  const SIZE={Carousel:"4:5 · 1080×1350 her kare",["Tekil Görsel"]:"4:5 · 1080×1350",Video:"9:16 · 1080×1920 · grid kapağı 4:5 güvenli alan",Story:"9:16 · 1080×1920 · üst ve alt 250 px boş"};
  let src="",ROWS=[],TASKROWS=[],PROJ={},live=false,bi=0,cur=null,mcp=null,busy=false,started=false,showAll=false;
  let mon=new Date("2026-12-10T10:00:00+03:00");mon=new Date(mon.getFullYear(),mon.getMonth(),1);
  const $=id=>document.getElementById(id);
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const safe=u=>/^https:\/\//.test(String(u||"").trim())?String(u).trim():"";
  const A=(href,txt,cls)=>{const u=safe(href);return u?`<a class="tbtn${cls?" "+cls:""}" href="${esc(u)}" target="_blank" rel="noopener">${esc(txt)}</a>`:""};
  const MN=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"],GD=["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"];
  const pd=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||"");return m?new Date(+m[1],m[2]-1,+m[3]):null};
  const fd=d=>d?`${String(d.getDate()).padStart(2,"0")}.${String(d.getMonth()+1).padStart(2,"0")} ${GD[d.getDay()]}`:"tarih yok";
  const today=(()=>{const n=new Date("2026-12-10T10:00:00+03:00");return new Date(n.getFullYear(),n.getMonth(),n.getDate())})();
  const arr=v=>{if(Array.isArray(v))return v;if(typeof v==="string"&&v.startsWith("[")){try{return JSON.parse(v)}catch(e){}}return v?[String(v)]:[]};
  const pid=u=>(String(u).replace(/-/g,"").match(/([0-9a-f]{32})/)||[])[1]||"";
  const strip=t=>String(t||"").replace(/^[A-Z]+-W\d+-[A-Z]+\d*\s*·\s*/,"").replace(/^(Örnek Atölye|Örnek Stüdyo|Örnek Marka|Örnek Kafe)\s*·\s*/i,"");
  const isStory=r=>r.format==="Story"||r.platform.includes("Instagram Story");
  const isTT=r=>r.platform.length===1&&r.platform[0]==="TikTok";
  const isFeed=r=>!isStory(r)&&!isTT(r);
  const dead=r=>["İptal","Arşiv"].includes(r.durum),done=r=>r.durum==="Yayında";
  const endOf=r=>pd(r.bitis)||r.d;
  const late=r=>{const e=endOf(r);return !done(r)&&!dead(r)&&e&&e<today};
  const st=r=>done(r)?"ok":late(r)?"crit":["Onayda","Planlandı","Üretimde","Revize"].includes(r.durum)?"attn":"idle";
  const isPub=u=>/instagram\.com|tiktok\.com/.test(String(u||""));
  const B=()=>BRANDS[bi];
  const OKB=i=>!window.TOS||window.TOS.brandOK(BRANDS[i].id);
  const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  {const sb=+store.get("ds-brand");if(sb>=0&&sb<BRANDS.length)bi=sb}
  function monthRows(b){return ROWS.filter(r=>r.proje===b.id&&!dead(r)&&r.d&&r.d.getFullYear()===mon.getFullYear()&&r.d.getMonth()===mon.getMonth()).sort((a,c)=>a.d-c.d||a.kod.localeCompare(c.kod))}
  function motif(b,tone){const c=b.ink[tone];if(b.motif==="bowl")return`<circle cx="200" cy="215" r="120" fill="none" stroke="${c}" stroke-opacity=".28" stroke-width="2"/><circle cx="200" cy="215" r="88" fill="none" stroke="${c}" stroke-opacity=".16" stroke-width="2"/>`;if(b.motif==="arc")return`<path d="M40 330 C120 120 280 120 360 330" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="1.5"/><path d="M70 330 C140 170 260 170 330 330" fill="none" stroke="${c}" stroke-opacity=".25" stroke-width="1"/>`;return`<path d="M0 360 L400 140" stroke="${c}" stroke-opacity=".3" stroke-width="1.5"/>`}
  function tile(r,i){const b=B(),tone=r.format==="Video"?3:r.format==="Carousel"?(i%2?2:0):1;let t=strip(r.ad);if(b.up)t=t.toUpperCase();const fi=r.format==="Video"?"▶":r.format==="Carousel"?"⧉":"";
  return`<button class="ds-tile${cur===r.kod?" on":""}" type="button" data-dk="${esc(r.kod)}" aria-pressed="${cur===r.kod}" style="background:${b.pal[tone]};color:${b.ink[tone]}" aria-label="${esc(r.kod+" "+r.ad)}"><svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${motif(b,tone)}</svg><span class="tk"><span class="kc">${esc(r.kod)} · </span>${esc(fd(r.d).slice(0,5))}</span><span class="ts dot ${st(r)}"></span><span class="tc" style="font:${b.font}">${esc(t)}</span><span class="tf">${fi}</span></button>`}
  function checks(rows,feed){const o=[];rows.forEach(r=>{
  if(late(r))o.push({k:r.kod,lv:"crit",t:"Tarihi geçti, yayın kaydı yok",s:`${fd(endOf(r))} · ${r.durum}. Yayınlandıysa Yayında + link; değilse yeni tarih.`});
  if(done(r)&&!isStory(r)&&!isPub(r.link))o.push({k:r.kod,lv:"attn",t:"Canlı link eksik",s:"Yayındaki içeriğe Instagram ya da TikTok linki girilmeli."});
  if(done(r)&&!isStory(r)&&r.erisim==null&&(today-r.d)/864e5>=7)o.push({k:r.kod,lv:"attn",t:"Ölçüm girilmedi",s:"Yayından 7 gün geçti; erişim ve etkileşim yazılmalı."});
  if(r.link&&!isPub(r.link))o.push({k:r.kod,lv:"attn",t:"Canlı Link alanında yayın dışı link",s:"Drive ya da Canva linki Görsel alanına taşınmalı."});
  if(isFeed(r)&&!done(r)&&!r.caption)o.push({k:r.kod,lv:"idle",t:"Caption yok",s:"Onaya gitmeden yazılmalı."});
  if(isFeed(r)&&!done(r)&&!safe(r.gorsel)&&r.d&&(r.d-today)/864e5<=3)o.push({k:r.kod,lv:"attn",t:"Tasarım linki yok",s:"Yayına 3 gün kala Görsel alanında Canva linki olmalı."});
  const tm=(r.brief||"").match(/[^.·]*TEYİT[^.·]*/i);if(tm&&!done(r))o.push({k:r.kod,lv:"attn",t:"Teyit bekliyor",s:tm[0].trim()})});
  for(let i=1;i<feed.length;i++)if(feed[i].format==="Video"&&feed[i-1].format==="Video")o.push({k:feed[i].kod,lv:"idle",t:"Art arda iki video",s:`${feed[i-1].kod} ile yan yana.`});
  if(rows.length&&feed.length<8)o.push({k:"",lv:"attn",t:"Ay ince",s:`${feed.length} feed içeriği; ayda en az 8 önerilir.`});
  const ord={crit:0,attn:1,idle:2};return o.sort((a,c)=>ord[a.lv]-ord[c.lv])}
  function guide(b){const g=b.g;return`<div><span class="label">Renk ve yazı</span><div class="row">${g.renk.map(c=>`<span class="ds-sw"><i style="background:${c[1]}"></i>${esc(c[0])} ${c[1]}</span>`).join("")}</div>${g.paletTeyit?'<p class="warn">Palet taslak; Canva kitinden teyit edilmeli.</p>':""}<p>${esc(g.font)}</p><p>${esc(g.ton)}</p><span class="label">Seriler</span><ul>${g.seri.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
  <div><span class="label">Çekim ve tasarım dili</span><ul>${g.cekim.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><span class="label">Kullanılmaz</span><ul>${g.yasak.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
  <div><span class="label">Dosyalar ve şablonlar</span><div class="row">${g.links.map(l=>A(l[1],l[0])).join("")}</div><span class="label">Eksik</span><ul>${g.eksik.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`}
  function render(){if(!OKB(bi)){const k=BRANDS.findIndex((x,i)=>OKB(i));if(k>=0){bi=k;cur=null}}const b=B(),rows=monthRows(b),feed=rows.filter(isFeed),side=rows.filter(r=>!isFeed(r)),qc=checks(rows,feed),P=PROJ[b.id]||{};
  $("ds-month").textContent=`${MN[mon.getMonth()]} ${mon.getFullYear()}`;
  $("ds-brands").innerHTML=BRANDS.map((x,i)=>{const rs=monthRows(x);return`<button class="chip" type="button" data-db="${i}" aria-pressed="${i===bi}"${OKB(i)?"":" hidden"}><span class="sw" style="background:${x.pal[0]}"></span>${esc(x.name)}<span class="c">${rs.filter(isFeed).length}</span>${rs.some(late)?'<span class="dot crit" title="Gecikmede içerik var"></span>':""}</button>`}).join("");
  const pub=feed.filter(done).length,lt=rows.filter(late).length;
  $("ds-sentence").innerHTML=!live?`${esc(b.name)} · ${MN[mon.getMonth()]}`:feed.length?`${esc(b.name)}: ${feed.length} feed içeriğinin ${pub}'i yayında${lt?`, <em>${lt} içerik gecikmede</em>`:""}.`:`${esc(b.name)} için ${MN[mon.getMonth()]} takvimi boş.`;
  $("ds-nextstep").textContent=P.next?"Sonraki adım · "+P.next:"";
  const L=[A(P.url||("https://app.notion.com/p/"+b.id),"Proje kartı"),b.plan?A(b.plan,"Çekim planı"):"",A(`https://www.instagram.com/${b.handle}/`,"Instagram"),b.tt?A(`https://www.tiktok.com/@${b.handle}`,"TikTok"):"",A(P.canva,"Canva"),(P.drive||[]).slice(0,1).map(u=>A(u,"Drive")).join(""),P.acc&&P.acc.length?A(P.acc[0],"Hesaplar · "+P.acc.length):""];
  $("ds-links").innerHTML=L.join("");
  $("ds-prof").innerHTML=`<div class="ds-ava" style="background:${b.pal[0]};color:${b.ink[0]}">${esc(b.name.split(" ")[0].slice(0,5).toUpperCase())}</div><div><b>${esc(b.handle)}</b><small>${esc(b.tag)}</small></div>`;
  $("ds-stats").innerHTML=`<span><b>${feed.length}</b> feed</span><span><b>${side.filter(isStory).length}</b> story</span><span><b>${side.filter(isTT).length}</b> TikTok</span><span><b>${pub}</b> yayında</span>`;
  if(!rows.find(r=>r.kod===cur))cur=(feed.find(r=>!done(r)&&!late(r))||feed.find(r=>!done(r))||feed[0]||rows[0]||{}).kod||null;
  const g=feed.slice().reverse(),pad=(3-g.length%3)%3;
  $("ds-grid").innerHTML=g.length?g.map(tile).join("")+'<div class="ds-tile ghost" aria-hidden="true"></div>'.repeat(pad):'<p class="ds-grid-empty">Bu ay profil grid’ine girecek içerik yok.</p>';
  det(rows);
  $("ds-qc-n").textContent=live?(qc.length?`${qc.length} madde`:"temiz"):"";
  const qv=showAll?qc:qc.slice(0,8);
  $("ds-qc").innerHTML=!live?'<div class="empty">Bağlantı kurulunca dolar.</div>':qc.length?qv.map(x=>`<button class="ds-item" type="button" ${x.k?`data-dk="${esc(x.k)}"`:""}><span class="dot ${x.lv}"></span><span><span class="t">${x.k?`<span class="k">${esc(x.k)}</span> · `:""}${esc(x.t)}</span><small>${esc(x.s)}</small></span></button>`).join("")+(qc.length>8?`<button class="tbtn" type="button" id="ds-qc-all" style="margin-top:8px">${showAll?"Daha az":"Tümü · "+qc.length}</button>`:""):'<div class="empty">Bu ay için açık madde yok.</div>';
  const qa=$("ds-qc-all");if(qa)qa.onclick=()=>{showAll=!showAll;render()};
  $("ds-guide").innerHTML=guide(b);
  const tk=TASKROWS.filter(t=>t.proje===b.id).sort((a,c)=>(a.d||9e15)-(c.d||9e15));
  $("ds-tk-n").textContent=live?`${tk.length} açık`:"";
  $("ds-tasks").innerHTML=!live?'<div class="empty">Bağlantı kurulunca dolar.</div>':tk.length?tk.map(t=>{const lv=t.d&&t.d<today?"crit":t.durum==="Bloke"?"attn":"idle";return`<a class="ds-item" href="${esc(safe(t.url))}" target="_blank" rel="noopener"><span class="dot ${lv}"></span><span><span class="t"><span class="k">${esc(t.id)}</span> · ${esc(t.ad)}</span><small>${esc([t.durum,t.kim,t.d?fd(t.d):"terminsiz"].filter(Boolean).join(" · "))}${t.bloker?" · "+esc(t.bloker.slice(0,90)):""}</small></span></a>`}).join(""):'<div class="empty">Bu markada açık iş yok.</div>';
  $("ds-st-n").textContent=live?`${side.length} satır`:"";
  $("ds-stories").innerHTML=!live?'<div class="empty">Bağlantı kurulunca dolar.</div>':side.length?side.map(r=>`<button class="ds-item" type="button" data-dk="${esc(r.kod)}"><span class="dot ${st(r)}"></span><span><span class="t"><span class="k">${esc(r.kod)}</span> · ${esc(strip(r.ad))}</span><small>${esc(fd(r.d))}${r.bitis?" – "+esc(fd(pd(r.bitis))):""} · ${isTT(r)?"TikTok":"Story"} · ${esc(r.durum)}</small></span></button>`).join(""):'<div class="empty">Story ya da TikTok satırı yok.</div>';
  }
  function det(rows){const b=B(),r=rows.find(x=>x.kod===cur);
  if(!r){$("ds-det").innerHTML=live?'<span class="label">Seçili içerik yok</span><p class="empty">Bir kareye ya da satıra dokun.</p>':'<span class="label">Tasarım stüdyosu</span><h3>Her markanın ayı, tasarım ayrıntısıyla.</h3><p class="ds-brief">İçerik Takvimi, Görevler ve Projeler Notion bağlantısıyla okunur. Bir içeriğin yalnız Durum ve Canlı Link alanı buradan yazılır.</p>';return}
  const sl={ok:"Yayında",crit:"Gecikmede"}[st(r)]||r.durum;
  const kind=r.format==="Video"?"reels":isStory(r)?"story":"post",tpl=b.tpl&&b.tpl[kind];
  const acts=[A(r.url,"İçerik kartı"),...r.gorev.map((u,i)=>A(u,"Görev kartı"+(r.gorev.length>1?" "+(i+1):""))),A(r.gorsel,"Tasarım dosyası"),isPub(r.link)?A(r.link,"Yayını aç","ds-pri"):"",tpl?A(tpl,"Şablon"):"",r.caption?'<button class="tbtn" type="button" id="ds-copy">Caption kopyala</button>':""];
  $("ds-det").innerHTML=`<div class="ds-meta"><span class="label">${esc(r.kod)}</span><span class="dot ${st(r)}"></span><span class="label">${esc(sl)}</span><span class="label">${esc(fd(r.d))}</span><span class="label">${esc(r.format||"—")}</span>${r.pending?`<span class="label" style="color:var(--attn)">Onay bekliyor → ${esc(r.pending)}</span>`:""}</div><h3>${esc(strip(r.ad))}</h3>${r.caption?`<p class="ds-cap">${esc(r.caption)}</p>`:""}${r.brief?`<p class="ds-brief">${esc(r.brief)}</p>`:""}
  <dl class="ds-spec"><dt>Ölçü</dt><dd>${esc(SIZE[r.format]||SIZE[isStory(r)?"Story":"Tekil Görsel"])}</dd><dt>Palet</dt><dd>${b.g.renk.map(c=>`<span class="ds-sw"><i style="background:${c[1]}"></i>${c[1]}</span>`).join("")}</dd><dt>Yazı</dt><dd>${esc(b.g.font)}</dd><dt>Tasarım</dt><dd>${safe(r.gorsel)?"Dosya bağlı":"Henüz dosya yok"}${r.tema?" · "+esc(r.tema):""}</dd></dl>
  <div class="ds-acts">${acts.join("")}</div>
  <div class="ds-edit"><span class="label">Durum</span><select id="ds-e-d">${DUR.map(x=>`<option${x===r.durum?" selected":""}>${x}</option>`).join("")}</select><button class="tbtn ds-pri" type="button" id="ds-e-s">Kaydet</button><input id="ds-e-l" type="url" inputmode="url" placeholder="Canlı link (Yayında için)" value="${esc(isPub(r.link)?r.link:"")}"><p class="msg" id="ds-e-m">${src==="live"?"Yalnız bu kartın Durum ve Canlı Link alanı yazılır.":"Kaydet, değişikliği İnceleyen'in onayına gönderir."}</p></div>`;
  const c=$("ds-copy");if(c)c.onclick=()=>{navigator.clipboard?.writeText(r.caption).then(()=>{c.textContent="Kopyalandı"},()=>{c.textContent="Kopyalanamadı"})};
  $("ds-e-s").onclick=()=>save(r)}
  async function save(r){const m=$("ds-e-m"),d=$("ds-e-d").value,l=$("ds-e-l").value.trim();
  if(d==="Yayında"&&!/^https:\/\/(www\.|vt\.)?(instagram\.com|tiktok\.com)\//.test(l)){m.textContent="Yayında için Instagram ya da TikTok linki gerekli.";return}
  if(l&&!/^https:\/\//.test(l)){m.textContent="Link https:// ile başlamalı.";return}
  if(src!=="live"&&window.TOS&&window.TOS.real!=="yonetici"){m.textContent="Gönderiliyor…";$("ds-e-s").disabled=true;try{await window.TOS.queueMove({t:"durum",kod:r.kod,url:r.url,durum:d,link:l,brand:r.proje,ad:strip(r.ad)});r.pending=d;render();const mm=$("ds-e-m");if(mm)mm.textContent="İnceleyen'in onayına gönderildi. Onaylanınca Notion'a işlenir."}catch(e){m.textContent="Gönderilemedi ("+(e&&e.code||"hata")+")."}finally{const sb=$("ds-e-s");if(sb)sb.disabled=false}return}
  if(!mcp){m.textContent="Notion bağlantısı yok; kaydedilemedi.";return}
  const props={"Durum":d};if(l)props["Canlı Link"]=l;
  m.textContent="Kaydediliyor…";$("ds-e-s").disabled=true;
  try{await mcp.callTool(S,W,{page_id:r.url,command:"update_properties",properties:props,instructions_version:IV});r.durum=d;if(l)r.link=l;render();const mm=$("ds-e-m");if(mm)mm.textContent="Demo kaydı yapıldı. Notion değişmedi."}
  catch(e){const k=e&&e.code;m.textContent=k==="approval_required"?"Notion yazma izni verilmedi; tekrar Kaydet'e basıp izin ver.":k==="needs_reauth"?"Notion bağlantısının süresi dolmuş; claude.ai Ayarlar → Bağlayıcılar.":k==="tool_error"?"Notion reddetti: "+String(e.message||"").slice(0,140):"Kaydedilemedi ("+(k||"bilinmeyen")+"). Kartı Notion'da kontrol et, sonra tekrar dene."}
  finally{const sb=$("ds-e-s");if(sb)sb.disabled=false}}
  const view=$("view-tasarim");
  view.addEventListener("click",e=>{const t=e.target.closest("button[data-dk]");if(t){cur=t.dataset.dk;render();if(innerWidth<860)$("ds-det").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});return}const b=e.target.closest("[data-db]");if(b){bi=+b.dataset.db;cur=null;showAll=false;store.set("ds-brand",String(bi));render();loadProject()}});
  $("ds-prev").onclick=()=>{mon=new Date(mon.getFullYear(),mon.getMonth()-1,1);cur=null;render()};
  $("ds-next").onclick=()=>{mon=new Date(mon.getFullYear(),mon.getMonth()+1,1);cur=null;render()};
  const note=(t,btn)=>{$("ds-note").hidden=!t;$("ds-note-t").textContent=t||"";$("ds-note-b").hidden=!btn};
  const parse=p=>{if(typeof p==="string"){try{return JSON.parse(p)}catch(e){return p}}return p};
  async function viewAll(url){const out=[];let c=null,n=0;do{const data={mode:"view",view_url:url,page_size:100};if(c)data.start_cursor=c;const res=await mcp.callTool(S,Q,{data,instructions_version:IV},{cache:{staleTime:120000,gcTime:600000}});const p=parse(res.payload)||{};(p.results||[]).forEach(x=>out.push(x));c=p.has_more?p.next_cursor:null;n++}while(c&&n<8);return out}
  const mapRow=x=>{const r={kod:String(x["Kod"]||""),ad:String(x["İçerik"]||""),durum:String(x["Durum"]||""),tarih:String(x["date:Yayın Tarihi:start"]||""),bitis:String(x["date:Yayın Tarihi:end"]||""),format:String(x["Format"]||""),platform:arr(x["Platform"]).map(String),tema:String(x["Tema"]||""),brief:String(x["Brief"]||"").replace(/<br\s*\/?>/g," "),caption:String(x["Caption"]||""),link:String(x["Canlı Link"]||"").trim(),gorsel:String(x["Görsel"]||"").trim(),url:String(x.url||""),gorev:arr(x["Görev"]).map(String),erisim:typeof x["Erişim"]==="number"?x["Erişim"]:null,proje:arr(x["Proje"]).map(pid).find(id=>BRANDS.some(b=>b.id===id))||""};r.d=pd(r.tarih);if(!r.kod)r.kod=r.ad.split(" ")[0]||r.url.slice(-8);return r};
  const mapTask=x=>({id:String(x["Task ID"]||"—"),ad:String(x["Görev"]||""),durum:String(x["Durum"]||""),d:pd(x["date:Termin:start"]),termin:String(x["date:Termin:start"]||""),kim:arr(x["Sorumlu"]).map(u=>PEOPLE[pid(u)]||"").filter(Boolean).join(", "),bloker:String(x["Bloker"]||"").replace(/<br\s*\/?>/g," "),url:String(x.url||""),proje:arr(x["Proje"]).map(pid).find(id=>BRANDS.some(b=>b.id===id))||""});
  const errText=(e,w)=>{const c=e&&e.code;return({needs_reauth:"Notion bağlantısının süresi dolmuş. claude.ai Ayarlar → Bağlayıcılar'dan yeniden bağla.",server_not_connected:"Bu hesapta Notion bağlayıcısı yok. claude.ai Ayarlar → Bağlayıcılar'dan ekle.",not_in_manifest:"Bu sayfa için Notion izni verilmedi.",approval_required:"Notion okuması onay bekliyor; 'Notion'a bağlan'a basıp izin ver.",server_unavailable:"Notion şu an yanıt vermiyor; birazdan yenile.",tool_error:"Notion isteği reddetti: "+String(e&&e.message||"").slice(0,140)})[c]||`${w} okunamadı (${c||"bilinmeyen"}).`};
  async function load(){if(!mcp||busy)return;busy=true;$("ds-load").textContent="Okunuyor…";
  try{const [cal,tk]=await Promise.allSettled([viewAll(CAL),viewAll(TASKS)]);
  if(cal.status==="fulfilled"){ROWS=cal.value.map(mapRow).filter(r=>r.proje);live=true;src="live";note("")}else note(errText(cal.reason,"İçerik Takvimi"),cal.reason&&["approval_required","not_in_manifest"].includes(cal.reason.code));
  if(tk.status==="fulfilled")TASKROWS=tk.value.map(mapTask).filter(t=>t.proje);
  $("ds-fresh").textContent=live?"Örnek veri · "+new Date().toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"}):"";render();loadProject();if(src==="live"&&tk.status==="fulfilled"&&window.TOS&&window.TOS.real==="yonetici")window.TOS.publishSnap(ROWS,TASKROWS).then(()=>window.dispatchEvent(new Event("tos-snapped"))).catch(()=>{})}
  finally{busy=false;$("ds-load").textContent="Yenile"}}
  async function loadProject(){const b=B();if(!mcp||!live||PROJ[b.id])return;
  try{const res=await mcp.callTool(S,F,{id:b.id,instructions_version:IV},{cache:{staleTime:300000,gcTime:900000}});const p=parse(res.payload);const txt=typeof p==="string"?p:String(p&&p.text||"");const m=txt.match(/<properties>\s*(\{[\s\S]*?\})\s*<\/properties>/);if(!m)return;const pr=JSON.parse(m[1]);
  PROJ[b.id]={url:safe(p&&p.url)||("https://app.notion.com/p/"+b.id),canva:safe(pr["Canva"]),drive:String(pr["Drive"]||"").match(/https:\/\/[^\s"]+/g)||[],acc:arr(pr["Erişimler"]).map(safe).filter(Boolean),next:String(pr["Sonraki Adım"]||"").slice(0,260)};render()}catch(e){PROJ[b.id]={url:"https://app.notion.com/p/"+b.id};render()}}
  $("ds-load").onclick=()=>src==="snap"?fromSnap():load();
  window.addEventListener("tos-snap",async()=>{await start();if(mcp)load()});
  window.addEventListener("tos-role",()=>{if(started)render()});
  if(window.TOS)window.TOS.studioCtx=()=>{const b=B();return{marka:b.name,ay:`${MN[mon.getMonth()]} ${mon.getFullYear()}`,rows:monthRows(b).map(r=>({kod:r.kod,ad:strip(r.ad),durum:r.durum,tarih:r.tarih,format:r.format,platform:r.platform,gorsel_var:!!safe(r.gorsel),canli_link_var:isPub(r.link),brief:String(r.brief).slice(0,300),caption:String(r.caption).slice(0,240),secili:r.kod===cur})),tasks:TASKROWS.filter(t=>t.proje===b.id).map(t=>({id:t.id,ad:t.ad,durum:t.durum,termin:t.termin||"",kim:t.kim})),rehber:{ton:b.g.ton,font:b.g.font,seri:b.g.seri,cekim:b.g.cekim,yasak:b.g.yasak,renk:b.g.renk}}};$("ds-note-b").onclick=load;
  async function fromSnap(){const sn=window.TOS&&await window.TOS.snap();if(!sn)return false;ROWS=sn.rows.map(r=>({...r,platform:r.platform||[],gorev:r.gorev||[],d:pd(r.tarih)}));TASKROWS=(sn.tasks||[]).map(t=>({...t,d:pd(t.termin)}));
  window.TOS.myMoves().forEach(x=>{if(x.t!=="durum")return;const r=ROWS.find(y=>y.url===x.url);if(r)r.pending=x.durum});live=true;src="snap";note("");$("ds-fresh").textContent="Ekip kopyası · "+sn.when;render();return true}
  async function start(){if(started)return;started=true;try{await window.TOS?.ready}catch(e){}render();
  const team=window.TOS&&window.TOS.real!=="yonetici";let hasSnap=false;if(team){hasSnap=await fromSnap();if(!hasSnap)note("İçerik takvimi henüz ekip için yayınlanmadı. İnceleyen paneli açtığında burası dolar.")}
  try{mcp=await window.claude?.use?.("mcp")}catch(e){mcp=null}
  if(!mcp){$("ds-load").hidden=!team;if(!team)note("Bu görünümde Notion bağlantısı yok. Paneli claude.ai'de, Notion bağlayıcısı ekli bir hesapla aç.");return}
  let s="prompt";try{const pm=await window.claude.use("permissions");if(pm)s=await pm.state("mcp:Notion").catch(()=>"prompt")}catch(e){}
  if(s==="granted")load();else if(team)return;else if(s==="denied")note("Bu panel için Notion izni kapalı. Sayfanın İzinler menüsünden açabilirsin.");else note("Tasarım stüdyosu İçerik Takvimi'ni ve açık işleri Notion bağlantınla okur.",true)}
  window.addEventListener("ds-open",start);
  if(!view.hidden)start();
})();
;
(()=>{
const url='./portal-studio.html', get=id=>document.getElementById(id), f=get('rbFrame'), drawer=get('rbDrawer'), host=get('outerPanel');
let loaded=false,ready=false,desired='editor',last=null,timer;
const role=()=>{if(ready)f.contentWindow.postMessage({treeraDemo:'role',role:desired},'*')};
function open(r,b){last=b;desired=r;drawer.hidden=false;get('rbScrim').hidden=false;host.inert=true;document.body.style.overflow='hidden';get('rbClose').focus();if(!loaded){loaded=true;f.src=url}else role()}
function close(){drawer.hidden=true;get('rbScrim').hidden=true;host.inert=false;document.body.style.overflow='';last?.focus()}
function hint(){const h=get('rbHint');h.textContent='Bu bir demo: haricî bağlantılar açılmaz.';h.hidden=false;clearTimeout(timer);timer=setTimeout(()=>h.hidden=true,2000)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rb-open]');if(b){open(b.dataset.rbOpen,b);return}const a=e.target.closest('a[href]');if(a&&a.id!=='public-home'){e.preventDefault();e.stopImmediatePropagation();hint()}},true);
document.addEventListener('auxclick',e=>{if(e.target.closest('a[href]:not(#public-home)'))e.preventDefault()},true);
window.addEventListener('message',e=>{if(e.source!==f.contentWindow)return;if(e.data?.treeraDemo==='ready'){ready=true;role()}else if(e.data?.treeraDemo==='escape'&&!drawer.hidden)close()});
get('rbClose').onclick=close;get('rbScrim').onclick=close;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!drawer.hidden)close()});
const picker=get('ds-brands');new MutationObserver(()=>{const active=picker.querySelector('[aria-pressed=true]');get('rbPilotEntry').hidden=!!active&&active.dataset.db!=='0'}).observe(picker,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed']});
if(new URLSearchParams(location.search).has('yan')){document.querySelector('[data-tab="tasarim"]').click();const b=get('rbPilotEntry').querySelector('button');open('editor',b)}
})()
;
(()=>{
 const url='./portal-customer.html', $=id=>document.getElementById(id), frame=$('cpFrame'), pane=$('cpPane');
 const parentUI=$('outerPanel'); let loaded=false,last=null;
 function open(source){last=source;pane.hidden=false;$('cpBack').hidden=false;parentUI.inert=true;document.body.style.overflow='hidden';$('cpClose').focus();if(!loaded){frame.src=url;loaded=true}}
 function close(){pane.hidden=true;$('cpBack').hidden=true;parentUI.inert=false;document.body.style.overflow='';last?.focus()}
 $('openCustomer').onclick=()=>open($('openCustomer'));$('openCustomerDesk').onclick=()=>open($('openCustomerDesk'));$('cpClose').onclick=close;$('cpBack').onclick=close;
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pane.hidden)close()});
 window.addEventListener('message',e=>{if(e.source!==frame.contentWindow||pane.hidden)return;const p=e.data;if(p?.treeraCustomerDemo==='close'){close();return}if(p?.treeraCustomerDemo!=='change'||!['decision','request'].includes(p.type)||typeof p.text!=='string'||p.text.length>605)return;
  const row=document.createElement('li');row.textContent=p.text;$('customerEvents').prepend(row);if($('customerEvents').children.length>20)$('customerEvents').lastElementChild.remove();$('customerEmpty').hidden=true;
 });
})();
