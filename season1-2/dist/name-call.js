

(()=>{if(!window.TUS_LAB)return;
const given=()=>String(state.name||'').trim();

const voc=n=>{const c=n.charCodeAt(n.length-1);if(c<0xac00||c>0xd7a3)return n;return n+((c-0xac00)%28?'아':'야');};

const CALLS=[['dh','야','bare'],['sy','대사 318','voc'],['sy','대사 667','voc'],['sy','대사 668','voc'],['sy','대사 669','voc'],
 ['yj','대사 670','voc'],['yj','대사 671','voc']];
const tr=k=>{try{return I18N.t(k);}catch(e){return k;}};

const lineOf=(n,[,t,how])=>how==='bare'?n:voc(n)+' '+t;
function registerAll(){const n=given();if(!n||typeof I18N==='undefined')return;let loc='ko';try{loc=localStorage.getItem('unfinished-language-v1')||'ko';}catch(e){}if(loc==='ko')return;
 const sep={ja:'、','zh-CN':'，',en:', '}[loc]||' ',map={};for(const c of CALLS)map[lineOf(n,c)]=c[2]==='bare'?n:n+sep+tr(c[1]);I18N.register(loc,map);}
registerAll();
const push0=stPush;stPush=function(conv,who,text,...rest){const n=prefs.nameCall===false?'':given();
 if(n&&who==='them'&&typeof text==='string'){const hit=CALLS.find(([c,t])=>c===conv&&t===text);
  if(hit){text=lineOf(n,hit);registerAll();}}
 return push0.call(this,conv,who,text,...rest);};

const onb=()=>{const row=document.querySelector('#setup-form .onb-name-row');if(!row||document.getElementById('nc-opt'))return;
 row.insertAdjacentHTML('afterend',`<label class="nc-opt"><input type="checkbox" id="nc-opt" ${prefs.nameCall===false?'':'checked'}><span>${esc(tr('대사 672'))}</span></label>`);};
new MutationObserver(onb).observe(document.body,{childList:true,subtree:true});onb();
document.addEventListener('submit',e=>{if(e.target?.id!=='setup-form')return;const c=document.getElementById('nc-opt');if(c){prefs.nameCall=c.checked;savePrefs();}},true);
const gd=extraActions['general-detail'];extraActions['general-detail']=function(id){const r=gd.apply(this,arguments);if(id!=='about')return r;
 const er=S.querySelector('[data-a="erase-open"]');if(er&&!S.querySelector('[data-a="name-call-toggle"]')){const c=er.cloneNode(true);c.dataset.a='name-call-toggle';
  const walk=n=>{for(const x of n.childNodes){if(x.nodeType===3&&x.textContent.trim()){x.textContent=tr('대사 673')+' · '+tr(prefs.nameCall===false?'끔':'켬');return true;}if(x.nodeType===1&&walk(x))return true;}return false;};walk(c);
  er.parentElement.insertBefore(c,er);}return r;};
extraActions['name-call-toggle']=()=>{prefs.nameCall=prefs.nameCall===false;savePrefs();extraActions['general-detail']('about');};
{const st=document.createElement('style');st.textContent='.nc-opt{display:flex;align-items:center;gap:8px;margin:10px 2px 2px;font-size:14px;color:inherit;opacity:.85}.nc-opt input{width:18px;height:18px;accent-color:#0a84ff;margin:0}';try{document.head.append(st);}catch(e){}}
if(typeof I18N!=='undefined'){const T=[['대사 672','대사 674','대사 675','대사 676'],['대사 673','Call me by name','대사 677','대사 678'],['켬','On','オン','开'],['끔','Off','オフ','关']];
 const en={},ja={},zh={};for(const [k,e,j,z] of T){en[k]=e;ja[k]=j;zh[k]=z;}I18N.register('en',en);I18N.register('ja',ja);I18N.register('zh-CN',zh);}
})();
