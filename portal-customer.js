/* portal-customer.html davranış katmanı. Sayfa stilleri eşleşen CSS dosyasında. */
const $=id=>document.getElementById(id), V=['overview','calendar','deliverables','requests'];
const names={pending:'Onay bekliyor',approved:'Onaylandı',revision:'Düzeltme istendi'};
let state='pending',decision='',last,revisionNote='',requests=[];
function render(){
 for(const id of ['overviewStatus','deliverableStatus']){$(id).textContent=names[state];$(id).classList.toggle('pending',state==='pending');$(id).classList.toggle('rev',state==='revision')}
 $('nextTitle').textContent=state==='pending'?'Yeni ürün tanıtımı onayını bekliyor':state==='approved'?'Taslak onaylandı; yayın planı değişmedi':'Düzeltme notun taslakta görünüyor';
 $('decisionActions').hidden=state!=='pending';
 $('decisionLog').textContent=state==='approved'?'Taslak onaylandı. Yayın yapılmadı.':state==='revision'?'Düzeltme notun: '+revisionNote:'';
}
function go(key){if(!V.includes(key))return;for(const view of V)$(view).hidden=view!==key;document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===key)))}
function track(type,text){
 $('latest').textContent=text;
 if(window.parent!==window)window.parent.postMessage({treeraCustomerDemo:'change',type,text},'*');
}
function begin(kind){
 if(state!=='pending')return;
 decision=kind;last=document.activeElement;$('decisionTitle').textContent=kind==='revision'?'Neyi değiştirelim?':'Taslağı onaylıyor musun?';
 $('decisionCopy').textContent=kind==='revision'?'Notun, bu örnek taslakta görünür.':'Onay durumu güncellenir. Yayın yapılmaz.';
 $('revisionField').hidden=kind!=='revision';$('revisionText').value='';$('confirm').textContent=kind==='revision'?'Düzeltmeyi kaydet':'Onayla';$('confirm').disabled=kind==='revision';
 $('overlay').hidden=false;$('app').inert=true;$('decisionTitle').focus();
}
function close(){$('overlay').hidden=true;$('app').inert=false;decision='';last?.focus()}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>go(b.dataset.view));
$('openReview').onclick=$('calendarReview').onclick=()=>go('deliverables');$('openRequests').onclick=()=>go('requests');
$('approve').onclick=()=>begin('approved');$('revision').onclick=()=>begin('revision');$('cancel').onclick=close;
$('revisionText').oninput=()=>{$('confirm').disabled=!$('revisionText').value.trim()};
$('confirm').onclick=()=>{if(!decision||state!=='pending')return;const n=$('revisionText').value.trim();if(decision==='revision'&&!n)return;
 state=decision;revisionNote=state==='revision'?n:'';close();render();$('decisionLog').focus();
 track('decision',state==='approved'?'Yeni ürün tanıtımı: müşteri onayı (demo).':'Yeni ürün tanıtımı: müşteri düzeltme istedi (demo). '+n);};
$('requestText').oninput=()=>{$('sendRequest').disabled=!$('requestText').value.trim()||requests.length>=20};
$('sendRequest').onclick=()=>{const n=$('requestText').value.trim();if(!n||n.length>500||requests.length>=20)return;
 const kind=$('requestType').value;requests.unshift({kind,n});$('requestsEmpty').hidden=true;const row=document.createElement('div');row.className='event';
 const title=document.createElement('b');title.textContent=kind+' · Kaydedildi';const detail=document.createElement('p');detail.textContent=n;row.append(title,detail);$('requestLog').prepend(row);
 $('requestText').value='';$('sendRequest').disabled=true;$('formStatus').textContent='Örnek talep kaydedildi; bildirim gönderilmedi.';track('request',kind+' (demo): '+n);
};
$('theme').onclick=()=>{const next=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=next;$('theme').setAttribute('aria-label',next==='light'?'Koyu temaya geç':'Açık temaya geç')};
document.addEventListener('keydown',e=>{if(e.key==='Tab'&&!$('overlay').hidden){
 const items=[$('revisionText'),$('cancel'),$('confirm')].filter(el=>!el.disabled&&el.getClientRects().length);
 const at=items.indexOf(document.activeElement);
 if(at<0||(e.shiftKey?at===0:at===items.length-1)){e.preventDefault();items[e.shiftKey?items.length-1:0]?.focus()}
 return;
}
if(e.key!=='Escape')return;
if(!$('overlay').hidden){e.preventDefault();e.stopPropagation();close()}
else if(window.parent!==window)window.parent.postMessage({treeraCustomerDemo:'close'},'*')});
render();
