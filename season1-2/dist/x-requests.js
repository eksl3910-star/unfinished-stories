

(()=>{
XI.mail=XI.mail||'M3.5 6.5h17v11h-17ZM3.5 6.5 12 13l8.5-6.5';
xs.dmAccepted=Array.isArray(xs.dmAccepted)?xs.dmAccepted:[];xs.dmDeleted=Array.isArray(xs.dmDeleted)?xs.dmDeleted:[];
const isReq=d=>d.request&&!xs.dmAccepted.includes(d.id);
const reqs=()=>xLive(X_DMS).filter(d=>isReq(d)&&!xs.dmDeleted.includes(d.id));
const baseRows=xDmRows;xDmRows=function(){const keep=X_DMS.slice();const hidden=new Set(X_DMS.filter(d=>isReq(d)||xs.dmDeleted.includes(d.id)).map(d=>d.id));
 X_DMS.splice(0,X_DMS.length,...keep.filter(d=>!hidden.has(d.id)));let html;try{html=baseRows();}finally{X_DMS.splice(0,X_DMS.length,...keep);}
 const r=reqs();if(!r.length)return html;const unread=r.filter(d=>!d.read&&!xs.readDm.includes(d.id)).length;
 return B('x-dm-requests',`<span class="xr-ico">${xi('mail')}</span><span class="x-dm-copy"><span><b>쪽지 요청</b>${unread?`<small class="xr-count">${unread}</small>`:''}</span><p>${esc(xAccount(r[0].by).name)}님${r.length>1?` 외 ${r.length-1}명`:''}대사 7573</p></span>`,'class="x-dm-row xr-entry"')+html;};
function reqList(){current='x';xTab='chat';render(`<div class="app-page x-page"><header class="x-top x-detail-top">${B('x-chat-tab',xi('back'),'aria-label="뒤로"')}<h1>쪽지 요청</h1><span class="x-top-gap"></span></header><div class="content x-scroll">${reqs().map(d=>{const a=xAccount(d.by),last=d.lines.filter(l=>l[0]!=='time').at(-1)?.[1]||'',un=!d.read&&!xs.readDm.includes(d.id);
 return B('x-dm',`${xAvatar(d.by)}<span class="x-dm-copy"><span><b>${esc(a.name)}</b><small class="${un?'x-unread':''}">${esc(d.ago)}</small></span><p class="${un?'x-unread':''}">${esc(last)}</p></span>`,`data-id="${d.id}" class="x-dm-row ${un?'has-dot':''}"`);}).join('')||'<div class="x-empty"><b>쪽지 요청 없음</b></div>'}</div>${xTabbar()}</div>`,'white');}
extraActions['x-dm-requests']=reqList;
extraActions['x-chat-tab']=()=>xChat();
const baseDm=xDm;xDm=function(id){baseDm(id);const d=X_DMS.find(x=>x.id===id);if(!d||!isReq(d))return;const a=xAccount(d.by);
 S.querySelectorAll('.x-detail-top [data-a="x-call"]').forEach(b=>b.remove());S.querySelector('.x-detail-top [data-a="x-back"]')?.setAttribute('data-a','x-dm-requests');
 S.querySelector('.x-detail-top')?.insertAdjacentHTML('beforeend',B('x-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M5.6 18.4 18.4 5.6"/></svg>','class="xr-block" aria-label="차단"'));
 S.querySelector('#x-dm-form')?.replaceWith(Object.assign(document.createElement('div'),{className:'xr-ask',innerHTML:`<p><b>@${esc(a.handle)}</b> 대사 7574</p><div>${B('xr-delete','삭제',`data-id="${id}" class="xr-del"`)}${B('xr-accept','수락',`data-id="${id}" class="xr-ok"`)}</div>`}));};

extraActions['x-dm']=id=>xDm(id);
extraActions['xr-accept']=id=>{if(!xs.dmAccepted.includes(id))xs.dmAccepted.push(id);xSave();xDm(id);};
extraActions['xr-delete']=id=>{if(!xs.dmDeleted.includes(id))xs.dmDeleted.push(id);xSave();reqs().length?reqList():xChat();};
})();

(()=>{const BAIT='대사 3365',LAUGH='대사 7575';let pending=false;
 const isBait=d=>!!d&&(d.lines||[]).some(l=>l[0]==='them'&&l[1]===BAIT);

 xDmThread=function(d,id){let out='',prev='';for(const [who,t] of d.lines){if(who==='time'){out+=`<p class="x-dm-time">${esc(t)}</p>`;prev='';continue;}out+=`<p class="x-bubble ${who==='me'?'me':''} ${prev===who?'cont':''}">${esc(t)}</p>`;prev=who;}
  let lastAt=0;for(const m of xs.dm[id]||[]){const msg=typeof m==='string'?{t:m,at:0}:m,who=msg.them?'them':'me';if(msg.at&&msg.at-lastAt>3600000){out+=`<p class="x-dm-time">${xStamp(new Date(msg.at))}</p>`;prev='';}if(msg.at)lastAt=msg.at;out+=`<p class="x-bubble ${who==='me'?'me':''} ${prev===who?'cont':''}">${esc(msg.t)}</p>`;prev=who;}return out;};
 const check=id=>{if(pending||xs.dmBaitLaughed)return;const d=X_DMS.find(x=>x.id===id);if(!isBait(d))return;const last=(xs.dm[id]||[]).filter(m=>m&&!m.them).at(-1);if(!last||!(last.at>Date.now()-60000))return;
  pending=true;setTimeout(()=>{pending=false;if(xs.dmBaitLaughed)return;xs.dmBaitLaughed=true;(xs.dm[id]=xs.dm[id]||[]).push({t:LAUGH,at:Date.now(),them:true});
   xs.readDm=(xs.readDm||[]).filter(x=>x!==id);xSave();if(current==='x'&&xDmId===id&&S.querySelector('#x-dm-scroll'))xDm(id);},2200);};
 const dm0=xDm;xDm=function(id){const r=dm0.apply(this,arguments);check(id);return r;};
 extraActions['x-dm']=id=>xDm(id);})();
