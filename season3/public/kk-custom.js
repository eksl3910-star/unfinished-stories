

(()=>{
const KEY='unfinished-kk-custom-v1',IDS=['sy','dh','yj','sb','mom'],ORIG={sy:'정환',/* 시즌3 카톡에는 본명으로 있다 */dh:'도훈',yj:'영재',sb:'수빈',mom:'엄마'};
let data={};try{data=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){data={};}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){}};
const tr=k=>{try{return typeof I18N!=='undefined'?I18N.t(k):k;}catch(e){return k;}};
const nameFor=id=>(data[id]?.name||'').trim();
const photoFor=id=>data[id]?.photo||'';
 
const kkId=id=>id==='jh'?'sy':id,castOf=id=>castFor(id==='sy'?'hwan':id);
/* ── 등장인물 이름 ── */
const S2=window.TUS_STORY===2;
const CAST_KEY='unfinished-cast-v1',CAST=['hwan','dh','yj','sb','sy','tws']; 
const CORIG={sy:'신유',hwan:'정환',dh:'도훈',yj:'영재',sb:'수빈',tws:'투어스'};


const ALIAS={tws:['TWS']};
const castLabel=id=>id==='sy'?tr('정환 활동명'):id==='tws'?tr('그룹 이름'):tr(CORIG[id]);
const SURNAME={dh:'김',yj:'최',hwan:'신'}; 
let cast={};try{cast=JSON.parse(localStorage.getItem(CAST_KEY)||'{}')||{};}catch(e){cast={};}
const castStore=()=>{try{localStorage.setItem(CAST_KEY,JSON.stringify(cast));}catch(e){}};
const castFor=id=>CAST.includes(id)?String(cast.names?.[id]||'').trim():'';


const NJ='⁠',plainName=s=>typeof s==='string'?s.split(NJ).join(''):s;


let marking=false;
const markName=s=>{if(typeof s!=='string'||!s||marking)return s;marking=true;try{const pats=new Set();
 for(const id of CAST){const n=castFor(id);if(!n)continue;for(const p of [CORIG[id],n,tr(CORIG[id])])if(p&&p.length>1)pats.add(p);}
 let out=s;for(const p of [...pats].sort((a,b)=>b.length-a.length))out=out.split(p).join(p[0]+NJ+p.slice(1));return out;}finally{marking=false;}};
try{if(typeof state!=='undefined'&&state&&!Object.getOwnPropertyDescriptor(state,'name')?.get){let raw=plainName(state.name);
 Object.defineProperty(state,'name',{configurable:true,enumerable:true,get(){return markName(raw);},set(v){raw=plainName(v);}});}}catch(e){}
/* photos: the four story contacts use MEDIA.profiles; 엄마 is drawn with the 'me' slot in places, so her pictures are set on the page below */
const PIC0={};/* 바꾸기 전 사진: '기본으로' 를 누르면 돌아온다 */
const applyPhotos=()=>{if(typeof MEDIA==='undefined')return;const P=MEDIA.profiles=MEDIA.profiles||{};for(const id of ['sy','jh','dh','yj','sb','mom']){if(P[id]&&!String(P[id]).startsWith('data:'))PIC0[id]=P[id];const p=photoFor(kkId(id));if(p)P[id]=p;else if(String(P[id]||'').startsWith('data:'))P[id]=PIC0[id]||'';}};
addEventListener('load',()=>{applyPhotos();});/* s3-years2.js 가 시즌3 프로필 사진을 넣은 다음에 한 번 더 */
applyPhotos();
/* a closed overlay keeps its last HTML while hidden, so a profile counts only while the overlay is open; 전화 is not KakaoTalk */
const inKakao=()=>{try{const o=document.getElementById('overlay');return ['kakao','chat','ordinary-chat'].includes(current)||(!!o&&!o.hidden&&!!o.querySelector('.kk2-profile'));}catch(e){return false;}};
const img=src=>`<img src="${src}" alt="">`;
 
