/* KakaoTalk: double-tap a message to leave a heart, press and hold for the message menu with the reaction bar.
   Reactions and "delete for me" are kept per message (conversation + time + text). */
(()=>{
const R=()=>state.kkReact||(state.kkReact={}),H=()=>state.kkHidden||(state.kkHidden={});
const EMO=['❤️','👍','✅','😆','😮','😢'];
const CHECK='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#3b82f6"/><path d="m7.5 12.3 3 3 6-6.3" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const show=e=>e==='✅'?`<i class="kk-check">${CHECK}</i>`:e;
const ADD='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M19.5 11.5A7.8 7.8 0 1 1 12.5 4.2"/><path d="M8.6 10v.6M13.6 10v.6M8.2 14.2c2 1.9 4.4 1.9 6.4 0M19 2.8v5.4M16.3 5.5h5.4"/></svg>';
function keyOf(msg,seen){const b=msg.querySelector('.balloon'),t=msg.querySelector('.msg-time')?.textContent||'';const base=person+'|'+(msg.classList.contains('me')?'me':'them')+'|'+(b?.textContent||'');const n=(seen[base]=(seen[base]||0)+1);return base+'|'+n;}
function decorate(){const sc=$('#chat-scroll');if(!sc||current!=='chat')return;const seen={};
 sc.querySelectorAll('.msg').forEach(msg=>{const b=msg.querySelector('.balloon');if(!b)return;const k=keyOf(msg,seen);msg.dataset.kk=k;
  if(H()[k]){msg.hidden=true;return;}
  const r=R()[k];let row=msg.querySelector('.kk-reacts');
  if(!r){row?.remove();return;}
  const html=`${B('kk-react-toggle',`${show(r)}<b>1</b>`,`data-id="${esc(k)}" class="kk-pill mine"`)}${B('kk-react-add',ADD,`data-id="${esc(k)}" class="kk-add" aria-label="공감 추가"`)}`;
  if(!row){row=document.createElement('div');row.className='kk-reacts';msg.querySelector('.message-col')?.append(row);}
  if(row.dataset.v!==r){row.dataset.v=r;row.innerHTML=html;row.querySelector('.kk-pill')?.classList.add('pop');}});
 sc.dataset.kkDone=sc.childElementCount;}
function setReact(k,e){const cur=R()[k];if(cur===e||e===null)delete R()[k];else R()[k]=e;save();decorate();}
/* gestures on balloons */
let press=null,lastTap={k:'',t:0};
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('#chat-scroll .balloon');if(!b||current!=='chat')return;const msg=b.closest('.msg');
 press={b,msg,x:e.clientX,y:e.clientY,done:false,timer:setTimeout(()=>{if(!press)return;press.done=true;b.classList.add('kk-held');navigator.vibrate?.(8);menu(msg);},430)};},true);
document.addEventListener('pointermove',e=>{if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>9){clearTimeout(press.timer);press=null;}},true);
document.addEventListener('pointerup',e=>{if(!press)return;const p=press;press=null;clearTimeout(p.timer);if(p.done){e.preventDefault();return;}
 const k=p.msg.dataset.kk,now=Date.now();if(k&&lastTap.k===k&&now-lastTap.t<320){lastTap={k:'',t:0};setReact(k,R()[k]==='❤️'?null:'❤️');}else lastTap={k,t:now};},true);
