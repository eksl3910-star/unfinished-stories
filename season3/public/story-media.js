
const AGENCY_NAME='대사 5465';
const AGENCY_NUMBER='+82 2-6937-0039';

const STORY_NOTICES=[
 {id:'W-N001',stage:2,date:'20:50',title:'대사 2990',body:`안녕하세요. ${AGENCY_NAME}대사 5466`}
];
function stNoticeList(){const st=xStage();return STORY_NOTICES.filter(n=>(n.stage||0)<=st&&(!n.when||n.when())).reverse();}
const smBaseWvHome=wvHome;wvHome=function(){let html=smBaseWvHome();const list=stNoticeList();if(!list.length)return html;const rows=list.map(n=>B('st-wv-notice',`<i><img src="assets/weverse/html-notice.svg" alt=""></i><span>${esc(n.title)}</span>`,`data-id="${n.id}"`)).join('');return html.replace('<div class="wv-card wv-notices">','<div class="wv-card wv-notices">'+rows);};
extraActions['st-wv-notice']=id=>{const n=STORY_NOTICES.find(x=>x.id===id);if(!n)return;wvScroll=$('#wv-scroll')?.scrollTop||0;const d=stDayDate(n.day??0);wvRender(`<article class="wv-notice-detail st-notice"><h2>${esc(n.title)}</h2><p class="st-notice-meta">TWS · ${d.getMonth()+1}. ${d.getDate()}. ${n.date}</p><div class="st-notice-body">${esc(n.body).replaceAll('\n','<br>')}</div></article>`,{detail:'공지사항',hero:false,dock:false});ST().s['VIEW_'+id.replace(/-/g,'_')]=true;save();};
extraActions['x-open-weverse']=()=>{showApp('weverse');setTimeout(()=>extraActions['st-wv-notice'](STORY_NOTICES[0]?.id),450);};