const castDone=new WeakMap(),castOrig=new WeakMap(),kkDone=new WeakMap();
/* ── KakaoTalk nicknames: exact labels only ── */
const labelMap=()=>{const map=new Map();for(const id of IDS){const n=nameFor(id);if(!n)continue;for(const k of [ORIG[id],tr(ORIG[id]),castOf(id)])if(k)map.set(k,n);}return map;};
const NOT_LABEL='input,textarea,.kkc-sheet,.cast-page,.cast-set,.balloon,.chat-copy p,.msg-time,.st-choices,[data-a="st-choose"]';
const rename=(root,map)=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const hits=[];let n;while((n=w.nextNode())){if(kkDone.get(n)===n.nodeValue)continue;const v=n.nodeValue.trim();if(map.has(v)&&!n.parentElement?.closest(NOT_LABEL))hits.push(n);}
 for(const t of hits){const v=t.nodeValue.trim();t.nodeValue=t.nodeValue.replace(v,map.get(v));kkDone.set(t,t.nodeValue);castDone.set(t,t.nodeValue);}};
/* KakaoTalk's own notifications (the banner that drops in, the lock screen list) carry the KakaoTalk name */
const kakaoNotes=()=>{const out=[...document.querySelectorAll('#flood-banner[data-app="kakao"] .flood-copy b')];
 for(const el of document.querySelectorAll('.notification[data-id] .notif-body strong')){const id=el.closest('.notification')?.dataset.id;if(id==='mom'||(typeof STORY_CONVS!=='undefined'&&STORY_CONVS[id]))out.push(el);}return out;};
function paint(){const map=labelMap();
 if(map.size)kakaoNotes().forEach(el=>rename(el,map));
 if(!inKakao())return;
 const roots=[document.getElementById('screen')||document.body,document.getElementById('overlay')].filter(Boolean);
 if(map.size)for(const root of roots)rename(root,map);
 const mp=photoFor('mom');if(!mp)return;
 /* 엄마: her chat row, her messages in her room, her profile */
 document.querySelectorAll('[data-a="mom-chat"].chat-row .avatar,[data-a="mom-profile"] .avatar').forEach(a=>{if(!a.dataset.kkc){a.dataset.kkc='1';a.innerHTML=img(mp);}});
 const head=document.querySelector('.chat-page .toolbar h1');const roomIsMom=head&&[ORIG.mom,tr(ORIG.mom),nameFor('mom')].includes(head.textContent.trim());
 if(roomIsMom)document.querySelectorAll('.chat-page .msg:not(.me) .avatar').forEach(a=>{if(!a.dataset.kkc){a.dataset.kkc='1';a.innerHTML=img(mp);}});
 const prof=document.querySelector('.kk2-profile');if(prof&&prof.querySelector('[data-a="mom-chat"]')){const a=prof.querySelector('.kk2-pbody .avatar');if(a&&!a.dataset.kkc){a.dataset.kkc='1';a.innerHTML=img(mp);}}}
/* painted inside the observer callback (it runs before the browser draws the frame): with a setTimeout the original name was drawn for a
   frame on every redraw of a chat (each new message, the typing dots), so names blinked between the old and the new one */
const soon=()=>{try{paint();addEdit();}catch(e){}};
/* ── character names everywhere ── */
const jong=ch=>{const c=(ch||'').charCodeAt(0)-0xAC00;return c>=0&&c<11172?c%28:-1;};
/* the sound the name ends on: a Hangul syllable's final, a Latin letter read aloud (Bin → 빈, Mia → 미아, Paul → ㄹ), a digit
   read in Korean; emoji and marks are skipped (민준❤ ends on 준) */
const DIGIT=[21,8,0,16,0,0,1,8,8,0];/* 영 일 이 삼 사 오 육 칠 팔 구 */
const lastJong=s=>{for(let i=s.length-1;i>=0;i--){const ch=s[i],j=jong(ch);if(j>=0)return j;
 if(/[A-Za-z]/.test(ch))return /[aeiouyAEIOUY]/.test(ch)?0:/[lL]/.test(ch)?8:1;if(/[0-9]/.test(ch))return DIGIT[+ch];}return -1;};
/* particles after a name, longest first; the vowel-ending and consonant-ending forms are swapped when the new name needs the other one */
 
