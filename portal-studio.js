/* portal-studio.html davranış katmanı. Sayfa stilleri eşleşen CSS dosyasında. */
const $=id=>document.getElementById(id);
const names={draft:'Üretimde',pending:'Onayda',revision:'Düzeltme istendi',approved:'Onaylandı'};
let page='home',role='editor',state='draft',submitNote='',revisionNote='',action='',last=null,timer;
const DATA=[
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
const weeks=[[0,1,6],[7,7,13],[14,14,20],[21,21,27],[28,28,31]], dow=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
let week=1,filter='all',day=null,detailId='orange',origin='home';
const images=new Map(), frames=new Map();
function byId(id){return DATA.find(x=>x.id===id)||DATA[1]}
function crop(){return frames.get(detailId)||'45'}
function drawCover(){const image=images.get(detailId);$('coverFrame').dataset.frame=crop();$('localCover').hidden=!image;$('noCover').hidden=!!image;
 if(image){if($('localCover').getAttribute('src')!==image.url)$('localCover').setAttribute('src',image.url);$('coverNote').textContent='Yalnız bu demoda · '+image.w+' × '+image.h+' px'}
 else{$('localCover').removeAttribute('src');$('coverNote').textContent='Fotoğraf yüklenmez; yalnızca açık demoda görünür.'}
 $('removeCover').hidden=!image;
 document.querySelectorAll('[data-crop]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.crop===crop())));
}
function openContent(id,from){detailId=id;origin=from;go('detail')}
function drawCalendar(){
 const [start,lo,hi]=weeks[week];$('weekLabel').textContent=lo+'–'+hi+' Aralık';$('prevWeek').disabled=week===0;$('nextWeek').disabled=week===weeks.length-1;
 $('calDays').innerHTML=dow.map((d,j)=>{const n=start+j;if(n<lo||n>hi)return '<span aria-hidden="true"></span>';const has=DATA.some(r=>r.day===n);return '<button type="button" data-day="'+n+'" aria-label="'+n+' Aralık '+d+(has?' · içerik var':'')+'" aria-pressed="'+(day===n)+'"><small>'+d+'</small><b>'+n+'</b><i class="'+(has?'':'none')+'" aria-hidden="true"></i></button>'}).join('');
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
 $('agendaLabel').textContent=day?day+' Aralık':'Haftanın içerikleri';
 const items=DATA.filter(r=>r.day>=lo&&r.day<=hi&&(!day||r.day===day)&&(filter==='all'||r.type===filter));
 $('agenda').innerHTML=items.length?items.map((r,i)=>((!i||items[i-1].day!==r.day)?'<div class="micro agendaDate">'+r.day+' ARALIK</div>':'')+'<button class="mini agendaRow" type="button" data-card="'+r.id+'"><span><b>'+r.name+'</b><span class="sub" style="display:block">'+r.channel+(r.id==='orange'?' · '+names[state]:'')+'</span></span><span class="when">'+r.hour+' ›</span></button>').join(''):'<div class="brief">Bu seçimde örnek içerik yok.</div>';
}

let gridMode=false,profileOrder=true;
const isFeedCard=r=>r.type==='feed';
function drawGrid(){
 const posts=DATA.filter(isFeedCard).sort((a,b)=>profileOrder?b.day-a.day:a.day-b.day);
 const loaded=posts.filter(r=>images.has(r.id)).length;
 $('gridCount').textContent=posts.length+' örnek feed / Reels';
 $('gridMissing').textContent=(posts.length-loaded)+' kapak eksik';
 $('gridProfile').setAttribute('aria-pressed',String(profileOrder));$('gridChrono').setAttribute('aria-pressed',String(!profileOrder));
 $('gridExplain').textContent=profileOrder?'Yeni tarih sol üstte. Bu, gerçek Instagram profilinin değil, planın önizlemesi.':'İlk yayın sol üstte. Paylaşım sırasını tarihe göre kontrol et.';
 $('outsideGrid').textContent='Grid dışı: '+DATA.filter(r=>r.type==='story').length+' Story · '+DATA.filter(r=>r.type==='tt').length+' TikTok. İkisi de haftalık takvimde kalır.';
 const escGrid=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 $('tiles').innerHTML=posts.map(r=>{const img=images.get(r.id);return '<button class="monthTile'+(img?' withImg':'')+'" type="button" data-gridcard="'+r.id+'" aria-label="'+escGrid(r.day+' Aralık, '+r.name+(img?'':' · kapak eksik'))+'"><span class="gridDate">'+r.day+' ARA</span>'+(img?'<img src="'+escGrid(img.url)+'" alt="">':'')+'<span class="fakeTitle">'+escGrid(r.name)+'</span>'+(img?'':'<span class="missing">KAPAK EKSİK</span>')+'</button>'}).join('');
}
function calendarView(){const grid=gridMode;$('weeklyAgenda').hidden=grid;$('monthGrid').hidden=!grid;$('weekMode').setAttribute('aria-pressed',String(!grid));$('monthMode').setAttribute('aria-pressed',String(grid));if(grid)drawGrid();else drawCalendar()}
function drawDetail(){const r=byId(detailId),main=detailId==='orange';$('detailTitle').textContent=r.name;$('detailSeries').textContent=r.series;$('detailDate').textContent=r.day+' Ara · '+r.hour+' TSİ · '+r.channel;$('detailState').hidden=!main;$('mainExtras').hidden=!main;$('demoOther').hidden=main;$('back').textContent=origin==='calendar'?'← İçerik takvimi':'← Sıradaki işler';drawCover()}

function fillSmallCovers(){const image=images.get('orange');[['homeArt','homeCover'],['reviewArt','reviewCover']].forEach(([a,b])=>{const panel=$(a),i=$(b);if(!panel||!i)return;panel.classList.toggle('has-image',!!image);i.hidden=!image;if(image)i.setAttribute('src',image.url);else i.removeAttribute('src')})}
function paint(){fillSmallCovers();
 const reviewer=role==='reviewer', detail=!reviewer&&page==='detail', cal=!reviewer&&page==='calendar', sample=detailId!=='orange';
 $('asÜreten').setAttribute('aria-pressed',String(!reviewer));$('asİnceleyen').setAttribute('aria-pressed',String(reviewer));
 $('home').hidden=reviewer||detail||cal;$('detail').hidden=!detail;$('calendar').hidden=!cal;$('review').hidden=!reviewer;if(cal)calendarView();if(detail)drawDetail();
 $('inboxEmpty').hidden=state!=='draft';$('reviewCard').hidden=state==='draft';
 $('reviewLead').textContent=state==='pending'?'1 içerik kararını bekliyor.':state==='draft'?'Üreten’dan gelen işler burada görünür.':'Bekleyen onay yok. Son karar kartta.';
 $('bar').hidden=cal||(detail&&sample)||(reviewer&&state!=='pending');$('cta').hidden=reviewer;$('reviewActions').hidden=!(reviewer&&state==='pending');
 $('cta').disabled=detail&&['pending','approved'].includes(state);
 $('cta').textContent=!detail?'Sıradaki içeriği aç →':state==='pending'?'Onay bekliyor':state==='approved'?'Onaylandı ✓':state==='revision'?'Tekrar onaya gönder →':'Onaya gönder →';
 $('barNote').textContent=reviewer?'Karar yalnızca bu demoda kaydedilir.':!detail?'Örnek veri · canlı sisteme yazılmaz':state==='approved'?'Onaylandı · otomatik yayın yapılmaz':state==='pending'?'İnceleyen’ın kararı bekleniyor · demo':'İnceleyen’a gider · demo';
 document.querySelectorAll('.js-state').forEach(e=>{e.textContent=names[state];e.classList.toggle('prod',state==='draft');e.classList.toggle('rev',state==='revision')});
 $('submitNote').textContent=submitNote||'Not eklenmedi.';
 $('reviewCaption').textContent=$('caption').textContent;
 const status=state==='revision'||state==='approved';
 $('decisionCard').hidden=!status;$('decisionCard').classList.toggle('revise',state==='revision');
 $('decisionTitle').textContent=names[state];
 $('decisionText').textContent=state==='revision'?revisionNote:'Yayın yapılmadı; yalnızca içerik onaylandı.';
 $('receipt').hidden=state==='draft'||sample;$('receipt').classList.toggle('revise',state==='revision');
 $('receipt').querySelector('b').textContent=names[state]+' · Demo';
 $('receiptText').textContent=state==='revision'?'İnceleyen: '+revisionNote:state==='approved'?'İnceleyen onayladı. Otomatik yayın yapılmadı.':submitNote?'Gönderdiğin not: '+submitNote:'İnceleyen’ın kararı bekleniyor.';
}
function go(p){page=p;paint();window.scrollTo(0,0);$(role==='reviewer'?'reviewTitle':p==='detail'?'detailTitle':p==='calendar'?'calTitle':'homeTitle').focus({preventScroll:true})}
function switchRole(r){if(role===r)return;role=r;if(r==='editor'&&state!=='draft')openContent('orange','home');else go('home')}
function modal(title,desc,kind=''){
 last=document.activeElement;action=kind;$('dialogTitle').textContent=title;$('dialogDesc').textContent=desc;$('dialogLabel').textContent=kind?'KARAR · DEMO':'ÖNİZLEME';
 $('cancel').textContent=kind?'Vazgeç':'Kapat';$('noteField').hidden=!['send','revise'].includes(kind);$('confirm').hidden=!kind;
 $('confirm').textContent=kind==='revise'?'Düzeltmeye gönder':kind==='approve'?'Onayla':'Onaya gönder';
 $('noteLabel').textContent=kind==='revise'?'Üreten neyi düzeltmeli? (zorunlu)':'İnceleyen’a kısa not (isteğe bağlı)';$('note').value='';
 $('note').placeholder=kind==='revise'?'Örn. Kapakta ürünün tamamıyi kullanalım.':'Örn. Kapak için iki kare seçtim.';
 $('confirm').disabled=kind==='revise';$('screen').hidden=false;document.querySelector('.shell').inert=true;$('dialogTitle').focus();
}
function close(){document.querySelector('.shell').inert=false;$('screen').hidden=true;action='';if(last&&!last.disabled)last.focus()}
$('asÜreten').onclick=()=>switchRole('editor');$('asİnceleyen').onclick=()=>switchRole('reviewer');
$('open').onclick=()=>openContent('orange','home');$('back').onclick=()=>go(origin);
$('cta').onclick=()=>page==='home'?openContent('orange','home'):modal('Yeni ürün tanıtımı onaya gitsin mi?','Bu deneme kimseye mesaj atmaz ve Notion’a yazmaz.','send');
$('approve').onclick=()=>{if(state==='pending')modal('Yeni ürün tanıtımı’ı onayla','Üreten kartta onayı görür. Bu işlem içeriği yayınlamaz.','approve')};
$('revise').onclick=()=>{if(state==='pending')modal('Düzeltme iste','Notun aynı içerik kartında Üreten’ya gösterilir.','revise')};
$('note').oninput=()=>{if(action==='revise')$('confirm').disabled=!$('note').value.trim()};
$('cancel').onclick=close;$('screen').onclick=e=>{if(e.target===$('screen'))close()};
document.addEventListener('keydown',e=>{if($('screen').hidden)return;if(e.key==='Escape'){e.preventDefault();close();return}if(e.key==='Tab'){const items=[$('note'),$('cancel'),$('confirm')].filter(x=>!x.hidden&&!x.disabled&&!x.closest('[hidden]'));const i=items.indexOf(document.activeElement);if(i===-1||(!e.shiftKey&&i===items.length-1)||(e.shiftKey&&i===0)){e.preventDefault();items[e.shiftKey?items.length-1:0]?.focus()}}});
$('confirm').onclick=()=>{
 const n=$('note').value.trim();
 if(action==='send'&&role==='editor'&&['draft','revision'].includes(state)){submitNote=n;revisionNote='';state='pending'}
 else if(action==='revise'&&role==='reviewer'&&state==='pending'&&n){revisionNote=n;state='revision'}
 else if(action==='approve'&&role==='reviewer'&&state==='pending'){state='approved'}
 else return;
 close();paint();const result=$((role==='editor')?'receipt':'decisionCard');
 result.scrollIntoView({block:'nearest'});result.tabIndex=-1;result.focus({preventScroll:true});
};
document.querySelectorAll('[data-file]').forEach(b=>b.onclick=()=>{const c=b.dataset.file==='canva';modal(c?'Canva · Carousel şablonu':'Drive · Ham çekim','Bu demoda gerçek dosya açılmaz.')});
document.querySelectorAll('[data-other]').forEach(b=>b.onclick=()=>openContent(b.dataset.other.includes('Cumartesi')?'saturday':'mood','home'));
$('calOpen').onclick=()=>go('calendar');
$('weekMode').onclick=()=>{gridMode=false;calendarView()};
$('monthMode').onclick=()=>{gridMode=true;calendarView()};
$('gridProfile').onclick=()=>{profileOrder=true;drawGrid()};
$('gridChrono').onclick=()=>{profileOrder=false;drawGrid()};
$('tiles').onclick=e=>{const b=e.target.closest('[data-gridcard]');if(b)openContent(b.dataset.gridcard,'calendar')};$('calBack').onclick=()=>go('home');
$('prevWeek').onclick=()=>{if(week>0){week--;day=null;drawCalendar()}};
$('nextWeek').onclick=()=>{if(week<weeks.length-1){week++;day=null;drawCalendar()}};
$('calDays').onclick=e=>{const b=e.target.closest('[data-day]');if(b){day=day===Number(b.dataset.day)?null:Number(b.dataset.day);drawCalendar();$('calDays').querySelector('[data-day="'+b.dataset.day+'"]')?.focus()}};
$('agenda').onclick=e=>{const b=e.target.closest('[data-card]');if(b)openContent(b.dataset.card,'calendar')};
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;drawCalendar()});
document.querySelectorAll('[data-crop]').forEach(b=>b.onclick=()=>{frames.set(detailId,b.dataset.crop);drawCover()});
$('coverInput').onchange=e=>{const f=e.target.files?.[0],id=detailId;e.target.value='';if(!f)return;
 if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>10*1024*1024){$('coverNote').textContent='JPEG, PNG veya WebP seç (en fazla 10 MB).';return}
 const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{const old=images.get(id);if(old)URL.revokeObjectURL(old.url);images.set(id,{url,w:img.naturalWidth,h:img.naturalHeight});if(detailId===id)drawCover();fillSmallCovers()};
 img.onerror=()=>{URL.revokeObjectURL(url);if(detailId===id)$('coverNote').textContent='Bu görsel açılamadı. Başka bir dosya dene.'};img.src=url;
};
$('removeCover').onclick=()=>{const a=images.get(detailId);if(a)URL.revokeObjectURL(a.url);images.delete(detailId);drawCover();fillSmallCovers()};

function say(t){clearTimeout(timer);$('toast').textContent=t;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,1600)}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('caption').textContent);say('Caption kopyalandı')}catch{const r=document.createRange();r.selectNodeContents($('caption'));const s=window.getSelection();s.removeAllRanges();s.addRange(r);say('Caption seçildi; kopyalayabilirsin.')}};
paint();
;
window.addEventListener('message',e=>{if(e.source!==parent||e.data?.treeraDemo!=='role')return;const r=e.data.role;if((r==='editor'||r==='reviewer')&&r!==role)switchRole(r);});parent.postMessage({treeraDemo:'ready'},'*');window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('screen').hidden)parent.postMessage({treeraDemo:'escape'},'*');},true);