document.addEventListener('pointercancel',()=>{if(press){clearTimeout(press.timer);press=null;}},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest?.('#chat-scroll .balloon'))e.preventDefault();},true);
/* the menu: the pressed message stays bright over a dimmed chat, with the list and the reaction bar beside it */
const IC={copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',sel:'<path d="M6 4h12M12 4v16M4 3v4M20 17v4"/>',reply:'<path d="M6 4v7a4 4 0 0 0 4 4h10M16 11l4 4-4 4"/>',share:'<path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',me:'<circle cx="12" cy="12" r="9"/><path d="M8.5 9v6h3M14 9v6M14 12h2.5"/>',gpt:'<path d="M12 3.5a4 4 0 0 1 3.9 3 4 4 0 0 1 3.3 6 4 4 0 0 1-3.9 6.9 4 4 0 0 1-6.6 0 4 4 0 0 1-3.9-6.9 4 4 0 0 1 3.3-6 4 4 0 0 1 3.9-3z"/><path d="M12 8v8M8.5 10l7 4M15.5 10l-7 4"/>',notice:'<path d="M4 10v4h3l7 4V6L7 10zM18 9a4 4 0 0 1 0 6"/>',mark:'<path d="M4 6a2 2 0 0 1 2-2h9l5 8-5 8H6a2 2 0 0 1-2-2z"/>',cap:'<path d="M7 3v14h14M3 7h14v14"/>',del:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>'};
const ROWS=[['copy','복사'],['sel','선택 복사'],['reply','답장'],['share','공유'],['me','나에게'],['gpt','ChatGPT'],['notice','공지'],['mark','책갈피 설정'],['cap','캡처'],['del','삭제']];
function menu(msg){const k=msg.dataset.kk,b=msg.querySelector('.balloon');if(!k||!b)return;const br=b.getBoundingClientRect(),mine=msg.classList.contains('me');
 O.hidden=false;O.className='overlay kk-menu-overlay';const gr=O.getBoundingClientRect();
 const list=`<div class="kk-menu">${ROWS.map(([a,t])=>B('kk-menu-do',`<span>${t}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[a]}</svg>`,`data-id="${a}" class="${a==='del'?'danger':''}"`)).join('')}</div>`;
 const bar=`<div class="kk-bar">${EMO.map(e=>B('kk-menu-react',show(e),`data-id="${e}" class="${R()[k]===e?'on':''}"`)).join('')}${B('kk-menu-do','<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff"/><path d="M12 7v10M7 12h10" stroke="#222" stroke-width="2" stroke-linecap="round"/></svg>','data-id="more" class="kk-more"')}</div>`;
 O.innerHTML=`<div class="kk-dim" data-a="kk-menu-close"></div><div class="kk-lift ${mine?'me':''}" style="left:${br.left-gr.left}px;top:${br.top-gr.top}px;width:${br.width}px">${b.outerHTML}</div><div class="kk-stack" data-key="${esc(k)}">${list}${bar}</div>`;
 {const cs=getComputedStyle(b),cl=O.querySelector('.kk-lift .balloon');if(cl)cl.style.cssText=`background:${cs.backgroundColor};color:${cs.color};padding:${cs.padding};border-radius:${cs.borderRadius};font-size:${cs.fontSize};line-height:${cs.lineHeight};width:${br.width}px;box-sizing:border-box;margin:0`;}
 const st=O.querySelector('.kk-stack'),h=st.offsetHeight,W=gr.width,sw=Math.min(W-40,300);st.style.width=sw+'px';
 let top=br.top-gr.top-h-10;if(top<52){top=br.bottom-gr.top+10;st.classList.add('below');}top=Math.max(52,Math.min(top,gr.height-h-20));
 st.style.top=top+'px';st.style.left=(mine?Math.max(12,br.right-gr.left-sw):Math.min(W-sw-12,Math.max(12,br.left-gr.left)))+'px';O.dataset.key=k;}
function closeMenu(){S.querySelectorAll('.kk-held').forEach(x=>x.classList.remove('kk-held'));O.classList.add('kk-out');setTimeout(()=>{if(O.classList.contains('kk-menu-overlay')){O.hidden=true;O.className='overlay';O.innerHTML='';}},140);}
Object.assign(extraActions,{
 'kk-menu-close':()=>closeMenu(),
 'kk-menu-react':e=>{const k=O.dataset.key;closeMenu();setTimeout(()=>setReact(k,e),60);},
 'kk-menu-do':a=>{const k=O.dataset.key;const msg=$('#chat-scroll')?.querySelector(`.msg[data-kk="${CSS.escape(k)}"]`);const text=msg?.querySelector('.balloon')?.textContent||'';
  if(a==='copy'||a==='sel')navigator.clipboard?.writeText(text).catch(()=>{});
  if(a==='del'){H()[k]=1;save();}
  if(a==='reply'){const inp=$('#message-input');setTimeout(()=>inp?.focus(),160);}
  closeMenu();setTimeout(decorate,150);},
 'kk-react-toggle':k=>setReact(k,null),
 'kk-react-add':k=>{const msg=$('#chat-scroll')?.querySelector(`.msg[data-kk="${CSS.escape(k)}"]`);if(msg)menu(msg);}});