const V2C={한테:'이한테',가:'이',는:'은',를:'을',와:'과',랑:'이랑',야:'아',였:'이었',예요:'이에요',잖아:'이잖아',라고:'이라고',라서:'이라서',라는:'이라는',
 다:'이다',지:'이지',네:'이네',나:'이나',든:'이든',라도:'이라도',라면:'이라면',래:'이래',냐:'이냐'};
const C2V={이한테:'한테',은:'는',을:'를',과:'와',아:'야',이었:'였',이에요:'예요',이랑:'랑',이잖아:'잖아',이라고:'라고',이라서:'라서',이라는:'라는',
 이다:'다',이지:'지',이네:'네',이나:'나',이든:'든',이라도:'라도',이라면:'라면',이래:'래',이냐:'냐'};
/* longest first, so 이다 is read before 이 */
const PARTS=[...new Set(['이','가','은','는','을','를','과','와','아','야','로','으로',...Object.keys(V2C),...Object.values(V2C),...Object.keys(C2V),...Object.values(C2V)])].sort((a,b)=>b.length-a.length);
const fitPart=(oldJ,name,p,next)=>{const nj=lastJong(name);if(!p||nj<0||oldJ<0)return p;const oc=oldJ>0,nc=nj>0;
 if(p==='로'||p==='으로')return nc&&nj!==8?'으로':'로';
 if(oc===nc)return p;
 if(!oc)return V2C[p]??p;
  
 if(p==='이')return jong(next)>=0?'':'가';
 return C2V[p]??p;};
const esc2=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* one converter per direction: original → new (what is shown) and new → original (what a text field gives the code) */
const conv=pairs=>{/* pairs: [from, to, latin] */if(!pairs.length)return null;const info=new Map(pairs.map(([f,t,l])=>[f,{to:t,j:l?-1:lastJong(f),latin:l}]));
 const alts=[...info.keys()].sort((a,b)=>b.length-a.length).map(k=>info.get(k).latin?`\\b${esc2(k)}\\b`:esc2(k));
 const rx=new RegExp(`(${alts.join('|')})(${PARTS.join('|')})?`,'g'),tos=[...new Set(pairs.map(p=>p[1]))];
 return s=>{rx.lastIndex=0;return s.replace(rx,(m,nm,p,off)=>{const inf=info.get(nm);if(!inf)return m;
   
  for(const to of tos){if(to.length<=nm.length)continue; let k=to.indexOf(nm);while(k>=0){if(s.substr(off-k,to.length)===to)return m;k=to.indexOf(nm,k+1);}}
  if(inf.latin)return inf.to+(p||'');return inf.to+fitPart(inf.j,inf.to,p||'',s.charAt(off+m.length));});};};
let KEYS='',SWAP=null,UNSWAP=null;
/* the translated names are part of the key: the Japanese / Chinese / English catalogs load after this file */
const build=()=>{const key=CAST.map(id=>castFor(id)+'\u0002'+tr(CORIG[id])).join('\u0001');if(key===KEYS)return SWAP;KEYS=key;
 const fwd=[],back=[];
 for(const id of CAST){const n=castFor(id);if(!n)continue;const o=CORIG[id];
  if(SURNAME[id])fwd.push([SURNAME[id]+o,n,false]);
  fwd.push([o,n,false]);back.push([n,o,false]);
  const t=tr(o);if(t&&t!==o)fwd.push([t,n,/^[A-Za-z]/.test(t)]);
  for(const al of ALIAS[id]||[])if(al!==t)fwd.push([al,n,true]);}
 SWAP=conv(fwd);UNSWAP=conv(back);return SWAP;};
const swap=s=>{if(typeof s!=='string'||!s||!build())return s;return SWAP(s);};
const unswap=s=>{if(typeof s!=='string'||!s||!build())return s;return UNSWAP(s);};
const SKIP='input,textarea,script,style,.kkc-sheet,.cast-page,.cast-set';
/* an editable area (메모, Instagram notes and story text) is given the new names when it is drawn, never while the player types in it */
const ED='[contenteditable="true"],[contenteditable=""]';
const fixText=(n,root)=>{if(castDone.get(n)===n.nodeValue)return;const v=n.nodeValue;if(!v)return;const pe=n.parentElement;if(!pe||pe.closest(SKIP))return;
 const ed=pe.closest(ED);if(ed&&!(root&&root.nodeType===1&&root.contains(ed)))return;
 const w=swap(v);if(w!==v){castOrig.set(n,v);n.nodeValue=w;}else castOrig.delete(n);castDone.set(n,n.nodeValue);};
