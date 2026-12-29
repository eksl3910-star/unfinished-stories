

appNames.naver='NAVER';
{const f=LAUNCH_FOLDERS.find(x=>x.id==='daily');if(f&&!f.apps.includes('naver'))f.apps.push('naver');}
/* App Library: newest install goes first in 최근 추가된 항목 */
{const g=LIBRARY_GROUPS['최근 추가된 항목'];if(g&&!g.includes('naver'))g.unshift('naver');}
const NV_N='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M18 15h9l7 13V15h8v30h-9l-7-13v13h-8z" fill="currentColor"/></svg>';
const nvBaseIcon=appIcon;appIcon=function(id){return id==='naver'?`<span class="app-icon native-image nv-icon">${NV_N}</span>`:nvBaseIcon(id);};

/* ── small helpers ── */
const nvSvg=(d,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const NVI={
 menu:nvSvg('<path d="M4 6.5h16M4 12h16M4 17.5h16"/>'),
 bell:nvSvg('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>'),
 cam:nvSvg('<rect x="3" y="6.5" width="18" height="13" rx="4"/><path d="M8.5 6.5 10 4h4l1.5 2.5"/><circle cx="12" cy="13" r="3.4"/>'),
 glass:nvSvg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>','stroke-width="2.4"'),
 back:nvSvg('<path d="M20 12H5m6-6-6 6 6 6"/>'),
 left:nvSvg('<path d="m15 5-7 7 7 7"/>'),right:nvSvg('<path d="m9 5 7 7-7 7"/>'),
 reload:nvSvg('<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4v4.5H15"/>'),
 x:nvSvg('<path d="m6 6 12 12M18 6 6 18"/>'),
 clock:nvSvg('<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>'),
 mic:nvSvg('<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>'),
 pin:nvSvg('<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
 gear:nvSvg('<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>'),
 more:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="18.5" r="1.6" fill="currentColor"/></svg>',
 share:nvSvg('<path d="M12 15V3.5m-4 4 4-4 4 4"/><path d="M6 11H5v9.5h14V11h-1"/>'),
 heart:nvSvg('<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>'),
 mark:nvSvg('<path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/>'),
 cart:nvSvg('<path d="M4 8.5h16l-1.6 11H5.6z"/><path d="M8.5 8.5a3.5 3.5 0 0 1 7 0"/>'),
 tHome:nvSvg('<path d="M4.5 10.5 12 4l7.5 6.5V20h-15z"/><path d="M9.6 17v-6l4.8 6v-6"/>'),
 tToday:nvSvg('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 9.5h8M8 13h5"/>'),
 tClip:nvSvg('<circle cx="12" cy="12" r="8.2"/><path d="m10.3 8.8 5 3.2-5 3.2z"/>'),
 tMy:nvSvg('<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="10" r="3"/><path d="M6.4 18.2a6.3 6.3 0 0 1 11.2 0"/>'),
 nBox:nvSvg('<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M9.5 16V8l5 8V8"/>')
};
const nvClean=s=>{const d=document.createElement('div');d.innerHTML=s;return d.textContent;};
const nvAgo=d=>{const m=Math.floor(((window.s3Now?window.s3Now():Date.now())-new Date(d))/60000);return m<60?Math.max(1,m)+'분 전':m<1440?Math.floor(m/60)+'시간 전':Math.floor(m/1440)+'일 전';};
const nvHost=u=>{try{return new URL(u).hostname.replace(/^www\.|^m\./,'');}catch{return '';}};
const nvStory=q=>stIsNewsQuery(q);
const nvMD=d=>`${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}.`;
const NV_IMG={'N-001':'x-tip','N-002':'x-tip','N-003':'a-1','N-004P':'fourcut'};
const nvImg=id=>NV_IMG[id]?`assets/story/${NV_IMG[id]}.webp`:(typeof muArt==='function'?muArt(0):'');
/* 시즌3: 글마다 사진(assets/story3) — 순서는 NV_FEED 와 같다 */
const NV_PIC=['n-book','n-roof','n-walk','n-cvs','n-lib','u-pan'].map(x=>'assets/story3/'+x+'.webp');
const NV_GRAD=['linear-gradient(135deg,#f6d365,#fda085)','linear-gradient(135deg,#a1c4fd,#c2e9fb)','linear-gradient(135deg,#d4fc79,#96e6a1)','linear-gradient(135deg,#e0c3fc,#8ec5fc)','linear-gradient(135deg,#fbc2eb,#a6c1ee)','linear-gradient(135deg,#ffecd2,#fcb69f)'];

/* ── in-app (fictional) everyday content ── */
const NV_FEED=[['동네기록','퇴근길에 들르기 좋은 조용한 동네 서점 세 곳'],['오늘의자취','연말에 혼자 보기 좋은 영화 여섯 편'],['산책일지','눈 온 다음 날 걷기 좋은 산책 코스 정리'],['편의점탐방','이번 주 편의점 신상 디저트 솔직하게 먹어봄'],['주말어디가','크리스마스에 예약 없이 가는 실내 전시 모음'],['한끼레시피','냉장고 털어서 만드는 10분 덮밥']];
const NV_PRESS={
 news:[['한빛일보','한빛',[ '오늘 밤부터 서울 많은 눈… 화이트 크리스마스 예보','지하철 2호선 일부 구간 출근길 지연… "신호 장애 복구 중"','공공 자전거 이용 1년 새 18% 늘어… 출퇴근 비중 커져','성탄절 전야 지하철 막차 1시간 연장','동네 상권 살린다… 골목 트리 점등']],['서울데일리','서울',['겨울철 난방비 아끼는 법… "실내 온도 1도만 낮춰도"','도심 공원 야간 조명 확대… 산책객 "안심된다"','배달 앱 수수료 개편안 발표… 소상공인 반응 엇갈려','독감 예방접종 무료 대상 확대, 내년 1월까지']]],
 enter:[['스타투데이','스타',['새 주말극 첫 방송 시청률 7%대 출발','크리스마스 가요대전 내일 생방송… MC 라인업 공개','인기 예능 시즌3 확정, 원년 멤버 합류','아이돌 그룹 연말 콘서트 티켓 오픈 1분 만에 매진']]],
 sports:[['스포츠라인','SL',['프로배구 5연승… 선두 질주','시즌 마친 투수 "내년엔 더 많은 이닝"','마라톤 동호인 대회, 시민 5천 명 참가','유소년 축구 리그 결승, 승부차기 끝 우승']]],
 econ:[['머니포커스','머니',['원·달러 환율 1,380원대 마감… 사흘째 하락','성탄 앞두고 딸기 가격 안정세','청년 월세 지원 신청 이달 접수 시작','카드사 연말 할인 이벤트 잇따라']]]
};
const NV_ALARMS=[['login','네이버 로그인','새로운 환경에서 네이버 계정으로 로그인되었어요. 본인의 활동이 맞는지 확인해 주세요.',150],['sec','보안기능','2단계 인증 설정이 완료되었습니다.',1500],['store','동네빵집','이번 주말 단골 쿠폰이 도착했어요. 갓 구운 소금빵과 함께 확인해 보세요.',1700]];

/* ── state & navigation ── */
let nvStack=[],nvTab='all',nvCat='news',nvChip='all',nvAlarmTab='alarm',nvMyTab='pay';
let nvQ='',nvCache={};
const nvRecent=()=>state.nvRecent=state.nvRecent||[];
const nvSeen=()=>state.nvSeenNews=state.nvSeenNews||[];
const nvAlarmNews=()=>stNewsLive().slice().reverse();
const nvUnread=()=>nvAlarmNews().filter(n=>!nvSeen().includes(n.id)).length;
function nvGo(entry,push=true){if(push)nvStack.push(entry);const [k,a]=entry;current='naver';
 ({home:nvHome,today:nvToday,input:nvInput,search:nvResults,article:nvArticle,alarm:nvAlarm,my:nvMy,shop:nvShop,clip:nvClip})[k](a);}
function nvBack(){nvStack.pop();const prev=nvStack[nvStack.length-1];prev?nvGo(prev,false):nvGo(['home']);}
function nvPage(cls,inner,after=''){render(`<div class="app-page nv2 ${cls}"><div class="content nv-scroll">${inner}</div>${after}</div>`,cls==='nv-clipp'||matchMedia('(prefers-color-scheme:dark)').matches?'white':'');}
const nvTabbar=on=>`<nav class="nv-tabbar">${[['shop','<span class="nv-shopi">N+<br><b>쇼핑</b></span>','쇼핑'],['home',NVI.tHome,'홈'],['today',NVI.tToday,'투데이'],['clip',NVI.tClip,'클립'],['my',NVI.tMy,'마이']].map(([k,i,l])=>B('nv-tab-'+k,`${i}<span>${l}</span>`,`class="${on===k?'on':''}${k==='shop'?' shop':''}"`)).join('')}</nav>`;
const nvBrowserBar=()=>`<nav class="nv-bbar">${B('nv-go-home',NVI.nBox,'aria-label="네이버 홈"')}${B('nv-back',NVI.left,'aria-label="뒤로"')}${B('nv-noop',NVI.right,'aria-label="앞으로" class="dim"')}${B('nv-open-input',NVI.glass,'aria-label="검색"')}${B('nv-reload',NVI.reload,'aria-label="새로고침"')}${B('nv-noop',NVI.menu,'aria-label="메뉴"')}</nav>`;

/* ── home ── */
function nvHome(){const st=xStage(),d=(window.s3Now?window.s3Now():new Date()),n=nvUnread();
 const story=st>=1?nvAlarmNews().slice(0,2).map(x=>[x.outlet,x.title,`<img src="${nvImg(x.id)}" alt="">`,x.id]):[];
 const daily=NV_FEED.map((x,i)=>[x[0],x[1],`<img src="${NV_PIC[i]}" alt="" loading="lazy">`,'']);
 const feed=[...story,...daily].slice(0,6);
 nvPage('nv-homep',`<header class="nv-top">${B('nv-noop',NVI.menu,'aria-label="메뉴"')}${B('nv-noop','<span class="nv-pay">pay</span>','aria-label="페이"')}<span class="sp"></span>${B('nv-alarm',`${NVI.bell}${n?`<em>${n}</em>`:''}`,'aria-label="알림" class="nv-bell"')}</header>
 <button class="nv-pill" data-a="nv-open-input"><span class="nv-logo-n">${NV_N}</span><span class="sp"></span><span class="nv-pill-i">${NVI.cam}</span><span class="nv-pill-div"></span><span class="nv-ai"></span></button>
 <div class="nv-ad"><i class="nv-ad-art"></i><div><b>크리스마스 선물 기획전</b><span>오늘 하루 최대 40% 할인</span></div></div>
 <div class="nv-widgets"><div class="nv-w"><b>${typeof weatherCache!=='undefined'&&weatherCache?({'눈':'눈','맑음':'맑음'}[weatherLabel(weatherCache.current.weather_code)]||'흐림')+' '+weatherCache.current.temperature_2m.toFixed(1)+'°':'눈 -1.4°'}</b><span>서울</span><i class="nv-moon"></i></div><div class="nv-w"><b>742.18 <em class="up">▲0.84%</em></b><span>코스닥</span></div><div class="nv-w"><b>미세 <em class="g">좋음</em></b><span>초미세 <em class="g">좋음</em></span></div></div>
 <div class="nv-feed">${feed.map(([who,t,img,id])=>B(id?'nv-article':'nv-noop',`<div class="nv-thumb">${img}<span class="nv-who"><i></i>${esc(who)}</span><span class="nv-dots">•••</span></div><p>${esc(t)}</p>`,`data-id="${id}" class="nv-card2"`)).join('')}</div>`,nvTabbar('home'));}

/* ── search input ── */
function nvInput(){const r=nvRecent();
 nvPage('nv-inputp',`<form class="nv-sbar" id="nv-form">${B('nv-back',NVI.back,'type="button" aria-label="뒤로"')}<input id="nv-input" type="search" enterkeyhint="search" placeholder="검색어 또는 URL 입력" autocomplete="off" aria-label="검색어">${B('nv-noop',NVI.glass,'type="submit" aria-label="검색" class="g"')}</form>
 ${r.length?`<div class="nv-rhead"><b>최근 검색어</b>${B('nv-rclear','전체삭제')}</div>${r.map(([q,t],i)=>`<div class="nv-recent">${B('nv-q',`<i>${NVI.clock}</i><span>${esc(q)}</span>`,`data-id="${esc(q)}"`)}<small>${nvMD(new Date(t))}</small>${B('nv-rdel',NVI.x,`data-id="${i}" aria-label="삭제"`)}</div>`).join('')}`:'<p class="nv-rnone">최근 검색어가 없습니다.</p>'}`,
 `<div class="nv-inbot">${B('nv-back','취소','class="nv-cancel"')}<div class="nv-tools">${[NVI.mic,NVI.cam,NVI.pin].map(i=>B('nv-noop',i)).join('')}</div></div>`);
 nvBindForm();setTimeout(()=>$('#nv-input')?.focus(),60);}
function nvBindForm(){$('#nv-form')?.addEventListener('submit',e=>{e.preventDefault();const v=$('#nv-input').value.trim();if(v)nvSearch(v);});}
function nvSearch(q){nvQ=q;nvTab='all';const r=nvRecent().filter(x=>x[0]!==q);r.unshift([q,Date.now()]);state.nvRecent=r.slice(0,12);save();
 const top=nvStack[nvStack.length-1];if(top&&top[0]==='input')nvStack.pop();nvGo(['search',q]);}

/* ── search results ── */
const NV_STABS=[['all','통합'],['ai','AI'],['news','뉴스'],['image','이미지'],['clip','클립'],['blog','블로그'],['cafe','카페'],['kin','지식iN'],['dict','어학사전']];
function nvResHead(q){return `<div class="nv-rtop"><form class="nv-sbar res" id="nv-form"><span class="nv-logo-n">${NV_N}</span><input id="nv-input" type="search" enterkeyhint="search" value="${esc(q)}" autocomplete="off" aria-label="검색어">${B('nv-clearq','<i class="nv-xc">'+NVI.x+'</i>','type="button" aria-label="지우기"')}${B('nv-noop',NVI.mic,'type="button" aria-label="음성 검색" class="g"')}</form>
 <nav class="nv-stabs">${NV_STABS.map(([k,l])=>B('nv-stab',k==='ai'?'AI<em>N</em>':l,`data-id="${k}" class="${nvTab===k?'on':''}"`)).join('')}</nav></div>`;}
const nvEmpty=q=>`<p class="nv-empty">'${esc(q)}'에 대한 검색결과가 없습니다.</p>`;
const nvStoryDoc=n=>{
 const age=n.day?'1일 전':'방금',story2=window.TUS_STORY===2;
 const outlet=story2?I18N.t(n.outlet):n.outlet;
 return B('nv-article',`<span class="nv-src"><i>${esc(outlet[0])}</i>${esc(outlet)}<small> · ${esc(story2?I18N.t(age):age)}</small></span><b class="nv-dt">${esc(n.title)}</b><span class="nv-dd">${esc(n.body[0])}</span>`,`data-id="${n.id}" class="nv-doc"`);
};
const nvRealDoc=(it,i)=>B('nv-open',`<span class="nv-src"><i>${esc((nvHost(it.originallink||it.link)[0]||'N').toUpperCase())}</i>${esc(nvHost(it.originallink||it.link))}<small> · ${esc(nvAgo(it.pubDate))}</small></span><b class="nv-dt">${esc(nvClean(it.title))}</b><span class="nv-dd">${esc(nvClean(it.description))}</span>`,`data-id="${i}" class="nv-doc"`);
async function nvResults(q){nvQ=q;const show=body=>{nvPage('nv-resp',nvResHead(q)+`<div class="nv-rbody">${body}</div>`,nvBrowserBar());nvBindForm();};
 const docsTab=['all','news'].includes(nvTab);
 if(nvStory(q)){ST().s.SAFARI_SEARCHED=true;save();const list=nvAlarmNews();
  if(nvTab==='image'){const imgs=list.filter(n=>NV_IMG[n.id]);return show(imgs.length?`<div class="nv-imgs">${imgs.map(n=>B('nv-article',`<img src="${nvImg(n.id)}" alt="">`,`data-id="${n.id}"`)).join('')}</div>`:nvEmpty(q));}
  return show(docsTab&&list.length?`${nvTab==='all'?'<h2 class="nv-sec">뉴스</h2>':''}${list.map(nvStoryDoc).join('')}`:nvEmpty(q));}
/* real (non-TWS) searches: at most 2 per person; from the 3rd on, an error page */
 const used=(()=>{try{return JSON.parse(localStorage.getItem('nv-real')||'[]');}catch{return [];}})();
 if(!used.includes(q)){if(used.length>=2)return show('<div class="nv-error"><b>일시적인 오류가 발생했습니다.</b><p>잠시 후 다시 시도해 주세요.</p></div>');used.push(q);try{localStorage.setItem('nv-real',JSON.stringify(used));}catch{}state.nvReal=used;save();}
 const types={all:['news','blog','kin','cafearticle','webkr','image'],news:['news'],blog:['blog'],cafe:['cafearticle'],kin:['kin'],image:['image'],dict:['encyc']}[nvTab];
 if(!types)return show(nvEmpty(q));
 show('<div class="nv-loading"><i></i></div>');
 try{const res=await Promise.all(types.map(t=>nvFetch(q,t)));if(current!=='naver'||nvQ!==q||!S.querySelector('.nv-resp'))return;
  window.__nvItems=[];const html=types.map((t,k)=>nvSection(t,res[k],nvTab==='all')).join('');S.querySelector('.nv-rbody').innerHTML=html||nvEmpty(q);}
 catch{if(current==='naver'&&nvQ===q&&S.querySelector('.nv-rbody'))S.querySelector('.nv-rbody').innerHTML='<p class="nv-empty">네트워크에 연결할 수 없습니다.</p>';}}
/* real search: one request per result type, cached for the session */
async function nvFetch(q,t){const k=t+'|'+q;if(nvCache[k])return nvCache[k];try{const d=await fetch('/api/naver-search?type='+t+'&q='+encodeURIComponent(q)).then(r=>r.json());return nvCache[k]=d.items||[];}catch{return [];}}
const NV_SEC={news:['뉴스','news',3],blog:['블로그','blog',3],kin:['지식iN','kin',3],cafearticle:['카페','cafe',3],webkr:['웹문서','',3],image:['이미지','image',6],encyc:['지식백과','',5]};
const nvDate=d=>/^\d{8}$/.test(d)?`${d.slice(0,4)}.${d.slice(4,6)}.${d.slice(6)}.`:'';
function nvSection(t,items,all){if(!items.length)return '';const [label,tab,n]=NV_SEC[t],list=all?items.slice(0,n):items;
 const idx=it=>{window.__nvItems.push(it);return window.__nvItems.length-1;};
 if(t==='image'){const body=`<div class="nv-imgs">${list.filter(it=>it.thumbnail).map(it=>B('nv-open',`<img src="${esc(it.thumbnail)}" alt="" referrerpolicy="no-referrer" loading="lazy">`,`data-id="${idx(it)}"`)).join('')}</div>`;return (all?`<h2 class="nv-sec">${label}</h2>`:'')+body+(all&&tab?B('nv-stab',`${label} 더보기 →`,`data-id="${tab}" class="nv-more"`):'');}
 const src=it=>t==='blog'?[it.bloggername||'블로그',nvDate(it.postdate)]:t==='cafearticle'?[it.cafename||'카페','']:t==='kin'?['지식iN','']:t==='encyc'?['지식백과','']:t==='news'?[nvHost(it.originallink||it.link),it.pubDate?nvAgo(it.pubDate):'']:[nvHost(it.link),''];
 const rows=list.map(it=>{const [who,when]=src(it);return B('nv-open',`<span class="nv-src"><i>${esc((who[0]||'N').toUpperCase())}</i>${esc(who)}${when?`<small> · ${esc(when)}</small>`:''}</span><b class="nv-dt">${t==='kin'?'Q. ':''}${esc(nvClean(it.title))}</b><span class="nv-dd">${esc(nvClean(it.description))}</span>${t==='encyc'&&it.thumbnail?`<img class="nv-encyc-img" src="${esc(it.thumbnail)}" alt="" referrerpolicy="no-referrer">`:''}`,`data-id="${idx(it)}" class="nv-doc"`);}).join('');
 return (all?`<h2 class="nv-sec">${label}</h2>`:'')+rows+(all&&tab?B('nv-stab',`${label} 더보기 →`,`data-id="${tab}" class="nv-more"`):'');}

/* ── article (news viewer) ── */
function nvArticle(id){const n=STORY_NEWS.find(x=>x.id===id);if(!n)return nvBack();ST().s['READ_'+id.replace(/-/g,'_')]=true;if(!nvSeen().includes(id))nvSeen().push(id);save();const d=stDayDate(n.day||0);
 const img=NV_IMG[id]?`<figure class="nv-fig"><img src="${nvImg(id)}" alt=""></figure>`:'';
 const reacts=[['좋아요',31],['훈훈해요',7],['슬퍼요',58],['화나요',212],['후속기사 원해요',96]];
 const stamp=`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}. ${n.time}`;
 const comments=n.comments?`<section class="nv-cmts"><h3>댓글 <b>${n.comments.length*137}</b></h3>${n.comments.map(([t,l])=>`<div class="nv-cmt"><b>${esc(floodHandle(t.length,31).slice(0,4))}****</b><p>${esc(t)}</p><small>공감 ${l}</small></div>`).join('')}</section>`:'';
 nvPage('nv-artp',`<header class="nv-ahead">${B('nv-back',NVI.left,'aria-label="뒤로"')}<b>${esc(n.outlet)}</b><span class="sp"></span>${B('nv-noop',NVI.share,'aria-label="공유"')}</header>
 <article class="nv-art"><h1>${esc(n.title)}</h1><p class="nv-by">${esc(n.reporter)}<span>${esc(stNewsPosted(stamp))}</span></p>${img}${n.body.map(p=>`<p>${esc(p)}</p>`).join('')}<p class="nv-copy">${esc(stNewsRights(n.outlet,true))}</p></article>
 <div class="nv-react">${reacts.map(([l,c])=>`<span><b>${(c*(n.id.charCodeAt(4)%7+3)).toLocaleString()}</b>${l}</span>`).join('')}</div>
 ${comments}
 <section class="nv-more"><h3>이 언론사의 다른 기사</h3>${stNewsLive().filter(x=>x.id!==id).map(x=>B('nv-article',esc(x.title),`data-id="${x.id}"`)).join('')||'<p class="nv-muted">다른 기사가 없습니다.</p>'}</section>`);}

/* ── today (뉴스 / 엔터 / 스포츠 / 경제) ── */
function nvPressBlock(name,ab,lines,time){return `<section class="nv-press"><div class="nv-ph"><i>${esc(ab)}</i><div><b>${esc(name)}</b><small>${time}</small></div>${B('nv-noop',NVI.more,'aria-label="더보기" class="nv-pm"')}</div>${lines.join('')}</section>`;}
function nvToday(cat=nvCat){nvCat=cat;const d=(window.s3Now?window.s3Now():new Date()),hm=`${String(d.getMonth()+1).padStart(2,'0')}월 ${String(d.getDate()).padStart(2,'0')}일 ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
 const story=cat==='enter'?nvAlarmNews():[];
 const plain=(t)=>`<p class="nv-pl">${esc(t)}</p>`;
 const blocks=[];
 if(story.length){const by={};story.forEach(n=>(by[n.outlet]=by[n.outlet]||[]).push(n));Object.entries(by).forEach(([o,ns])=>blocks.push(nvPressBlock(o,o.slice(0,2),ns.map(n=>B('nv-article',esc(n.title),`data-id="${n.id}" class="nv-pl"`)).concat(NV_IMG[ns[0].id]?[`<div class="nv-pimgs">${B('nv-article',`<img src="${nvImg(ns[0].id)}" alt=""><p>${esc(ns[0].title)}</p>`,`data-id="${ns[0].id}"`)}</div>`]:[]),hm)));}
 (NV_PRESS[cat]||[]).forEach(([o,ab,ls])=>blocks.push(nvPressBlock(o,ab,ls.map(plain),hm)));
 const flash=story[0]?B('nv-article',`<em>속보</em><b>${esc(story[0].title)}</b><small>${esc(story[0].outlet)}</small>`,`data-id="${story[0].id}" class="nv-flash"`):`<div class="nv-flash"><em>속보</em><b>${esc(NV_PRESS[cat][0][2][0])}</b><small>${esc(NV_PRESS[cat][0][0])}</small></div>`;
 nvPage('nv-todayp',`<header class="nv-thead"><span class="nv-logo-n">${NV_N}</span><nav>${[['news','뉴스'],['enter','엔터'],['sports','스포츠'],['econ','경제']].map(([k,l])=>B('nv-cat',l,`data-id="${k}" class="${cat===k?'on':''}"`)).join('')}</nav>${B('nv-open-input',NVI.glass,'aria-label="검색" class="g"')}</header>
 <div class="nv-ad slim"><i class="nv-ad-art b"></i><div><b>패딩 연말 마지막 할인</b><span>신상품 첫 구매 15% 쿠폰</span></div></div>
 <section class="nv-ed"><div class="nv-edh"><b>언론사편집</b><span>내구독 <em>${story.length?1:0}</em> ▾</span><span class="sp"></span><span class="nv-my">MY ›</span></div>${flash}</section>${blocks.join('')}`,nvTabbar('today'));}

/* ── notifications ── */
function nvAlarm(){const news=nvAlarmNews();
 const cards=[...news.map(n=>({k:'store',who:n.outlet,t:n.day?'어제':'방금',title:'구독한 언론사의 새 기사',body:n.title,id:n.id,dot:!nvSeen().includes(n.id)})),
  ...NV_ALARMS.map(([k,who,body,min])=>({k:k==='store'?'store':'sec',who,t:min<60?min+'분 전':min<1440?Math.floor(min/60)+'시간 전':'어제',body,id:'',dot:false}))];
 const shown=cards.filter(c=>nvChip==='all'||(nvChip==='sec'&&c.k==='sec')||(nvChip==='store'&&c.k==='store'));
 nvPage('nv-alarmp',`<div class="nv-aline"></div><header class="nv-ahd"><h1>알림센터</h1>${B('nv-noop',NVI.gear,'aria-label="설정"')}${B('nv-back',NVI.x,'aria-label="닫기"')}</header>
 <nav class="nv-atabs">${[['alarm','알림'],['talk','대화']].map(([k,l])=>B('nv-atab',l,`data-id="${k}" class="${nvAlarmTab===k?'on':''}"`)).join('')}</nav>
 ${nvAlarmTab==='talk'?'<p class="nv-empty">받은 대화가 없습니다.</p>':`<div class="nv-chips">${[['all','전체'],['sec','회원인증'],['store','소식']].map(([k,l])=>B('nv-chip',l,`data-id="${k}" class="${nvChip===k?'on':''}"`)).join('')}</div>
 ${shown.map(c=>`<div class="nv-acard">${B(c.id?'nv-article':'nv-noop',`<span class="nv-ah"><i class="nv-ai2 ${c.k}">${c.k==='sec'?NV_N:esc(c.who[0])}${c.dot?'<em></em>':''}</i><b>${esc(c.who)}</b><small>${c.t}</small></span>${c.title?`<strong>${esc(c.title)}</strong>`:''}<span class="nv-ab">${esc(c.body)}</span>`,`data-id="${c.id}"`)}<span class="nv-am">${NVI.more}</span></div>`).join('')}`}`);}

/* ── my ── */
function nvMy(){const name=String(state.name||'').trim()||'사용자',id=typeof playerId==='function'?playerId():'';
 nvPage('nv-myp',`<header class="nv-myh"><span class="nv-av">${NVI.tMy}</span><b>${esc(name)}</b><small>${esc(id)}</small><span class="sp"></span>${B('nv-noop',NVI.cart,'aria-label="장바구니"')}${B('nv-noop',NVI.gear,'aria-label="설정"')}</header>
 <div class="nv-mem"><span class="nv-memb">N+ 멤버십</span><span>멤버십 시작하고 <em>최대 5% 적립</em> 받기 ›</span></div>
 <div class="nv-quick">${[['신분증·인증','#3d6af2'],['전자문서','#3aa0d8'],['현장결제','#2fbf71'],['QR결제','#6a4cf0'],['내 쿠폰','#f08a24']].map(([l,c])=>`<span><i style="background:${c}"></i>${l}</span>`).join('')}</div>
 <div class="nv-mytabs">${['clock','heart','mark'].map(k=>`<span class="ic">${NVI[k]}</span>`).join('')}<span class="bar"></span>${[['pay','결제·상품'],['place','예약·장소']].map(([k,l])=>B('nv-mytab',l,`data-id="${k}" class="${nvMyTab===k?'on':''}"`)).join('')}</div>
 ${nvMyTab==='pay'?`<div class="nv-mychips"><span class="on">결제</span><span>찜한상품</span><span class="sp"></span><span class="nv-rv">리뷰쓰기</span></div><div class="nv-ship"><span>배송중 <em>0</em></span><span>자주구매 <em>0</em></span><span>정기결제 ›</span></div><p class="nv-empty">최근 결제 내역이 없습니다.</p>`:'<p class="nv-empty">예약 내역이 없습니다.</p>'}`,nvTabbar('my'));}

/* ── shopping / clip ── */
function nvShop(){nvPage('nv-shopp',`<header class="nv-shh"><b>쇼핑</b><span class="sp"></span>${B('nv-noop',NVI.cart,'aria-label="장바구니"')}</header><div class="nv-shcats">${['패션','뷰티','식품','생활','디지털','도서'].map((c,i)=>`<span><i style="background:${NV_GRAD[i]}"></i>${c}</span>`).join('')}</div><h2 class="nv-sec">오늘의 특가</h2><div class="nv-goods">${[['포근한 니트 가디건','29,900'],['데일리 머그컵 2P','12,800'],['극세사 담요','19,900'],['무선 충전 패드','15,900']].map(([t,p],i)=>`<div><i style="background:${NV_GRAD[(i+2)%6]}"></i><p>${t}</p><b>${p}원</b></div>`).join('')}</div>`,nvTabbar('shop'));}
function nvClip(){nvPage('nv-clipp',`<header class="nv-shh"><b>클립</b></header><div class="nv-clips">${NV_FEED.map(([w,t],i)=>`<div><i style="background:url(${NV_PIC[i%6]}) center/cover"></i><p>${esc(t)}</p><small>${esc(w)}</small></div>`).join('')}</div>`,nvTabbar('clip'));}

/* ── entry & actions ── */
function naver(){nvStack=[];nvGo(['home']);}
Object.assign(extraActions,{naver,'nv-noop':()=>{},
 'nv-tab-home':()=>{nvStack=[];nvGo(['home']);},'nv-tab-today':()=>{nvStack=[];nvGo(['today'])},'nv-tab-my':()=>{nvStack=[];nvGo(['my']);},'nv-tab-shop':()=>{nvStack=[];nvGo(['shop']);},'nv-tab-clip':()=>{nvStack=[];nvGo(['clip']);},
 'nv-go-home':()=>{nvStack=[];nvGo(['home']);},'nv-back':nvBack,'nv-open-input':()=>nvGo(['input']),'nv-reload':()=>nvGo(nvStack[nvStack.length-1]||['home'],false),
 'nv-q':q=>nvSearch(q),'nv-rdel':i=>{nvRecent().splice(Number(i),1);save();nvGo(['input'],false);},'nv-rclear':()=>{state.nvRecent=[];save();nvGo(['input'],false);},
 'nv-clearq':()=>{const i=$('#nv-input');if(i){i.value='';i.focus();}},'nv-stab':k=>{nvTab=k;nvGo(['search',nvQ],false);},
 'nv-article':id=>{if(id)nvGo(['article',id]);},'nv-open':i=>{const it=window.__nvItems?.[Number(i)];if(it)window.open(it.link||it.originallink,'_blank','noopener');},
 'nv-cat':k=>{nvCat=k;nvGo(['today',k],false);},'nv-alarm':()=>nvGo(['alarm']),'nv-atab':k=>{nvAlarmTab=k;nvGo(['alarm'],false);},'nv-chip':k=>{nvChip=k;nvGo(['alarm'],false);},
 'nv-mytab':k=>{nvMyTab=k;nvGo(['my'],false);}});
extraRoutes.naver=naver;
/* Safari: non-story searches go to the in-phone NAVER results instead of leaving for google.com */
{const base=stSafariSearch;stSafariSearch=function(q){if(q&&!/^https?:\/\//i.test(q)&&!nvStory(q)){nvStack=[['home']];return nvSearch(q);}return base(q);};}