const baseChat=chat;chat=function(...a){const r=baseChat.apply(this,a);decorate();return r;};
setInterval(()=>{const sc=$('#chat-scroll');if(sc&&current==='chat'&&(sc.dataset.kkDone!==String(sc.childElementCount)||sc.querySelector('.msg:not([data-kk])')))decorate();},400);

/* a picture in a chat: press and hold → 저장 puts it in Photos (and the tip picture also in Files › 다운로드). Nothing is saved on its own. */
/* pictures saved from chats (ST().s.CHAT_SAVED) in Photos, on the day they were saved; put back after every rebuild of the library */
function kkSavedToPhotos(){try{if(typeof ST!=='function'||typeof photoData==='undefined')return;const s=ST(),list=s.s?.CHAT_SAVED||[];
 for(const x of list){if(photoData.some(p=>p.id===x.id))continue;MEDIA.photos[x.id]=x.src;
  const p={id:x.id,offset:x.day,date:typeof stShort==='function'?stShort(x.day):'',time:x.time||'',caption:''};
  const at=photoData.findIndex(q=>q.offset!==undefined&&q.offset<p.offset);at<0?photoData.push(p):photoData.splice(at,0,p);}}catch(e){}}
if(typeof stBuildPhotos==='function'){const b0=stBuildPhotos;stBuildPhotos=function(){const r=b0.apply(this,arguments);kkSavedToPhotos();return r;};}
setTimeout(kkSavedToPhotos,0);
{const m0=menu;menu=function(msg){const r=m0.apply(this,arguments);const img=msg.querySelector('.balloon img.st-chat-img');const list=O.querySelector('.kk-menu');
  if(img&&list&&!list.querySelector('[data-id="save"]')){list.insertAdjacentHTML('afterbegin',B('kk-menu-do','<span>저장</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 19h14"/></svg>','data-id="save"'));O.dataset.img=img.getAttribute('src')||'';}
  else delete O.dataset.img;return r;};}
{const d0=extraActions['kk-menu-do'];extraActions['kk-menu-do']=a=>{if(a!=='save')return d0(a);const src=O.dataset.img||'';closeMenu();
  if(/x-tip/.test(src)&&typeof ST==='function'&&ST().startedAt){const s=ST().s;if(!s.TIP_SAVED){s.TIP_SAVED=true;s.TIP_SAVED_DAY=ST().day||0;s.TIP_SAVED_TIME=typeof statusTime==='function'?stTimeKo():'';save();try{stBuildPhotos();stBuildFiles();}catch(e){}}}
  

  else if(src&&typeof ST==='function'&&ST().startedAt){const s=ST(),list=s.s.CHAT_SAVED=s.s.CHAT_SAVED||[];
   if(!list.some(x=>x.src===src)){let h=0;for(const ch of src)h=(h*31+ch.charCodeAt(0))|0;
    list.push({id:'chatsave-'+(h>>>0).toString(36),src,day:s.day||0,time:typeof stTimeKo==='function'?stTimeKo():''});save();}
   kkSavedToPhotos();}
  const t=document.createElement('div');t.className='kk-toast';t.textContent='사진이 저장되었습니다.';S.append(t);setTimeout(()=>t.classList.add('on'),10);setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),250);},1600);};}
function stTimeKo(){const m=typeof stMinutes==='function'?stMinutes():null;if(m==null)return '';const w=((Math.floor(m)%1440)+1440)%1440,h=Math.floor(w/60),mm=w%60;return (h<12?'오전 ':'오후 ')+((h%12)||12)+':'+String(mm).padStart(2,'0');}
})();