/* 이름을 바꾼 직후: 이미 그려져 있는 글자(세컨폰 대화방은 화면을 떠나도 남아 있다)를 원래 글로 되돌린 뒤 새 이름으로 다시 쓴다 */
const repaint=()=>{try{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const all=[];while((n=w.nextNode()))all.push(n);
 for(const t of all){if(t.parentElement?.closest(SKIP))continue;if(castOrig.has(t)&&castDone.get(t)===t.nodeValue)t.nodeValue=castOrig.get(t);castDone.delete(t);castOrig.delete(t);}
 sweep(document.body);soon();}catch(e){}
 /* 앱 전환 화면의 미리보기는 옛 이름으로 찍혀 있다: 지우면 앱을 다시 열 때 새 이름으로 찍힌다 */
 try{for(const id of [...recentViews.keys()])if(id!=='settings')recentViews.delete(id);}catch(e){}try{dispatchEvent(new Event('s3-cast'));}catch(e){}};
/* text fields: they show the new names, and give the code what it was written for (the original names), so the X / NAVER /
   YouTube / Instagram searches, the typed answers and the reply checks still work */
const IN=typeof HTMLInputElement!=='undefined'?Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value'):null;
const TA=typeof HTMLTextAreaElement!=='undefined'?Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value'):null;
const RAW='.kkc-sheet,.cast-page,.onb-page,#setup-form,.ne-group';
const isField=el=>{try{if(el.tagName==='INPUT'){const t=(el.getAttribute('type')||'text').toLowerCase();if(t!=='text'&&t!=='search')return false;}return !el.closest(RAW);}catch(e){return false;}};
const FIELD_SEL='input:not([type]),input[type=text],input[type=search],textarea';
const native=el=>el.tagName==='TEXTAREA'?TA:IN;
const sweep=root=>{if(!build()||!root)return;if(root.nodeType===3){fixText(root);return;}if(root.nodeType!==1)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const all=[];while((n=w.nextNode()))all.push(n);all.forEach(t=>fixText(t,root));
 /* the grey hint in an empty field */
 (root.hasAttribute?.('placeholder')?[root]:[]).concat([...(root.querySelectorAll?.('[placeholder]')||[])]).forEach(el=>{if(el.closest(RAW))return;const p=el.getAttribute('placeholder'),p2=swap(p);if(p2!==p)el.setAttribute('placeholder',p2);});
 /* a field drawn with a value in its HTML shows the new names */
 if(IN&&TA)(root.matches?.(FIELD_SEL)?[root]:[]).concat([...(root.querySelectorAll?.(FIELD_SEL)||[])]).forEach(i=>{if(!isField(i))return;const d=native(i),raw=d.get.call(i),w2=swap(raw);if(w2!==raw)d.set.call(i,w2);});};
for(const [proto,d] of [[typeof HTMLInputElement!=='undefined'&&HTMLInputElement.prototype,IN],[typeof HTMLTextAreaElement!=='undefined'&&HTMLTextAreaElement.prototype,TA]]){if(!proto||!d)continue;
 try{Object.defineProperty(proto,'value',{configurable:true,enumerable:d.enumerable,
  set(v){try{if(typeof v==='string'&&build()&&isField(this))v=swap(v);}catch(e){}d.set.call(this,v);},
  get(){const v=d.get.call(this);try{return typeof v==='string'&&build()&&isField(this)?unswap(v):v;}catch(e){return v;}}});}catch(e){}}
/* the ending card and anything else drawn on a canvas */
if(typeof CanvasRenderingContext2D!=='undefined'){const P=CanvasRenderingContext2D.prototype;for(const k of ['fillText','strokeText','measureText']){const f=P[k];if(typeof f!=='function')continue;
 P[k]=function(t,...a){try{if(typeof t==='string')t=swap(t);}catch(e){}return f.call(this,t,...a);};}}