const STORY_NEWS=[
 {id:'N-001',stage:1,outlet:'대사 1810',reporter:'대사 1811',time:'19:58',title:'대사 5467',body:['대사 1813','대사 5468','대사 5469'],comments:[['대사 5470','1.2천'],['대사 5471','884'],['대사 5472','652']]},
 {id:'N-002',stage:2,outlet:'대사 1816',reporter:'대사 1817',time:'21:02',title:`[공식] ${AGENCY_NAME} 대사 5473`,body:[`${AGENCY_NAME}대사 5474`,'대사 5475','대사 5476'],comments:[['대사 5477','3.1천'],['대사 5478','2.7천'],['대사 5479','1.9천'],['대사 5480','740']]},
 {id:'N-003',stage:3,outlet:'대사 1816',reporter:'대사 1817',time:'11:12',day:1,title:'대사 5481',body:['대사 5482','대사 5483','대사 5484'],comments:[['대사 5485','4.4천'],['대사 5486','3.8천'],['대사 5487','1.1천']]}
];
function stNewsLive(){const st=xStage();return STORY_NEWS.filter(n=>(n.stage||0)<=st&&(!n.when||n.when()));}
const ST_NEWS_KEYS=/신유|투어스|tws|열애|사생|소속사|플레디스|공식|입장|계정|여친|사과|정정/i;
function stIsNewsQuery(q){
 if(ST_NEWS_KEYS.test(q)||(I18N.locale==='en'&&/\b(shinyu|tws|dating|stalker|sasaeng|agency|pledis|statement|girlfriend|correction|apology)\b/i.test(q)))return true;
 return window.TUS_STORY===2&&/사진 원본|シンユ|熱愛|所属事務所|元の写真|申惟|恋爱传闻|经纪公司声明|原图|\boriginal photo\b/i.test(q);
}
function stNewsPosted(stamp){
 const label=window.TUS_STORY===2&&({ja:'掲載','zh-CN':'发布',en:'Published'})[I18N.locale];
 return (label||'입력')+' '+stamp;
}
function stNewsRights(outlet,spaced=false){
 const label=window.TUS_STORY===2&&({ja:'대사 5488','zh-CN':'대사 5489',en:'대사 5490'})[I18N.locale];
 return label?'ⓒ '+I18N.t(outlet)+' · '+label:'ⓒ '+outlet+', 무단'+(spaced?' ':'')+'대사 5491';
}
let stSafariStack=[];
function stSafariPage(inner,title){current='safari';render(`<div class="app-page detail-safari st-safari"><div class="content st-safari-scroll">${inner}</div>${detailSafariBar()}</div>`,'white');const q=$('#safari-query');if(q)q.value=title||'';stBindSafariForm();}
function stBindSafariForm(){const f=$('#detail-safari-form');if(!f)return;const c=f.cloneNode(true);f.replaceWith(c);c.querySelectorAll('button[data-a]').forEach(b=>b.type='button');c.addEventListener('submit',e=>{e.preventDefault();stSafariSearch(($('#safari-query')?.value||'').trim());});}
function stSafariSearch(q){if(!q)return;if(!stIsNewsQuery(q)||!stNewsLive().length){window.open(/^https?:\/\//i.test(q)?q:'https://www.google.com/search?q='+encodeURIComponent(q),'_blank','noopener');return;}stSafariStack.push(['search',q]);ST().s.SAFARI_SEARCHED=true;save();
 const news=stNewsLive().slice().reverse(),story2=window.TUS_STORY===2;
 const related=['대사 1636',story2?'대사 5492':'대사 5493','대사 5494','대사 5495'];
 const preview=n=>(story2||I18N.locale==='en'?I18N.t(n.body[0]):n.body[0]).slice(0,60);
 stSafariPage(`<div class="st-serp"><p class="st-serp-tab"><b>전체</b><span>뉴스</span><span>이미지</span><span>동영상</span></p><h3>뉴스</h3>${news.map(n=>B('st-news',`<small>${esc(story2?I18N.t(n.outlet):n.outlet)} · ${story2?I18N.t(n.day?'1일 전':'방금'):n.day?'1일 전':'방금'}</small><b>${esc(n.title)}</b><span>${esc(preview(n))}…</span>`,`data-id="${n.id}" class="st-serp-item"`)).join('')}<h3>관련 검색어</h3><div class="st-serp-chips">${related.map(t=>B('st-safari-q',esc(t),`data-id="${esc(t)}"`)).join('')}</div></div>`,q);}
function stArticle(id){const n=STORY_NEWS.find(x=>x.id===id);if(!n)return;stSafariStack.push(['news',id]);ST().s['READ_'+id.replace(/-/g,'_')]=true;save();const d=stDayDate(n.day||0);
 const stamp=`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')} ${n.time}`;
 const reporter=window.TUS_STORY===2?I18N.t(n.reporter):n.reporter;
 const comments=n.comments?`<section class="st-comments"><h3>댓글 ${n.comments.length*137}</h3>${n.comments.map(([t,l])=>`<div class="st-comment"><b>${esc(floodHandle(t.length,31).slice(0,4))}****</b><p>${esc(t)}</p><small>👍 ${l}</small></div>`).join('')}</section>`:'';
 stSafariPage(`<article class="st-article"><p class="st-outlet">${esc(n.outlet)}</p><h1>${esc(n.title)}</h1><p class="st-byline">${esc(reporter)} · ${esc(stNewsPosted(stamp))}</p><div class="st-photo-slot"></div>${n.body.map(p=>`<p>${esc(p)}</p>`).join('')}<p class="st-copy">${esc(stNewsRights(n.outlet))}</p></article>${comments}<section class="st-related"><h3>관련 기사</h3>${stNewsLive().filter(x=>x.id!==id).map(x=>B('st-news',esc(x.title),`data-id="${x.id}"`)).join('')}</section>`,window.TUS_STORY===2?I18N.t(n.title):n.title);}
Object.assign(extraActions,{'st-news':stArticle,'st-safari-q':q=>stSafariSearch(q),'st-safari-back':()=>{stSafariStack.pop();const prev=stSafariStack.pop();if(!prev)return safari();prev[0]==='search'?stSafariSearch(prev[1]):stArticle(prev[1]);}});
const smBaseSafari=safari;safari=function(){stSafariStack=[];smBaseSafari();stBindSafariForm();};const smBaseSafariBack=extraActions['detail-safari-back'];extraActions['detail-safari-back']=(...a)=>{if(S.querySelector('.st-safari'))return extraActions['st-safari-back']();return smBaseSafariBack?.(...a);};extraRoutes.safari=safari;extraActions.safari=safari;

ST().log.agency=ST().log.agency||[];ST().read.agency=ST().read.agency||0;
STORY_CONVS.agency=AGENCY_NUMBER;
function stSmsRow(){const vis=stVisible('agency');if(!vis.length)return null;const last=vis.at(-1);return {id:'agency',from:AGENCY_NUMBER,preview:last.text,time:last.day===ST().day?last.time:'어제',unread:stUnread('agency')>0};}
const smBaseMessages=messages;messages=function(){smBaseMessages();const r=stSmsRow();if(!r)return;const list=S.querySelector('.detail-message-list');if(!list)return;list.insertAdjacentHTML('afterbegin',B('sms',`${r.unread?'<i class="sms-unread-dot"></i>':''}${avatar('unknown','circle')}<span class="detail-message-copy"><strong>${esc(r.from)}</strong><p>${esc(r.preview)}</p></span><time>${esc(r.time)}　›</time>`,'data-id="agency" class="detail-message-row"'));};extraActions.messages=messages;extraRoutes.messages=messages;
function stAgencyThread(){current='sms';stMarkRead('agency');save();const node=stPendingNode('agency');let lastDay=null;
 const body=stAllLines('agency').map(l=>{let h='';if(l.day!==lastDay){lastDay=l.day;const d=stDayDate(l.day);h+=`<p class="sms2-time">${lastDay===stAllLines('agency')[0].day&&!h?'문자 메시지 · SMS<br>':''}${d.getMonth()+1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]}) ${esc(l.time)}</p>`;}return h+(l.who==='me'?`<div class="sms2-bubble mine">${esc(l.text)}</div>`:`<div class="sms2-bubble">${esc(l.text)}</div>`);}).join('');
 render(`<div class="app-page sms2-page"><header class="sms2-head">${detailCircle('messages','<img src="assets/ui/ios-back.png" alt="">','aria-label="뒤로"')}<div class="sms2-who">${avatar('unknown','circle')}${B('sms2-info',`${esc(AGENCY_NUMBER)}<span>›</span>`,'class="sms2-number"')}</div></header><div class="content sms2-scroll" id="sms2-scroll">${body}${ST().log.agency.some(l=>l.who==='them'&&l.showAt>Date.now()&&l.showAt-Date.now()<3200)?'<div class="sms2-typing"><i></i><i></i><i></i></div>':''}</div>${node?`<div class="sms2-choices">${STORY_NODES[node].choices.map((c,i)=>c.hide?'':B('st-choose',esc(c.t),`data-id="${node}" data-i="${i}"`)).join('')}</div>`:''}<div class="sms2-input">${detailCircle('sms2-plus',icon('plus'),'aria-label="첨부"')}<div class="sms2-field">문자 메시지 · SMS</div></div></div>`,'white');const sc=$('#sms2-scroll');if(sc)sc.scrollTop=99999;stAgencySig=stSig('agency');}
let stAgencySig='';
const smBaseSms=extraActions.sms;extraActions.sms=id=>{if(id==='agency'){closeOverlay();return stAgencyThread();}smBaseSms(id);};
const smBaseRefresh=stRefresh;stRefresh=function(force){smBaseRefresh(force);if(current==='sms'&&S.querySelector('.sms2-page')&&S.querySelector('[data-a="sms2-info"]')?.textContent.includes(AGENCY_NUMBER)){const sig=stSig('agency');if(force||sig!==stAgencySig)stAgencyThread();}};
const smBaseBanners=stBanners;stBanners=function(){smBaseBanners();const s=ST(),vis=stVisible('agency').filter(l=>l.who==='them'),seen=s.banners.agency||0;if(vis.length>seen){s.banners.agency=vis.length;const viewing=current==='sms'&&S.querySelector('.sms2-page');if(!viewing&&!floodDnd())floodBanner('messages',AGENCY_NUMBER,vis.at(-1).text);}};

const ST_OLD_CALLS=[{who:'sy',day:-1,time:'오후 11:02',out:false,dur:1520},{who:'mom',day:-2,time:'오후 6:12',out:true},{who:'sb',day:-3,time:'오후 9:40',out:true},{who:'dh',day:-6,time:'오후 2:43',out:false}];
function stCallName(id){return id==='mom'?'엄마':STORY_CONVS[id]||people[id]?.name||id;}

function stWho(name){const n=String(name||'').trim();if(!n)return null;
 const tr=k=>{try{return typeof I18N!=='undefined'&&I18N.t?I18N.t(k):k;}catch(e){return k;}};
 for(const id of ['mom',...Object.keys(typeof people!=='undefined'?people:{})]){if(id==='me')continue;
  const c=[id==='mom'?'엄마':people[id]?.name,stCallName(id)];try{const C=window.TUS_CAST;if(C){c.push(C.name?.(id),C.kakaoName?.(id));}}catch(e){}
  for(const x of c.slice())if(x)c.push(tr(x));
  if(c.some(x=>x&&String(x).trim()===n))return id;}
 return null;}
const smBasePhone=phone;phone=function(mode='keypad'){smBasePhone(mode);if(mode!=='recent')return;const box=S.querySelector('.detail-calls');if(!box)return;const s=ST();const live=s.calls.slice().reverse().map(c=>({who:c.from,day:c.day,time:c.time,missed:c.missed,in:true}));
 box.innerHTML=[...live,...ST_OLD_CALLS].map(c=>`<div class="detail-call-row">${avatar(c.who==='mom'?'me':c.who,'circle')}<span><strong class="${c.missed?'missed':''}">${esc(stCallName(c.who))}</strong><small>${c.missed?'부재중 전화':c.out?'↗ 휴대전화':'대사 5496'}</small></span><time>${c.day===s.day?esc(c.time):c.day===s.day-1?'어제':`${stDayDate(c.day).getMonth()+1}. ${stDayDate(c.day).getDate()}.`}</time>${detailCircle('detail-call-contact',icon('phone'),`data-id="${c.who}" aria-label="${esc(stCallName(c.who))}에게 전화"`)}</div>`).join('');};extraActions.phone=phone;extraRoutes.phone=phone;extraActions['phone-tab']=phone;extraActions['detail-phone-tab']=phone;
extraActions['detail-call-contact']=id=>{closeOverlay();callScreen(stCallName(id));};
const smBaseCallScreen=callScreen;callScreen=function(name){smBaseCallScreen(name);const st=S.querySelector('.call-status');if(!st)return;const story=Object.values(STORY_CONVS).includes(name)||name==='엄마';setTimeout(()=>{if(current==='call'&&st.isConnected)st.textContent=story&&ST().startedAt?'응답 없음':'대사 3446';},7000);setTimeout(()=>{if(current==='call'&&st.isConnected)phone('recent');},9500);};

function stMask010(text){return String(text).replace(/010-(\d{4})-(\d{4})/g,(m,a,b)=>{const d=(a+b).split(''),h=[...a+b].reduce((n,c)=>(n*31+Number(c))%100003,7);let i=h%8,j=(h>>3)%8;if(j===i)j=(i+5)%8;d[i]='X';d[j]='X';return `010-${d.slice(0,4).join('')}-${d.slice(4).join('')}`;});}
function stMaskIn(root){if(!root)return;const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=walk.nextNode())){if(n.parentElement?.closest('#digits,input,textarea,[data-nomask]'))continue;if(/010-\d{4}-\d{4}/.test(n.nodeValue))n.nodeValue=stMask010(n.nodeValue);}}

