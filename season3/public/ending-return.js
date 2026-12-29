

(()=>{
const RE=/^(unfinished-|iphone-story-|nv-real$|pause-clock$|x-live$|x-key-seen$|x-mine-g$|tus-(endings|pid|psig|wallpaper)$)/;
const KEEP=new Set(['tus-endings','tus-pid','tus-psig','unfinished-language-v1','pause-clock']);
const gameKeys=()=>{try{return Object.keys(localStorage).filter(k=>RE.test(k)&&!KEEP.has(k));}catch(e){return [];}};
const tr=k=>{try{return I18N.t(k);}catch(e){return k;}};
let dbp=null;
const db=()=>dbp||(dbp=new Promise((ok,no)=>{try{const r=indexedDB.open('tus-ending-snaps',1);r.onupgradeneeded=()=>{try{r.result.createObjectStore('s',{keyPath:'id'});}catch(e){}};
 r.onsuccess=()=>{const d=r.result;d.onversionchange=()=>{try{d.close();}catch(e){}dbp=null;};d.onclose=()=>{dbp=null;};ok(d);};r.onerror=()=>{dbp=null;no(r.error);};}catch(e){dbp=null;no(e);}}));
const put=v=>db().then(d=>new Promise((ok,no)=>{const tx=d.transaction('s','readwrite');tx.objectStore('s').put(v);tx.oncomplete=ok;tx.onerror=()=>no(tx.error);}));
const all=()=>db().then(d=>new Promise(ok=>{const q=d.transaction('s').objectStore('s').getAll();q.onsuccess=()=>ok(q.result||[]);q.onerror=()=>ok([]);})).catch(()=>[]);
const get=id=>db().then(d=>new Promise(ok=>{const q=d.transaction('s').objectStore('s').get(id);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null);})).catch(()=>null);
/* keep the moment once its card is up (also right away for a play that is already at an ending) */
let kept='';


const savedAt=id=>{try{const st=JSON.parse(localStorage.getItem('iphone-story-v2')||'{}').story;return !!(st&&st.ending===id&&st.titleShown);}catch(e){return false;}};
function snap(){try{const s=ST();if(!s?.ending||!s.titleShown)return;const tag=s.ending+'|'+(s.startedAt||0);if(kept===tag)return;try{save();}catch(e){}
 if(!savedAt(s.ending))return;kept=tag;
 const keys={};for(const k of gameKeys())keys[k]=localStorage.getItem(k);put({id:s.ending,at:Date.now(),keys}).catch(()=>{kept='';});}catch(e){}}
setInterval(snap,4000);setTimeout(snap,2500);
/* time stamps (ms since 1970, this decade) move by the time passed since the moment was kept */
function shift(txt,delta){let v;try{v=JSON.parse(txt);}catch(e){return txt;}
 const f=x=>{if(Array.isArray(x))return x.map(f);if(x&&typeof x==='object'){for(const k of Object.keys(x))x[k]=f(x[k]);return x;}if(typeof x==='number'&&x>1.6e12&&x<2.3e12)return Math.round(x+delta);return x;};
 try{return JSON.stringify(f(v));}catch(e){return txt;}}
function restore(id){get(id).then(sn=>{if(!sn)return;const delta=Date.now()-sn.at;
 try{for(const k of gameKeys())localStorage.removeItem(k);for(const [k,v] of Object.entries(sn.keys))if(typeof v==='string')localStorage.setItem(k,shift(v,delta));}catch(e){}
  
 try{const o=JSON.parse(localStorage.getItem('iphone-story-v2')||'{}');if(o.story&&o.story.ending){o.story.titleShown=o.story.titleShown||Date.now();o.story.endCardClosed=Date.now();localStorage.setItem('iphone-story-v2',JSON.stringify(o));}}catch(e){}
 kept=id+'|restored';try{window.stCloseShots?.();}catch(e){}
 /* the 1-second story tickers must not write the old play back before the reload */
 try{Storage.prototype.setItem=function(){};}catch(e){}location.reload();});}
/* 엔딩 모음: the button on each ending that has a kept moment */
const eo=extraActions['endings-open'];extraActions['endings-open']=function(){const r=eo.apply(this,arguments);
 all().then(list=>{const page=document.querySelector('.ec-page');if(!page)return;const ids=Object.keys(END_META),rows=[...page.querySelectorAll('.ec-row')];
  for(const sn of list){const row=rows[ids.indexOf(sn.id)];if(!row||row.querySelector('.er-box'))continue;
   row.insertAdjacentHTML('beforeend',`<div class="er-box">${B('ending-return-ask',esc(tr('이 엔딩으로 돌아가기')),`data-id="${esc(sn.id)}" class="er-btn"`)}</div>`);}});
 return r;};
extraActions['ending-return-ask']=(id,el)=>{const box=el?.closest?.('.er-box');if(!box)return;
 box.innerHTML=`<p class="er-warn">${esc(tr('지금 진행 중인 기록 대신, 이 엔딩을 본 순간으로 돌아갑니다.'))}</p>${B('ending-return-go',esc(tr('돌아가기')),`data-id="${esc(id)}" class="er-btn er-go"`)}${B('ending-return-cancel',esc(tr('취소')),'class="er-btn er-cancel"')}`;};
extraActions['ending-return-go']=id=>restore(id);
extraActions['ending-return-cancel']=()=>extraActions['endings-open']();
const st=document.createElement('style');st.textContent=`.er-box{margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.er-btn{border:0;border-radius:14px;padding:6px 12px;font-size:13px;font-weight:600;background:rgba(255,255,255,.12);color:#fff;cursor:pointer}
.er-go{background:#0a84ff}.er-cancel{background:transparent;color:#aeaeb2}.er-warn{width:100%;margin:0 0 4px!important;font-size:12.5px!important;color:#c7c7cc}`;
try{document.head.append(st);}catch(e){}
if(typeof I18N!=='undefined'){const T=[['이 엔딩으로 돌아가기','Go back to this ending','このエンディングに戻る','回到这个结局'],
 ['지금 진행 중인 기록 대신, 이 엔딩을 본 순간으로 돌아갑니다.','Your current play will be replaced by the moment you saw this ending.','今の進行の代わりに、このエンディングを見た瞬間に戻ります。','当前的进度将被替换为看到这个结局的那一刻。'],
 ['돌아가기','Go back','戻る','返回'],['취소','Cancel','キャンセル','取消']];
 const en={},ja={},zh={};for(const [k,e,j,z] of T){en[k]=e;ja[k]=j;zh[k]=z;}I18N.register('en',en);I18N.register('ja',ja);I18N.register('zh-CN',zh);}
})();