/* in Japanese / Chinese / English the translation layer (i18n-ui.js, observed after this file) must see the Korean text first, so the
   names are changed right after it in the same frame */
const onMut=recs=>{const run=()=>{try{if(build())for(const r of recs){if(r.type==='characterData')fixText(r.target);else for(const a of r.addedNodes)sweep(a);}}catch(e){}};
 if(typeof I18N!=='undefined'&&I18N.locale!=='ko')queueMicrotask(()=>{run();soon();});else{run();soon();}};
new MutationObserver(onMut).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
const sweepAll=()=>{try{sweep(document.body);}catch(e){}try{soon();}catch(e){}};
if(typeof I18N!=='undefined'&&I18N.locale!=='ko')setTimeout(sweepAll,0);else sweepAll();
window.TUS_CAST={name:id=>castFor(id),swap,unswap,mark:markName,plain:plainName,kakaoName:id=>nameFor(kkId(id))||castOf(kkId(id))||tr(ORIG[kkId(id)]||''),kakaoPhoto:id=>photoFor(kkId(id))};
/* ── the question before the game starts ── */
const needCast=()=>{try{return !!state.birthday&&!state.castAsked&&!(typeof ST==='function'&&ST().startedAt);}catch(e){return false;}};
const castDecided=()=>{try{state.castAsked=1;save();}catch(e){}};
let castNext=null;
/* asked again while the question is on screen (the phone locking itself, a reload of the lock screen): it stays as it is */
function castAsk(next){castNext=next;if(document.querySelector('.cast-page'))return;drawAsk();}
function drawAsk(){current='setup';
 render(`<div class="app-page onb-page cast-page"><div class="onb-scroll"><div class="onb-hero"><h1>${esc(tr('등장인물'))}</h1><p>${esc(tr('등장인물의 이름을 바꿀까요?'))}</p></div>
 <div class="onb-form cast-ask">${B('cast-edit',esc(tr('이름 바꾸기')),'class="onb-primary"')}${B('cast-keep',esc(tr('그대로 시작')),'class="onb-secondary"')}</div></div></div>`);}
function castForm(){current='setup';
 const label=castLabel;
 render(`<div class="app-page onb-page cast-page"><div class="onb-scroll"><div class="onb-hero small"><h1>${esc(tr('등장인물'))}</h1></div>
 <form id="cast-form" class="onb-form" autocomplete="off">${CAST.map(id=>`<label class="onb-field"><span>${esc(label(id))}</span><input data-cast="${id}" maxlength="10" placeholder="${esc(tr(CORIG[id]))}" value="${esc(castFor(id))}" autocapitalize="off" spellcheck="false"></label>`).join('')}
 <div class="cast-row">${B('cast-back',esc(tr('이전')),'type="button" class="onb-secondary"')}<button type="submit" class="onb-primary">${esc(tr('시작'))}</button></div></form></div></div>`);
 $('#cast-form')?.addEventListener('submit',e=>{e.preventDefault();const names={};
  for(const el of document.querySelectorAll('#cast-form [data-cast]')){const id=el.dataset.cast,v=el.value.replace(/\s+/g,' ').trim();if(v&&v!==CORIG[id]&&v!==tr(CORIG[id]))names[id]=v;}
  cast={names};if(Object.keys(names).length)castStore();else{cast={};try{localStorage.removeItem(CAST_KEY);}catch(e){}}
  KEYS='';castDecided();go();});}