function stMaskScreen(){stMaskIn(S);stMaskIn(O);}
const stMaskObs=new MutationObserver(()=>stMaskScreen());[S,O].forEach(el=>el&&stMaskObs.observe(el,{childList:true,subtree:true,characterData:true}));

const smBaseBadges=floodBadges;floodBadges=function(){smBaseBadges();const read=smsReadSet(),n=stUnread('agency')+SMS_THREADS.filter(t=>!read.has(t.id)).length;document.querySelectorAll('[data-a="app"][data-id="messages"]').forEach(icon=>{let b=icon.querySelector(':scope>.flood-badge');if(!n){b?.remove();return;}if(!b){b=document.createElement('span');b.className='flood-badge';icon.append(b);}b.textContent=n>99?'99+':String(n);});};

{const base=detailDialMatchHTML;detailDialMatchHTML=function(){const html=base();if(!html)return html;const m=detailDialMatches()[0];if(!m||m.local)return html;
 const raw=detailPhoneDigits(m.number),masked=stMask010(detailFormattedDigits(raw)),q=String(typeof digits==='string'?digits:''),start=raw.indexOf(q);let di=0;
 const spans=[...masked].map(ch=>{if(!/[\dX]/.test(ch))return ch;const i=di++;const hit=q&&start>=0&&i>=start&&i<start+q.length&&ch!=='X';return `<span class="${hit?'dial-match-hit':''}">${ch}</span>`;}).join('');
 const t=document.createElement('template');t.innerHTML=html;const n=t.content.querySelector('.dial-match-number');if(n)n.innerHTML=spans;const b=t.content.firstElementChild;if(b?.getAttribute('aria-label'))b.setAttribute('aria-label',stMask010(b.getAttribute('aria-label')));return t.innerHTML;};}
{const m0=extraActions['detail-dial-match'];extraActions['detail-dial-match']=()=>{const ms=detailDialMatches();if(ms.length===1&&!ms[0].local)return extraActions['detail-call-contact'](ms[0].id);m0();stMaskIn(O);};}
{const p0=extraActions['detail-dial-pick'];extraActions['detail-dial-pick']=id=>{if(id&&!String(id).startsWith('local:')&&['sy','dh','yj'].includes(String(id)))return extraActions['detail-call-contact'](id);return p0?.(id);};}

