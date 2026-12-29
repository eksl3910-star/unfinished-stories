

(()=>{if(!window.TUS_LAB)return;
document.documentElement.classList.add('kk2');
const ic={search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
 newchat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19.6 12.4A7.8 7.2 0 1 1 8.2 5.9"/><path d="M19.6 12.4a7.8 7.2 0 0 1-11.7 6.2L4 20l1.2-3.6A7 7 0 0 1 4.2 12"/><path d="M17 2.8v6.4M13.8 6h6.4"/></svg>',
 old_newchat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8 7 0 0 1-11.6 6.3L4 19.5l1.3-3.7A7 7 0 1 1 20 11.5z"/><path d="M17.5 3v5M15 5.5h5"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.2h3.4l.5 2.3 1.6.9 2.2-.8 1.7 2.9-1.7 1.6v1.8l1.7 1.6-1.7 2.9-2.2-.8-1.6.9-.5 2.3h-3.4l-.5-2.3-1.6-.9-2.2.8-1.7-2.9 1.7-1.6v-1.8L4.3 8.5 6 5.6l2.2.8 1.6-.9z"/><circle cx="12" cy="12" r="3"/></svg>',
 old_gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 2.8 14 4l2.3-.3 1.2 2 2.2.8.1 2.3L21 10.6 20.4 13l.8 2.1-1.6 1.7-.3 2.3-2.2.5-1.5 1.8-2.2-.7-2.2.7-1.5-1.8-2.2-.5-.3-2.3-1.6-1.7.8-2.1L3 10.6l1.2-1.9.1-2.3 2.2-.8 1.2-2L10 4z"/><circle cx="12" cy="12" r="3.4"/></svg>',
 addfriend:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10" cy="8" r="4"/><path d="M3 20c.6-3.7 3.4-5.6 7-5.6 1.4 0 2.6.3 3.7.8M18.5 13v7M15 16.5h7"/></svg>',
 gift:'<svg viewBox="0 0 24 24" stroke="#191919" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M4.6 12 12 8.6l7.4 3.4L12 15.4z" fill="#fff"/><path d="M4.6 12 12 15.4v6.9l-7.4-3.4z" fill="#fff"/><path d="M19.4 12 12 15.4v6.9l7.4-3.4z" fill="#ffd84a"/><path d="M12 11.4c-2.4-1.6-5.2-3.6-5.2-6.3 0-1.9 1.4-3.2 3.1-3.2 1 0 1.8.5 2.1 1.3.3-.8 1.1-1.3 2.1-1.3 1.7 0 3.1 1.3 3.1 3.2 0 2.7-2.8 4.7-5.2 6.3z" fill="#f05a3a" stroke="none"/></svg>',
 giftline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 10.5 12 7l8 3.5v7.5L12 21.5 4 18z"/><path d="M4 10.5 12 14l8-3.5M12 14v7.5"/><path d="M12 7.2C10.6 4.8 7.6 4.6 8.2 6.6 8.7 8 12 7.2 12 7.2s3.3.8 3.8-.6c.6-2-2.4-1.8-3.8.6z"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5 7.5 12l7.5 7.5"/></svg>',
 call:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6.6 3.5h3l1.4 4.2-2 1.6a12 12 0 0 0 5.7 5.7l1.6-2 4.2 1.4v3c0 1-.8 1.8-1.8 1.8C10.4 19.2 4.8 13.6 4.8 5.3c0-1 .8-1.8 1.8-1.8z"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 smile:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><path d="M8 14.5c1 1.4 2.4 2 4 2s3-.6 4-2"/></svg>',
 hash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9.5 4 8 20M16 4l-1.5 16M4.5 9h16M3.5 15h16"/></svg>',
 voice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10.5v3"/></svg>',
 close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 won:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m6.8 9 2.2 7 3-6 3 6 2.2-7M6 12.2h12"/></svg>',
 more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 11.5a8 7 0 0 1-11.6 6.3L4 19.5l1.3-3.7A7 7 0 1 1 20 11.5z"/></svg>',
 up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 cake:'<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="9" rx="2.5" fill="#ff7b93"/><path d="M4 14.5c2 1.4 4 1.4 6 0s4-1.4 6 0 3 1 4 .5" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M8 11V8M12 11V7.5M16 11V8" stroke="#ff7b93" stroke-width="2" stroke-linecap="round"/></svg>'};
const DOCK={friends:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4.3"/><path d="M3.8 20.5c.7-4.3 4-6.6 8.2-6.6s7.5 2.3 8.2 6.6c.1.6-.3 1-.9 1H4.7c-.6 0-1-.4-.9-1z"/></svg>',
 chats:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5c5 0 9 3.2 9 7.2s-4 7.2-9 7.2c-.9 0-1.8-.1-2.6-.3L5 20.3l1-3.6C4.2 15.4 3 13.2 3 10.7c0-4 4-7.2 9-7.2z"/></svg>',
 open:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 4c4.7 0 8.5 3 8.5 6.8s-3.8 6.8-8.5 6.8c-.8 0-1.6-.1-2.4-.3L4.5 19.5l1-3.4C3.6 14.9 2.5 12.9 2.5 10.8 2.5 7 6.3 4 11 4z" opacity=".55"/><path d="M9.4 8.2v5.2l4.4-2.6z" fill="#fff"/><path d="M20.6 9.5c.6 1 .9 2.1.9 3.3 0 2-1 3.7-2.6 4.9l.6 2.6-3-1.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".55"/></svg>',
 shopping:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.3 8V6.8a3.7 3.7 0 0 1 7.4 0V8h2.4c.6 0 1.1.5 1.1 1.1l.5 10.3c0 .9-.7 1.6-1.6 1.6H5.9c-.9 0-1.6-.7-1.6-1.6l.5-10.3C4.8 8.5 5.3 8 5.9 8zm1.8 0h3.8V6.8a1.9 1.9 0 0 0-3.8 0z"/></svg>',
 more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18.5" cy="12" r="2"/></svg>'};
function dock(root){const d=root.querySelector('.detail-kakao-dock');if(!d||d.dataset.kk2)return;d.dataset.kk2='1';d.querySelectorAll('[data-a="kakao-tab"]').forEach(b=>{const svg=b.querySelector('svg');if(svg&&DOCK[b.dataset.id])svg.outerHTML=DOCK[b.dataset.id];});}
const SVC={gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 7l8 3.5v7.6L12 21.6 4 18.1z"/><path d="M4 10.5 12 14l8-3.5M12 14v7.6"/><path d="M12 7.6c-1.5-1.2-4-3.2-2.8-4.6.9-1 2.4-.4 2.8.6.4-1 1.9-1.6 2.8-.6C16 4.4 13.5 6.4 12 7.6z"/></svg>',
 received:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-8-4.8-8-10.4A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.6C20 15.2 12 20 12 20z"/><path d="M5 10.5h14M12 7v13"/></svg>',
 deal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5"/><circle cx="7" cy="7" r="2.3"/><circle cx="17" cy="17" r="2.3"/><path d="M15 3.5 12.5 8h3l-2.5 4.5"/></svg>',
 emoticon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M8.3 14.2c1 1.5 2.3 2.2 3.7 2.2s2.7-.7 3.7-2.2"/><path d="M8.6 9.8h1.6M14.3 9.2l1.4 1.2"/></svg>',
 live:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="12" rx="2.5"/><path d="m9 17-1 3 4-3"/><path d="M6.5 8.6v5h2M10.4 8.6v5M12.6 8.6l1.2 5 1.2-5M18 8.6h-1.9v5H18M16.1 11.1h1.6" stroke-width="1.3"/></svg>',
 makers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M8 15.5v-7l4 4.8 4-4.8v7"/></svg>',
 friends:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.3 8.2A2.4 2.4 0 1 1 9 5.6M17.7 8.2A2.4 2.4 0 1 0 15 5.6"/><ellipse cx="12" cy="13" rx="7.5" ry="6.8"/><path d="M9 11.6v.6M15 11.6v.6M10.6 15.2c.8.6 2 .6 2.8 0"/></svg>',
 ai:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.2a4.8 4.8 0 1 0 4.8 4.8 2.4 2.4 0 0 0-4.8 0 2.4 2.4 0 0 1-4.8 0"/></svg>',
 id:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2.2"/><circle cx="8.8" cy="11" r="2"/><path d="M5.8 15.6c.5-1.6 1.6-2.4 3-2.4s2.5.8 3 2.4M14.2 10h4M14.2 13.2h4"/></svg>',
 cloud:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7.2 18.5a4.2 4.2 0 0 1-.6-8.4 5.6 5.6 0 0 1 10.8 1.4 3.5 3.5 0 0 1-.4 7z"/></svg>',
 calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M8 3.5v4M16 3.5v4M4 10h16M9 14.5l2 2 4-4"/></svg>',
 reservation:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M8 3.5v4M16 3.5v4M4 10h16M9 15h6M13 13l2 2-2 2"/></svg>'};
function services(root){root.querySelectorAll('[data-a="kakao-service"]').forEach(b=>{const img=b.querySelector('img');if(img&&SVC[b.dataset.id]){const i=document.createElement('i');i.className='kk2-svc';i.innerHTML=SVC[b.dataset.id];img.replaceWith(i);}});}

function unreadFilter(on){const list=S.querySelector('#chat-list');if(!list)return;list.classList.toggle('kk2-unread-only',on);
 const chips=S.querySelector('.detail-kakao-chips');chips?.querySelector('[data-a="filter-all"]')?.classList.toggle('selected',!on);chips?.querySelector('[data-a="filter"]')?.classList.toggle('selected',on);}

function choicesInChat(root){const ch=root.querySelector(':scope>.suggestions'),sc=root.querySelector('#chat-scroll');if(ch&&sc){sc.append(ch);if(ch.childElementCount)sc.scrollTop=sc.scrollHeight;}}
const unreadAll=()=>{try{return ST_CONV_ORDER.reduce((a,c)=>a+(stUnread(c)||0),0);}catch(e){return 0;}};
const nameOf=id=>id==='me'?(state.name||'나'):id==='mom'?'엄마':(people[id]?.name||'');
const STATUS={sy:'',dh:'대사 359',yj:'🎧',sb:'대사 360',mom:'대사 361'};

function chats(root){const h=root.querySelector('.detail-kakao-header');if(h&&!h.dataset.kk2)h.dataset.kk2='1',h.innerHTML=`<h1>채팅</h1>${B('search-chats',ic.search,'aria-label="검색"')}${B('new-chat',ic.newchat,'aria-label="새 채팅"')}${B('kakao-menu',ic.gear,'aria-label="설정"')}`;
 const chips=root.querySelector('.detail-kakao-chips'),n=unreadAll();
 if(chips&&!chips.dataset.kk2){chips.dataset.kk2='1';const f=chips.querySelector('[data-a="filter"]');if(f&&n)f.insertAdjacentHTML('beforeend',`<em>${n>999?'999+':n}</em>`);chips.insertAdjacentHTML('beforeend',B('kk2-noop','통화')+B('kk2-noop',ic.menu.replace('M4 17.5h16','M4 17.5h9'),'class="kk2-chip-icon" aria-label="편집"'));}}
const shownName=id=>{try{return window.TUS_CAST?.kakaoName(id)||nameOf(id);}catch(e){return nameOf(id);}};
function friends(root){const h=root.querySelector('.detail-kakao-header');if(h&&!h.dataset.kk2)h.dataset.kk2='1',h.innerHTML=`<button data-a="profile" data-id="me" class="kk2-me">${avatar('me')}<h1>${esc(state.name||'나')}</h1></button>${B('search-chats',ic.search,'aria-label="검색"')}${B('kk2-noop',ic.addfriend,'aria-label="친구 추가"')}${B('kk2-noop',ic.gift,'aria-label="선물하기"')}${B('kakao-menu',ic.gear,'aria-label="설정"')}`;
 const c=root.querySelector('.detail-kakao-content');if(!c||c.dataset.kk2)return;c.dataset.kk2='1';
 const ups=['sy','dh','yj'],list=['dh','sb','sy','mom','yj'].sort((a,b)=>shownName(a).localeCompare(shownName(b),'ko'));
 const sec=(t,n,extra='')=>`<div class="kk2-sec"><b>${t}${n!=null?` <span>${n}</span>`:''}</b>${extra}<i>${ic.up}</i></div>`;
 const row=id=>B(id==='mom'?'mom-profile':'profile',`${avatar(id==='mom'?'me':id)}<span class="kk2-copy"><strong>${esc(nameOf(id))}</strong>${STATUS[id]?`<small>${esc(STATUS[id])}</small>`:''}</span>`,`class="kk2-row" ${id==='mom'?'':`data-id="${id}"`}`);
 c.innerHTML=`${c.querySelector('.detail-kakao-chips')?.outerHTML||''}
 ${sec('대사 362',ups.length)}<div class="kk2-updates">${ups.map(id=>B('profile',`${avatar(id)}<i class="kk2-dot"></i><small>${esc(nameOf(id))}</small>`,`data-id="${id}"`)).join('')}${B('detail-kakao-news',`<span class="kk2-arrow">${ic.arrow}</span><small>소식보기</small>`)}</div>
 ${sec('대사 363')}${B("kk2-bday",`<span class="kk2-cake">${ic.cake}</span><span class="kk2-copy"><strong>대사 364</strong></span>`,"class=\"kk2-row kk2-bday\"")}
 ${sec('친구',list.length,`<span class="kk2-seg"><b>가나다순</b><span>친구추가순</span></span>`)}${list.map(row).join('')}`;}

function morePay(root){const b=root.querySelector('.kakao-native-pay>b');if(!b||!window.kpay)return;const t=window.kpay.get().toLocaleString('ko-KR')+'원';if(b.dataset.kpay!==t){b.dataset.kpay=t;b.textContent=t;}}
function room(root){ const tb=root.querySelector(':scope>.toolbar');if(tb&&!tb.dataset.kk2){tb.dataset.kk2='1';const title=tb.querySelector('h1')?.textContent||'',n=unreadAll();
  const back=tb.querySelector('[data-a="chat-back"]'),search=tb.querySelector('[data-a="chat-search"]'),menu=tb.querySelector('[data-a="chat-menu"]');
  tb.innerHTML='';if(back){back.className='kk2-glass kk2-back';back.innerHTML=ic.back+(n?`<b>${n>999?'999+':n}</b>`:'');tb.append(back);}
  const h=document.createElement('h1');h.textContent=title;tb.append(h);
  const grp=document.createElement('div');grp.className='kk2-glass kk2-group';if(search){search.innerHTML=ic.search;grp.append(search);}grp.insertAdjacentHTML('beforeend',B('kk2-call',ic.call,`aria-label="통화" data-id="${esc(title)}"`));if(menu){menu.innerHTML=ic.menu;grp.append(menu);}tb.append(grp);}
 const f=root.querySelector('#composer');if(f&&!f.dataset.kk2){f.dataset.kk2='1';const a=f.querySelector('[data-a="attach"]');if(a)a.innerHTML=ic.plus;const inp=f.querySelector('input');if(inp)inp.placeholder=tr('대사 365');
  f.querySelector('.send')?.insertAdjacentHTML('beforebegin',`<span class="kk2-cmp emo">${ic.smile}</span><span class="kk2-cmp">${ic.hash}</span><span class="kk2-cmp">${ic.voice}</span>`);}
 groups(root);}

function groups(root){let prev=null;root.querySelectorAll('#chat-scroll>.msg,.chat-scroll>.msg').forEach(m=>{const me=m.classList.contains('me');m.classList.toggle('kk2-first',me?!(prev&&prev.classList.contains('me')):!!m.querySelector('.sender'));prev=m;});}
const tr=k=>{try{return I18N.t(k);}catch(e){return k;}};

const baseProfile=window.profile;
function fullProfile(id){const me=id==='me',name=nameOf(id),st=me?'':STATUS[id]||'';O.hidden=false;O.classList.add('kk2-ovl');
 O.innerHTML=`<div class="kk2-profile"><header>${B('dismiss',ic.close,'class="kk2-glass kk2-x" aria-label="닫기"')}<div class="kk2-glass kk2-group">${B('kk2-noop',ic.gift,'aria-label="선물하기"')}${B('kk2-noop',ic.won,'aria-label="송금"')}${B('kk2-noop',ic.more,'aria-label="더보기"')}</div></header>
 <div class="kk2-pbody">${avatar(id==='mom'&&!MEDIA.profiles.mom?'me':id)}<h2>${esc(name)}</h2>${st?`<p>${esc(st)}</p>`:''}
 ${me?'':`<div class="kk2-pbtns">${B(id==='mom'?'mom-chat':'chat',`${ic.chat}<span>1:1 채팅</span>`,id==='mom'?'':`data-id="${id}"`)}<i></i>${B('kk2-call',`${ic.call}<span>통화</span>`,`data-id="${esc(name)}"`)}</div>`}</div>
 <p class="kk2-empty">대사 366</p></div>`;}
window.profile=profile=function(id){if(!document.querySelector('.glass[data-kk2]'))return baseProfile.apply(this,arguments);fullProfile(id);};
const momP=extraActions['mom-profile'];extraActions['mom-profile']=()=>{if(!document.querySelector('.glass[data-kk2]'))return momP();fullProfile('mom');};
extraActions['kk2-noop']=()=>{};
{const f0=extraActions.filter,a0=extraActions['filter-all'];
 extraActions.filter=(...a)=>{if(!document.querySelector('.glass[data-kk2]')||!S.querySelector('#chat-list'))return f0?.(...a);unreadFilter(!S.querySelector('#chat-list').classList.contains('kk2-unread-only'));};
 extraActions['filter-all']=(...a)=>{if(document.querySelector('.glass[data-kk2]')&&S.querySelector('#chat-list'))return unreadFilter(false);return a0?.(...a);};}
extraActions['kk2-call']=name=>{closeOverlay();if(typeof callScreen!=='function')return;

 let id=null;try{id=typeof stWho==='function'?stWho(name):null;}catch(e){}
 callScreen(id&&typeof stCallName==='function'?stCallName(id):name||'');};

const co=closeOverlay;closeOverlay=function(){O.classList.remove('kk2-ovl');return co.apply(this,arguments);};

const RUKI_URL='https://www.youtube.com/@ruuukii';
const adNow=()=>{try{const d=ST().day||0,m=typeof stMinutes==='function'?stMinutes():null;if(!ST().startedAt||d<1)return 'ruki';if(d===1&&m!=null&&((m%1440)+1440)%1440<18*60)return 'ruki';return 'tws';}catch(e){return 'ruki';}};
const AD_ART={ruki:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="#1d1d1f"/><circle cx="32" cy="32" r="20" fill="none" stroke="#3a3a3d" stroke-width="1.2"/><circle cx="32" cy="32" r="14" fill="none" stroke="#3a3a3d" stroke-width="1.2"/><circle cx="32" cy="32" r="9" fill="#ff8a65"/><path d="M29.5 28.2v7.6l6.4-3.8z" fill="#fff"/><path d="M47 9.5c2.6 1.4 4 3.6 4 6.4M50 6.5c3.6 2 5.6 5.2 5.6 9.2" stroke="#ff8a65" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
 tws:'<svg viewBox="0 0 64 64"><path d="M32 6l5.6 15.2L53 22.6 40.6 32.4 45 48 32 39 19 48l4.4-15.6L11 22.6l15.4-1.4z" fill="#7cc4ff" stroke="#3a8fe0" stroke-width="2" stroke-linejoin="round"/><circle cx="51" cy="47" r="4" fill="#ffd84a"/><circle cx="13" cy="46" r="3" fill="#ff9ec4"/><path d="M50 12l1.2 3 3 1.2-3 1.2L50 20.4l-1.2-3-3-1.2 3-1.2z" fill="#ffd84a"/></svg>'};
const AD_COPY={ruki:['대사 367','대사 368','@ruuukii'],tws:['TWS 컴백','대사 369','PLEDIS']};
function adCard(){const k=adNow(),c=AD_COPY[k];return B('kk2-ad',`<span class="kk2-ad-txt">${esc(tr(c[0]))}</span><i class="kk2-ad-art">${AD_ART[k]}</i><span class="kk2-ad-txt">${esc(tr(c[1]))}</span><span class="kk2-ad-tag"><small>${esc(c[2])}</small><b>AD</b></span>`,`data-id="${k}" class="kk2-ad"`);}
function placeAd(root){const chips=root.querySelector('.detail-kakao-chips');if(!chips)return;const cur=root.querySelector('.kk2-ad');if(cur&&cur.dataset.id===adNow())return;cur?.remove();chips.insertAdjacentHTML('afterend',adCard());}
extraActions['kk2-ad']=k=>{if(k==='ruki'){try{window.open(RUKI_URL,'_blank','noopener');}catch(e){location.href=RUKI_URL;}return;}if(typeof showApp==='function')showApp('weverse');};

function payBar(root){const nav=root.querySelector('.kakao-native-pay>nav');if(!nav||nav.dataset.kk2)return;nav.dataset.kk2='1';const bs=nav.querySelectorAll('button');
 if(bs[1])bs[1].textContent=tr('자산');if(bs[2])bs[2].innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M9 9v6M12 9v6M15 9v6"/></svg>${esc(tr('결제'))}`;}

const NAD={ruki:{title:'루키',sub:'대사 367',head:'대사 368',btn:'대사 370'},tws:{title:'TWS 컴백',sub:'대사 369',head:'TWS 컴백',btn:'자세히 보기'}};
function nativeAd(root){const ad=root.querySelector('.kakao-native-ad');if(!ad)return;const k=adNow();if(ad.dataset.kk2===k)return;ad.dataset.kk2=k;const n=NAD[k];
 ad.innerHTML=`${B('kk2-ad',`<i class="kk2-nad-art">${AD_ART[k]}</i><b>${esc(tr(n.head))}</b><small>${esc(tr(n.sub))}</small>`,`data-id="${k}" class="kk2-nad-hero ${k}"`)}<span>AD</span><footer><strong>${esc(tr(n.title))}</strong>${B('kk2-ad',esc(tr(n.btn)),`data-id="${k}"`)}</footer>`;}

const SCAN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5V6a2 2 0 0 1 2-2h2.5M15.5 4H18a2 2 0 0 1 2 2v2.5M20 15.5V18a2 2 0 0 1-2 2h-2.5M8.5 20H6a2 2 0 0 1-2-2v-2.5M4 12h16"/></svg>';
function headIcons(root){const h=root.querySelector('.detail-kakao-header');if(!h||h.dataset.kk2icons)return;h.dataset.kk2icons='1';
 const set=(sel,svg)=>{const b=h.querySelector(sel);if(b)b.innerHTML=svg;};set('[data-a="kakao-native-search"]',ic.search);set('[data-a="kakao-qr"]',SCAN);set('[data-a="kakao-menu"]',ic.gear);}

const SY_BDAY=[11,7];
function bdayPage(){const today=typeof stDayDate==='function'?stDayDate(ST().day||0):new Date();const b=new Date(today.getFullYear(),SY_BDAY[0]-1,SY_BDAY[1]);
 const days=Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-new Date(today.getFullYear(),today.getMonth(),today.getDate()))/864e5);
 const dd=days===0?tr('오늘'):days>0?'D-'+days:'';const wk='일월화수목금토'[b.getDay()];
 O.hidden=false;O.classList.add('kk2-ovl');
 O.innerHTML=`<div class="kk2-bday-page"><header>${B('dismiss',ic.back,'class="kk2-bd-back" aria-label="뒤로"')}<h1>${esc(tr('대사 371'))}</h1><span></span></header>
 <div class="kk2-bd-body"><h3>${esc(tr(days===0?'대사 372':'대사 373'))}</h3>
 <div class="kk2-row kk2-bd-row">${avatar('sy')}<span class="kk2-copy"><strong>${esc(nameOf('sy'))}</strong><small>${SY_BDAY[0]}${esc(tr('월'))} ${SY_BDAY[1]}${esc(tr('일'))} (${esc(tr(wk))})</small></span>${dd?`<em class="kk2-bd-dd">${esc(dd)}</em>`:''}${B('kk2-bd-gift',esc(tr('선물하기')),'class="kk2-bd-gift"')}</div>
 <h3>${esc(tr('대사 374'))}</h3><p class="kk2-bd-empty">${esc(tr('대사 375'))}</p></div></div>`;}
extraActions['kk2-bday']=bdayPage;

{const ss0=extraActions['kakao-shopping-section'];extraActions['kakao-shopping-section']=id=>{if(id!=='홈'&&document.querySelector('.glass[data-kk2]'))return;return ss0?.(id);};}
extraActions['kk2-bd-gift']=()=>{closeOverlay();if(typeof kakao==='function')kakao('shopping');};

const glass=()=>document.querySelector('.glass');
function apply(){const root=S.firstElementChild,g=glass();if(!root||!g)return;const isKakao=root.classList.contains('detail-kakao')||root.classList.contains('chat-page');
 if(!isKakao){if(g.dataset.kk2)delete g.dataset.kk2;return;}const isRoom=root.classList.contains('chat-page');if(g.dataset.kk2!==(isRoom?'room':'1'))g.dataset.kk2=isRoom?'room':'1';root.classList.add('kk2-page');dock(root);
 morePay(root);services(root);payBar(root);nativeAd(root);headIcons(root);if(root.classList.contains('chat-page'))room(root);else if(current==='kakao'){if(root.querySelector('#chat-list')){chats(root);placeAd(root);}else if(root.querySelector('.detail-kakao-own,.detail-kakao-updates')||root.querySelector('[data-a="detail-kakao-news"]')){friends(root);placeAd(root);}}}
let busy=false;new MutationObserver(()=>{if(busy)return;busy=true;try{apply();}finally{busy=false;}}).observe(S,{childList:true,subtree:true});apply();
if(typeof I18N!=='undefined'){const T=[['통화','通話','通话','Calls'],['대사 365','대사 376','대사 377','Message'],['대사 362','대사 378','대사 379','Updated profiles'],['대사 380','대사 381','대사 382','View stories'],
 ['친구','友だち','好友','Friends'],['대사 383','名前順','按名称','A–Z'],['대사 384','追加順','대사 385','Recently added'],['대사 366','대사 386','대사 387','대사 388'],
 ['1:1 채팅','1:1トーク','1:1聊天','1:1 Chat'],['대사 359','대사 389','대사 390','Text me after practice'],['대사 360','대사 391','대사 392','Another safe day'],['대사 361','대사 393','대사 394','Go get ’em, sweetie'],['대사 367','대사 395','대사 396','You worked hard today'],['대사 368','대사 397','Ruki的歌单','Ruki’s playlists'],['TWS 컴백','대사 398','TWS回归','TWS comeback'],['대사 369','대사 399','대사 400','New album pre-orders open'],['자산','資産','资产','Assets'],['결제','決済','支付','Pay'],['루키','ルキ','Ruki','Ruki'],['대사 370','대사 401','前往','Visit'],['자세히 보기','대사 402','대사 403','Learn more'],['대사 371','대사 404','대사 405','Friends’ birthdays'],['대사 373','대사 406','대사 407','Upcoming birthdays'],['대사 372','대사 408','대사 409','Birthdays today'],['대사 374','대사 410','대사 411','Past birthdays'],['대사 375','대사 412','대사 413','대사 414'],['선물하기','대사 415','送礼物','Send a gift'],['오늘','今日','今天','Today']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}
})();

{let stick=true,lastSc=null,lastConv='',lastH=0;
 document.addEventListener('scroll',e=>{const s=e.target;if(s&&s.id==='chat-scroll')stick=s.scrollTop+s.clientHeight>=s.scrollHeight-80;},true);
 const go=sc=>{const f=()=>{sc.scrollTop=sc.scrollHeight;};f();requestAnimationFrame(f);setTimeout(f,150);};
 new MutationObserver(()=>{if(current!=='chat')return;const sc=document.querySelector('.glass[data-kk2] #chat-scroll');if(!sc)return;const conv=typeof person!=='undefined'?person:'';
  if(conv!==lastConv){lastConv=conv;stick=true;}
  if(sc!==lastSc){const top=lastSc&&!stick?lastSc.scrollTop:null;lastSc=sc;lastH=sc.scrollHeight;if(top===null)go(sc);else sc.scrollTop=top;return;}
  if(sc.scrollHeight>lastH){lastH=sc.scrollHeight;if(stick)go(sc);}}).observe(document.body,{childList:true,subtree:true});}