const go=()=>{const f=castNext;castNext=null;try{f?.();}catch(e){}setTimeout(repaint,0);};
/* 시즌3 시작 순서(s3-app.js openPhone)와 고지문(s3-clean.js)에서 부른다 */
Object.assign(window.TUS_CAST,{need:needCast,ask:castAsk});
extraActions['cast-edit']=castForm;
extraActions['cast-back']=drawAsk;
extraActions['cast-keep']=()=>{cast={};try{localStorage.removeItem(CAST_KEY);}catch(e){}KEYS='';castDecided();go();};
/* after 시작하기 (name, birthday) and before the notice; after 처음부터 다시 하기, before the first lock screen */
if(typeof showNotice==='function'){const sn=showNotice;showNotice=function(...a){if(needCast())return castAsk(()=>sn.apply(this,a));return sn.apply(this,a);};}
if(typeof lock==='function'){const lk=lock;lock=function(...a){if(needCast())return castAsk(()=>lk.apply(this,a));return lk.apply(this,a);};}
if(typeof passcode==='function'){const pc=passcode;passcode=function(...a){if(needCast())return castAsk(()=>pc.apply(this,a));return pc.apply(this,a);};}


let repaintT=0;
const castSettings=()=>{const label=castLabel;
 darkPage('등장인물',`<div class="ios-group ne-group cast-set">${CAST.map(id=>`<label class="ne-row"><span>${esc(label(id))}</span><input data-cast="${id}" maxlength="10" placeholder="${esc(tr(CORIG[id]))}" value="${esc(castFor(id))}" autocomplete="off" autocapitalize="off" spellcheck="false" data-i18n-user></label>`).join('')}</div>`,'cast-settings-back');
 const keep=()=>{const names={};for(const el of S.querySelectorAll('.cast-set [data-cast]')){const id=el.dataset.cast,v=el.value.replace(/\s+/g,' ').trim();if(v&&v!==CORIG[id]&&v!==tr(CORIG[id]))names[id]=v;}
  cast={names};if(Object.keys(names).length)castStore();else{cast={};try{localStorage.removeItem(CAST_KEY);}catch(e){}}KEYS='';castDecided();clearTimeout(repaintT);repaintT=setTimeout(repaint,300);};
 for(const el of S.querySelectorAll('.cast-set [data-cast]')){for(const ev of ['input','change','blur','compositionend'])el.addEventListener(ev,keep);el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();el.blur();}});}};
extraActions['cast-settings']=castSettings;
extraActions['cast-settings-back']=()=>extraActions['general-detail']('about');
if(extraActions['general-detail']){const gd=extraActions['general-detail'];extraActions['general-detail']=function(id){const r=gd.apply(this,arguments);if(id!=='about')return r;
 const g=S.querySelector('.ios-settings-scroll .ios-group');if(g&&!S.querySelector('[data-a="cast-settings"]'))g.insertAdjacentHTML('afterend',group(darkRow('cast-settings','등장인물'),'cast-about'));return r;};}
/* ✎ on a friend's profile */
const idOfProfile=p=>{const c=p.querySelector('.kk2-pbtns [data-a="chat"]');if(c&&IDS.includes(kkId(c.dataset.id)))return kkId(c.dataset.id);if(p.querySelector('.kk2-pbtns [data-a="mom-chat"]'))return 'mom';return '';};
function addEdit(){const p=document.querySelector('.kk2-profile');if(!p||p.querySelector('.kkc-edit'))return;const id=idOfProfile(p);if(!id)return;const h=p.querySelector('.kk2-pbody h2');if(!h)return;
 h.insertAdjacentHTML('afterend',`<button type="button" class="kkc-edit" data-a="kkc-open" data-id="${id}" aria-label="${tr('프로필 편집')}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>`);}
let draft=null;
function editor(id){const cur=photoFor(id);draft={id,photo:cur};
 const box=document.createElement('div');box.className='kkc-sheet';box.innerHTML=`<div class="kkc-card" role="dialog" aria-modal="true"><h3>${esc(tr('프로필 편집'))}</h3>
 <label class="kkc-pic"><span class="kkc-face">${cur?img(cur):MEDIA.profiles?.[id]?img(MEDIA.profiles[id]):'<i></i>'}</span><input type="file" accept="image/*" hidden><b>${esc(tr('사진 변경'))}</b></label>
 <input class="kkc-name" maxlength="20" placeholder="${esc(castOf(id)||tr(ORIG[id]))}" value="${esc(nameFor(id))}">
 <div class="kkc-row"><button type="button" data-k="reset">${esc(tr('기본으로'))}</button><button type="button" data-k="cancel">${esc(tr('취소'))}</button><button type="button" data-k="save" class="kkc-save">${esc(tr('저장'))}</button></div></div>`;
 document.body.appendChild(box);
 box.querySelector('input[type=file]').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{draft.photo=await shrink(f);box.querySelector('.kkc-face').innerHTML=img(draft.photo);}catch(err){}});
 box.addEventListener('click',e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(e.target===box||k==='cancel'){box.remove();return;}
  if(k==='reset'){delete data[id];store();done(id);box.remove();return;}
  if(k==='save'){const n=box.querySelector('.kkc-name').value.replace(/\s+/g,' ').trim();data[id]={name:n,photo:draft.photo||''};if(!n&&!draft.photo)delete data[id];store();done(id);box.remove();}});
 setTimeout(()=>box.querySelector('.kkc-name')?.focus(),50);}