{const ID_BY_NAME=()=>{const m={엄마:'mom'};for(const [k,v] of Object.entries(STORY_CONVS||{}))m[v]=k;for(const k of ['sy','dh','yj'])if(people[k])m[people[k].name]=k;return m;};
 const toMin=t=>{const m=String(t||'').match(/(오전|오후)\s*(\d+):(\d+)/);if(!m)return 0;let h=+m[2]%12;if(m[1]==='오후')h+=12;return h*60+ +m[3];};
 const cs0=callScreen;callScreen=function(name){const r=cs0.apply(this,arguments);try{const s=ST(),mins=typeof stMinutes==='function'&&stMinutes()!=null?stMinutes():new Date().getHours()*60+new Date().getMinutes();
  (s.outCalls=s.outCalls||[]).push({who:ID_BY_NAME()[name]||'',name:String(name),day:s.day||0,time:stLabel(mins),at:(s.day||0)*1440+Math.floor(mins%1440)});if(s.outCalls.length>40)s.outCalls.shift();save();}catch(e){}return r;};
 call=callScreen;
 const ph0=phone;phone=function(mode='keypad'){const r=ph0.apply(this,arguments);if(mode!=='recent')return r;const box=S.querySelector('.detail-calls');if(!box)return r;const s=ST();
  const live=s.calls.map(c=>({who:c.from,day:c.day,time:c.time,missed:c.missed,at:(c.day||0)*1440+toMin(c.time)}));
  const out=(s.outCalls||[]).map((c,i)=>({who:c.who,name:c.name,day:c.day,time:c.time,out:true,at:c.at+i*1e-4}));
  const old=ST_OLD_CALLS.map(c=>({...c,at:c.day*1440+toMin(c.time)}));
  const all=[...live,...out,...old].sort((a,b)=>b.at-a.at);
  const when=c=>c.day===s.day?esc(c.time):c.day===s.day-1?'어제':`${stDayDate(c.day).getMonth()+1}. ${stDayDate(c.day).getDate()}.`;
  box.innerHTML=all.map(c=>{const nm=c.who?stCallName(c.who):c.name;return `<div class="detail-call-row">${avatar(c.who==='mom'?'me':c.who||'unknown','circle')}<span><strong class="${c.missed?'missed':''}"${c.who?'':' data-nomask'}>${esc(nm)}</strong><small>${c.missed?'부재중 전화':c.out?'↗ 휴대전화':'대사 5496'}</small></span><time>${when(c)}</time>${c.who?detailCircle('detail-call-contact',icon('phone'),`data-id="${c.who}" aria-label="${esc(nm)}에게 전화"`):detailCircle('detail-recall',icon('phone'),`data-id="${esc(c.name)}" aria-label="${esc(nm)}에게 전화"`)}</div>`;}).join('');stMaskIn(box);return r;};
 extraActions.phone=phone;extraRoutes.phone=phone;extraActions['phone-tab']=phone;extraActions['detail-phone-tab']=phone;
 extraActions['detail-recall']=n=>{closeOverlay();callScreen(n);};}
