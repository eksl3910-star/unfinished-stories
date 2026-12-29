

(()=>{
const css=`.ne-group .ne-row{display:flex;align-items:center;gap:12px;min-height:44px;padding:0 16px}
.ne-group .ne-row+.ne-row{border-top:.5px solid rgba(84,84,88,.45)}
.ne-group .ne-row span{width:44px;flex-shrink:0;font-size:17px}
.ne-group .ne-row input{flex:1;min-width:0;height:44px;border:0;background:transparent;color:inherit;font:inherit;font-size:17px;outline:0}
.ne-group .ne-row button{flex-shrink:0;width:20px;height:20px;border:0;border-radius:50%;background:#8e8e93;color:#1c1c1e;font-size:13px;line-height:20px;padding:0;cursor:pointer}
.ne-group .ne-row button[hidden]{display:none}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const base=extraActions['general-detail'];
extraActions['general-detail']=id=>{base(id);if(id!=='about')return;
 /* the 이름 row opens the editor instead of doing nothing */
 const row=[...S.querySelectorAll('.ios-row')].find(r=>r.querySelector('.row-label')?.textContent.trim()===(typeof I18N!=='undefined'?I18N.t('이름'):'이름')||r.querySelector('.row-label')?.textContent.trim()==='이름');
 if(row)row.dataset.a='name-edit';};
extraActions['name-edit-back']=()=>extraActions['general-detail']('about');
extraActions['name-edit']=()=>{
 const field=(id,label,max,val)=>`<label class="ne-row"><span>${label}</span><input id="${id}" maxlength="${max}" value="${esc(val||'')}" autocomplete="off" data-i18n-user><button type="button" class="ne-clear" data-for="${id}" aria-label="지우기" ${val?'':'hidden'}>✕</button></label>`;
 darkPage('이름',`<div class="ios-group ne-group">${field('ne-family','성',6,state.familyName)}${field('ne-name','이름',12,state.name)}</div>`,'name-edit-back');
 const fam=S.querySelector('#ne-family'),nm=S.querySelector('#ne-name');
 const store=()=>{const f=fam.value.trim(),n=nm.value.trim();if(!n||(!f&&state.familyName))return; /* 성 may stay empty only for players who never had one */if(f===(state.familyName||'')&&n===(state.name||''))return;
  state.familyName=f;state.name=n;save();try{rebuildRecords();}catch(e){}};
 for(const el of [fam,nm]){el.addEventListener('input',()=>{const x=S.querySelector(`.ne-clear[data-for="${el.id}"]`);/* gone when the page was left while a letter was still being composed */if(x)x.hidden=!el.value;store();});
  el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();el.blur();}});}
 S.querySelectorAll('.ne-clear').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();const el=S.querySelector('#'+b.dataset.for);el.value='';b.hidden=true;el.focus();}));
 setTimeout(()=>nm.focus(),60);};
if(typeof I18N!=='undefined'){const T=[['성','姓','姓','Last Name'],['지우기','消去','清除','Clear']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}
})();