/* after a change the screen is drawn again from the original names, then painted with the new ones */
function done(id){applyPhotos();try{const p=document.querySelector('.kk2-profile');if(p){if(id==='mom')extraActions['mom-profile']();else if(typeof profile==='function')profile(id);}else if(current==='kakao'&&typeof kakao==='function')kakao();}catch(e){}soon();try{sweepAll();}catch(e){}}
const shrink=file=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const s=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=320;
  c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,320,320);ok(c.toDataURL('image/jpeg',.85));};im.src=r.result;};r.readAsDataURL(file);});
extraActions['kkc-open']=id=>{if(IDS.includes(id))editor(id);};
const css=document.createElement('style');css.textContent=`.kkc-edit{display:inline-grid;place-items:center;width:30px;height:30px;margin:2px auto 0;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:inherit;cursor:pointer}
.kkc-sheet{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:rgba(0,0,0,.45);padding:16px}
.kkc-card{width:100%;max-width:300px;background:#fff;color:#111;border-radius:18px;padding:20px 18px 14px;display:grid;gap:12px;justify-items:center;font:15px/1.4 -apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo',sans-serif}
.kkc-card h3{margin:0;font-size:16px}.kkc-pic{display:grid;justify-items:center;gap:6px;cursor:pointer}.kkc-pic b{font-size:13px;color:#007aff;font-weight:600}
.kkc-face{width:84px;height:84px;border-radius:32px;overflow:hidden;background:#d6dbe1;display:block}.kkc-face img{width:100%;height:100%;object-fit:cover}
.kkc-name{width:100%;height:42px;border:1px solid #d1d1d6;border-radius:10px;padding:0 12px;font-size:16px;box-sizing:border-box}
.kkc-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;width:100%}.kkc-row button{height:40px;border:0;border-radius:10px;background:#f2f2f7;color:#111;font-size:14px;cursor:pointer}.kkc-row .kkc-save{background:#fee500;font-weight:700}
.cast-ask{flex:0 0 auto;gap:10px;margin-top:8px}.cast-ask .onb-primary{margin-top:0}
.cast-row{display:grid;grid-template-columns:1fr 2fr;gap:10px;margin-top:6px}.cast-row .onb-primary{margin-top:0}.cast-row .onb-secondary{height:52px;margin:0}
.ne-group.cast-set .ne-row span{width:auto;min-width:96px}`;
document.head.appendChild(css);
if(typeof I18N!=='undefined'){const T=[['프로필 편집','プロフィール編集','编辑资料','Edit Profile'],['사진 변경','写真を変更','更换照片','Change Photo'],['기본으로','元に戻す','恢复默认','Default'],['취소','キャンセル','取消','Cancel'],['저장','保存','保存','Save'],
 ['등장인물','登場人物','登场人物','Characters'],['등장인물의 이름을 바꿀까요?','登場人物の名前を変えますか？','要更改登场人物的名字吗？','Change the characters’ names?'],['이름 바꾸기','名前を変える','更改名字','Change Names'],
 ['그대로 시작','このまま始める','直接开始','Start as Is'],['정환 활동명','ジョンファンの芸名','正焕的艺名','Junghwan’s Stage Name'],['그룹 이름','グループ名','组合名','Group Name'],['이전','戻る','返回','Back'],['시작','始める','开始','Start']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}
})();
