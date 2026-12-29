/* YouTube, laid out like the iPhone app: Home (chips, video cards, a Shorts shelf), Shorts, Subscriptions, You,
   and a watch page (player, channel row, action chips, comments, up next). Video files and thumbnails go in
   YT_VIDEOS / YT_SHORTS as src / thumb (assets/youtube/...); without them the player and thumbnails stay blank. */
const YT_CHANNELS={
 tws:{name:'TWS',handle:'@tws_pledis',subs:'구독자 238만명',tone:'#5c8fd8',img:'assets/youtube/tws-avatar.svg',verified:true},
 ruki:{name:'루키',handle:'@ruuukii',subs:'구독자 4명',tone:'#c9a27e',img:'assets/youtube/ruki-avatar.webp'},
 daily:{name:'하루기록',subs:'38.2만',tone:'#e4a96b'},
 cook:{name:'자취밥상',subs:'121만',tone:'#c46b4f'},
 music:{name:'새벽플리',subs:'64.7만',tone:'#4f6bc4'},
 game:{name:'퇴근후게임',subs:'22.1만',tone:'#5aa36e'},
 study:{name:'같이공부해요',subs:'9.8만',tone:'#8a7bd1'},
 travel:{name:'주말여행자',subs:'47.5만',tone:'#3ca0b5'}};
const YT_VIDEOS=[
 {id:'8ecqIwDpkig',ch:'tws',title:'[TWS:CLUB] 너의 모든 아바타가 되어 줄게👥 | 뜨거운 투어스 | EP.54',views:'63만',ago:'5개월 전',dur:'24:45',likes:'3.5만',cat:'브이로그',src:'assets/youtube/8ecqIwDpkig.mp4',thumb:'assets/youtube/8ecqIwDpkig.jpg'},
 {id:'XeFEJESzRz0',ch:'ruki',title:'인사까진 연습했는데',views:'24',ago:'3개월 전',dur:'17:10',likes:'2',cat:'게임',src:'assets/youtube/XeFEJESzRz0.mp4',thumb:'assets/youtube/XeFEJESzRz0.jpg'},
 {id:'vwyVBeDP6ro',ch:'tws',title:"TWS (투어스) '너의 모든 가능성이 되어 줄게' Stage Cam @ Comeback Showcase 'NO TRAGEDY'",wtitle:"TWS (투어스) '너의 모든 가능성이 되어 줄게'",views:'18만',ago:'6개월 전',dur:'2:55',likes:'8.8천',cat:'음악',src:'assets/youtube/vwyVBeDP6ro.mp4',thumb:'assets/youtube/vwyVBeDP6ro.jpg'},
 {id:'iAz1SKDglCE',ch:'ruki',title:'[𝐏𝐥𝐚𝐲𝐥𝐢𝐬𝐭] 많이 생각날 거야',views:'30',ago:'7개월 전',dur:'29:44',likes:'3',cat:'음악',src:'assets/youtube/iAz1SKDglCE.mp4',thumb:'assets/youtube/iAz1SKDglCE.jpg'},
 {id:'TgszQBxIwK4',ch:'tws',title:'복숭아예유',views:'8.6만',ago:'6개월 전',dur:'4:24',likes:'9.1천',cat:'브이로그',src:'assets/youtube/TgszQBxIwK4.mp4',thumb:'assets/youtube/TgszQBxIwK4.jpg'},
 {id:'J0ezabN_R0s',ch:'ruki',title:'[𝐏𝐥𝐚𝐲𝐥𝐢𝐬𝐭] 전 부칠 때 듣는 남돌 K-pop',views:'40',ago:'8개월 전',dur:'30:45',likes:'4',cat:'음악',src:'assets/youtube/J0ezabN_R0s.mp4',thumb:'assets/youtube/J0ezabN_R0s.jpg'},
 {id:'wiwdgk7wAhk',ch:'tws',title:'[24/7📹LOG] TWS의 같은 하루, 다른 하루 ☀️ | TWS (투어스)',views:'23만',ago:'7개월 전',dur:'20:16',likes:'1.3만',cat:'브이로그',src:'assets/youtube/wiwdgk7wAhk.mp4',thumb:'assets/youtube/wiwdgk7wAhk.jpg'},
 {id:'1CljLN_e0v4',ch:'ruki',title:'[𝐏𝐥𝐚𝐲𝐥𝐢𝐬𝐭] 월요일, 그냥 일해야 할 때',views:'399',ago:'9개월 전',dur:'39:28',likes:'21',cat:'음악',src:'assets/youtube/1CljLN_e0v4.mp4',thumb:'assets/youtube/1CljLN_e0v4.jpg'}];
const YT_SHORTS=[
 {id:'FDCg3niPbrk',ch:'tws',title:'🫳🙄 #TWS_OVERDRIVE #TWS #도훈 #한진 #지훈',likes:'6.7만',comments:'538',remix:'15만',sound:'인기 급상승 · OVERDRIVE · 투어스',views:'',src:'assets/youtube/FDCg3niPbrk.mp4',thumb:'assets/youtube/FDCg3niPbrk.jpg'},
 {id:'V2TWSPJ3S0k',ch:'tws',title:'#SODASODA 🫧 with #SHINYU #TWS',likes:'1.6만',comments:'300',sound:'인기 급상승 · SODA SODA · TWS',views:'',src:'assets/youtube/V2TWSPJ3S0k.mp4',thumb:'assets/youtube/V2TWSPJ3S0k.jpg'},
 {id:'C2a_pDED1Ms',ch:'tws',title:'#광고 미에로화이바 이에로사이다 미에로사이다 이에로화이바 #TWS #투어스 #미에로화이바',likes:'3.2만',comments:'696',views:'',src:'assets/youtube/C2a_pDED1Ms.mp4',thumb:'assets/youtube/C2a_pDED1Ms.jpg'},
 {id:'STDNH9y2Zmw',ch:'tws',title:'거울 속에 비친 내 모습은🪞 #TWS #SHINYU',likes:'2.2만',comments:'415',sound:'어제보다 슬픈 오늘 · 우디 (Woody)',views:'',src:'assets/youtube/STDNH9y2Zmw.mp4',thumb:'assets/youtube/STDNH9y2Zmw.jpg'},
 {id:'V8CTa4pSCxU',ch:'tws',title:'검은 그림자 내 안에 깨어나🐺 #TWS',likes:'2.3만',comments:'341',sound:'으르렁 Growl · EXO',views:'',src:'assets/youtube/V8CTa4pSCxU.mp4',thumb:'assets/youtube/V8CTa4pSCxU.jpg'}];
/* search history: [query, new videos since last search] */
const YT_SEARCH_HISTORY=[['자취 요리',false],['강릉 당일치기',false],['공부 브이로그',false],['투어스',true],['잔잔한 플레이리스트',false],['라면 레시피',false],['퇴근 후 게임',false]];
const YT_COMMENTS=['이거 틀어놓고 자면 진짜 잠 잘 와요','썸네일 보고 들어왔는데 끝까지 봤네','오늘도 잘 보고 갑니다','이 영상 알고리즘에 떠서 다행','2:14 여기 진짜 좋다'];
(()=>{
const SV_=()=>state.yt||(state.yt={sub:['ruki','music'],liked:[],saved:[],history:[]});
const ytTab={v:'home'};let ytChip='전체';
const I={
 cast:'<path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="M3 12a8 8 0 0 1 8 8M3 16a4 4 0 0 1 4 4"/><circle cx="3.5" cy="19.5" r=".6" fill="currentColor"/>',
 bell:'<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 15 6 10Z"/><path d="M10 19.5a2 2 0 0 0 4 0"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.6-4.6"/>',
 home:'<path d="M4 10.5 12 4l8 6.5V20h-5.5v-6h-5v6H4Z"/>',
 shorts:'<path d="M15.6 3.6 8 7.8a3.4 3.4 0 0 0 .3 6l.7.3-.9.5a3.4 3.4 0 1 0 3.3 6l7.6-4.2a3.4 3.4 0 0 0-.3-6l-.7-.3.9-.5a3.4 3.4 0 1 0-3.3-6Z"/><path d="m10.5 9.5 4 2.5-4 2.5Z" fill="currentColor"/>',
 plus:'<circle cx="12" cy="12" r="10"/><path d="M12 7.5v9M7.5 12h9"/>',
 subs:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M6 4h12M8 1.5h8"/><path d="m10.5 10.5 4 3-4 3Z" fill="currentColor"/>',
 like:'<path d="M7 11v9H4v-9Zm0 0 4-7a2 2 0 0 1 3 2l-1 4h5.5a2 2 0 0 1 2 2.4l-1.3 6A2 2 0 0 1 17.2 20H7"/>',
 dislike:'<path d="M17 13V4h3v9Zm0 0-4 7a2 2 0 0 1-3-2l1-4H5.5a2 2 0 0 1-2-2.4l1.3-6A2 2 0 0 1 6.8 4H17"/>',
 share:'<path d="M14 5l6 6-6 6v-3.5c-5 0-8 1.5-10 5 .5-6 3.5-10 10-11Z"/>',
 save:'<path d="M5 4h14v17l-7-4.5L5 21Z"/>',
 down:'<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
 comment:'<path d="M4 5h16v11H9l-5 4Z"/>',
 back:'<path d="m15 5-7 7 7 7"/>',
 more:'<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>',
 history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
 list:'<path d="M4 6h12M4 12h12M4 18h8"/><path d="m17 15 4 2.5-4 2.5Z" fill="currentColor"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
 fill:'<path d="M17 17 7 7m0 7V7h7"/>',
 remix:'<path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3"/><path d="M18 3v4h-4M6 21v-4h4M12 9v6M9 12h6"/>',
 film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4l2 5M14 4l2 5"/>'};
const g=(n,cls='')=>`<svg class="yt-ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const ch=id=>YT_CHANNELS[id]||{name:id,subs:'',tone:'#999'};
const av=(id,sz='')=>`<span class="yt-av ${sz}" data-ch="${id}" style="--t:${ch(id).tone}">${ch(id).img?`<img src="${esc(ch(id).img)}" alt="">`:esc((typeof I18N!=='undefined'?I18N.t(ch(id).name):ch(id).name).slice(0,1))}</span>`;
const thumb=(v,cls='')=>`<span class="yt-thumb ${cls}" style="--t:${ch(v.ch).tone}">${v.thumb?`<img src="${esc(v.thumb)}" alt="">`:''}${v.dur?`<i>${esc(v.dur)}</i>`:''}</span>`;
const logo='<span class="yt-logo"><b></b>YouTube</span>';
const tabbar=on=>`<nav class="yt-tabbar">${[['home','홈','yt-home'],['shorts','Shorts','yt-shorts'],['plus','만들기','yt-create'],['subs','구독','yt-subs'],['me','나','yt-me']].map(([k,l,a])=>B(a,k==='me'?`<span class="yt-av sm me">${esc(playerId().slice(0,1).toUpperCase())}</span><small>${l}</small>`:k==='plus'?g('plus','big'):`${g(k)}<small>${l}</small>`,`class="${on===k?'on':''}" aria-label="${l}"`)).join('')}</nav>`;
const card=v=>B('yt-watch',`${thumb(v)}<span class="yt-row">${av(v.ch)}<span class="yt-txt"><b>${esc(v.title)}</b><small>${esc(ch(v.ch).name)} · 조회수 ${esc(v.views)}회 · ${esc(v.ago)}</small></span>${g('more','yt-more')}</span>`,`class="yt-card" data-id="${v.id}"`);
const shelf=()=>`<section class="yt-shelf"><h3>${g('shorts','red')}Shorts<span>${g('more')}</span></h3><div class="yt-shorts-grid">${YT_SHORTS.slice(0,4).map((s,i)=>B('yt-short',`${thumb(s,'tall')}${i<2?'<em class="yt-new">새 동영상</em>':''}<span class="yt-sg-more">${g('more')}</span><b><span class="yt-sg-t">${esc(s.title.length>24?s.title.slice(0,24).trimEnd()+'…':s.title)}</span></b>`,`data-id="${s.id}"`)).join('')}</div></section>`;
const top=()=>`<header class="yt-top">${logo}<span class="yt-top-ic">${B('yt-noop',g('cast'),'aria-label="전송"')}${B('yt-noop',g('bell')+'<em>3</em>','aria-label="알림"')}${B('yt-search',g('search'),'aria-label="검색"')}</span></header>`;
const page=(body,on,head=top())=>{render(`<div class="app-page yt-app">${head}<div class="content yt-scroll">${body}</div>${tabbar(on)}</div>`,'');};
function home(){current='youtube';ytTab.v='home';const chips=['전체','음악','요리','브이로그','게임','최근에 업로드된 동영상','새로운 맞춤 동영상'];
 const list=ytChip==='전체'||ytChip.length>5?YT_VIDEOS:YT_VIDEOS.filter(v=>v.cat===ytChip);
 page(`<div class="yt-chips">${B('yt-noop',g('film'),'class="yt-chip ic" aria-label="탐색"')}${chips.map(c=>B('yt-chip',esc(c),`data-id="${esc(c)}" class="yt-chip ${c===ytChip?'on':''}"`)).join('')}</div>${list.slice(0,2).map(card).join('')}${ytChip==='전체'?shelf():''}${list.slice(2).map(card).join('')}`,'home');}
function watch(id){const v=YT_VIDEOS.find(x=>x.id===id);if(!v)return;const s=SV_();s.history=[id,...s.history.filter(x=>x!==id)].slice(0,20);save();current='youtube-player';
 const sub=s.sub.includes(v.ch),liked=s.liked.includes(id),saved=s.saved.includes(id),next=YT_VIDEOS.filter(x=>x.id!==id);
 render(`<div class="app-page yt-app yt-watch-page"><div class="content yt-scroll"><div class="yt-wbar">${B('yt-home',g('back'),'aria-label="뒤로"')}</div><div class="yt-player">${v.src?`<video src="${esc(v.src)}" ${v.thumb?`poster="${esc(v.thumb)}"`:''} controls playsinline autoplay></video>`:`<span class="yt-player-blank" style="--t:${ch(v.ch).tone}"></span>`}</div>
  <div class="yt-w-title"><h2>${esc(v.wtitle||v.title)}</h2><small>조회수 ${esc(v.views)}회 · ${esc(v.ago)} <b>...더보기</b></small></div>
  <div class="yt-w-ch">${av(v.ch)}<b class="yt-chlink" data-ch="${v.ch}">${esc(ch(v.ch).name)}</b><small>${esc(ch(v.ch).subs)}</small>${B('yt-sub',sub?g('bell')+'구독중':'구독',`data-id="${v.ch}" class="yt-subbtn ${sub?'on':''}"`)}</div>
  <div class="yt-w-acts"><span class="yt-pill yt-likes">${B('yt-like',g('like')+`<span>${esc(v.likes||'0')}</span>`,`data-id="${id}" class="${liked?'on':''}" aria-label="좋아요"`)}<i></i>${B('yt-noop',g('dislike'),'aria-label="싫어요"')}</span>${B('yt-noop',g('share')+'공유','class="yt-pill"')}${B('yt-save',g('save')+(saved?'저장됨':'저장'),`data-id="${id}" class="yt-pill ${saved?'on':''}"`)}${B('yt-noop',g('down')+'오프라인 저장','class="yt-pill"')}</div>
  <div class="yt-w-cmt"><b>댓글 <small>${(v.views.length*137)%900+120}</small></b><span>${av(Object.keys(YT_CHANNELS)[(id.length+v.title.length)%6],'xs')}${esc(YT_COMMENTS[v.title.length%YT_COMMENTS.length])}</span></div>
  ${next.map(card).join('')}</div></div>`,'');}
function shorts(i=0){current='yt-shorts';ytTab.v='shorts';const s=YT_SHORTS[(i+YT_SHORTS.length)%YT_SHORTS.length],idx=YT_SHORTS.indexOf(s);
 render(`<div class="app-page yt-app yt-shorts-page"><div class="yt-short-view" data-i="${idx}">${s.src?`<video src="${esc(s.src)}" playsinline autoplay loop></video>`:`<span class="yt-short-blank" style="--t:${ch(s.ch).tone}"></span>`}
  <div class="yt-short-top">${B('yt-search',g('search'),'aria-label="검색"')}${B('yt-noop',g('more'),'aria-label="더보기"')}</div>
  <div class="yt-short-side">${[['heart',s.likes||''],['comment',s.comments||''],['save','저장'],['share','공유'],['remix',s.remix||'리믹스']].map(([k,l])=>B('yt-noop',(k==='heart'?'<svg class="yt-ic" viewBox="0 0 24 24"><path d="M12 20.3s-8-4.7-8-10.5A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 8 2.4c0 5.8-8 10.5-8 10.5Z"/></svg>':g(k))+`<small>${esc(l)}</small>`,`aria-label="${k}"`)).join('')}<span class="yt-short-chip">${av(s.ch,'sq')}</span></div>
  <div class="yt-short-info"><span>${av(s.ch,'sm')}<b>@${esc((ch(s.ch).handle||ch(s.ch).name).replace('@','').toUpperCase())}</b>${ch(s.ch).verified?'<i class="yt-verified"></i>':''}${B('yt-sub',SV_().sub.includes(s.ch)?'구독중':'구독',`data-id="${s.ch}" class="yt-subbtn sm white ${SV_().sub.includes(s.ch)?'on':''}"`)}</span><p>${esc(s.title)}</p>${s.sound?`<span class="yt-short-sound">♪ ${esc(s.sound)}</span>`:''}
   <label class="yt-short-cmt"><span class="yt-av xs me">${esc(playerId().slice(0,1).toUpperCase())}</span><span class="yt-cmt-ph">댓글 올리기...</span><i>❤️</i><i>😂</i><i>😢</i></label></div><i class="yt-short-progress"></i>
  ${B('yt-short-next','',`class="yt-short-next" data-id="${idx+1}" aria-label="다음 Shorts"`)}</div>${tabbar('shorts')}</div>`,'white');}
function subs(){current='youtube';ytTab.v='subs';const s=SV_(),list=YT_VIDEOS.filter(v=>s.sub.includes(v.ch));
 page(`<div class="yt-subs-row">${s.sub.map(c=>`<span>${av(c,'lg')}<small>${esc(ch(c).name)}</small></span>`).join('')}<b>전체</b></div><div class="yt-chips">${['전체','오늘','동영상','Shorts','라이브','게시물'].map((c,i)=>`<span class="yt-chip ${i?'':'on'}">${c}</span>`).join('')}</div>${list.map(card).join('')||'<p class="yt-empty">구독한 채널의 새 동영상이 여기에 표시됩니다.</p>'}`,'subs');}
function me(){current='youtube';ytTab.v='me';const s=SV_(),hist=s.history.map(id=>YT_VIDEOS.find(v=>v.id===id)).filter(Boolean),name=playerId();
 page(`<div class="yt-me-head"><span class="yt-av xl me">${esc(name.slice(0,1).toUpperCase())}</span><span><b>${esc(name)}</b><small>@${esc(name)} · 채널 보기 ›</small></span></div>
  <div class="yt-sec"><h3>기록 <small>모두 보기</small></h3><div class="yt-hrow">${(hist.length?hist:YT_VIDEOS.slice(0,3)).map(v=>B('yt-watch',`${thumb(v)}<b>${esc(v.title)}</b><small>${esc(ch(v.ch).name)}</small>`,`data-id="${v.id}" class="yt-hcard"`)).join('')}</div></div>
  <div class="yt-sec"><h3>재생목록 <small>모두 보기</small></h3><div class="yt-hrow">${[['좋아요 표시한 동영상',s.liked.length,s.liked],['나중에 볼 동영상',s.saved.length,s.saved],['잠 안 올 때',6,[]]].map(([t,n,ids],i)=>{const lv=[...ids].reverse().map(id=>YT_VIDEOS.find(v=>v.id===id)).find(v=>v&&v.thumb);return `<span class="yt-hcard"><span class="yt-thumb pl${lv?' has':''}" style="--t:${['#c44','#48a','#8a7bd1'][i]}">${lv?`<img src="${esc(lv.thumb)}" alt="">`:''}<i>${n}</i></span><b>${t}</b><small>${i<2?'비공개':'재생목록'}</small></span>`;}).join('')}</div></div>
  <div class="yt-menu">${[['film','내 동영상'],['down','오프라인 저장 동영상'],['history','시청 시간'],['list','내 영화']].map(([k,t])=>`<span>${g(k)}${t}</span>`).join('')}</div>`,'me',`<header class="yt-top">${logo}<span class="yt-top-ic">${B('yt-noop',g('cast'),'aria-label="전송"')}${B('yt-search',g('search'),'aria-label="검색"')}</span></header>`);}
function search(q=''){current='yt-search';const qs=q.trim(),hits=qs?YT_VIDEOS.filter(v=>(v.title+' '+ch(v.ch).name+' '+v.cat).includes(qs)):[];
 render(`<div class="app-page yt-app yt-search-page"><header class="yt-sbar">${B('yt-search-back',g('back'),'aria-label="뒤로"')}<form id="yt-sform"><input id="yt-q" placeholder="YouTube 검색" value="${esc(qs)}" autocomplete="off" enterkeyhint="search"></form>${B('yt-noop',g('mic'),'class="yt-mic" aria-label="음성 검색"')}</header><div class="content yt-scroll">${qs?(hits.map(card).join('')||`<p class="yt-empty">'${esc(qs)}'에 대한 검색결과가 없습니다.</p>`):YT_SEARCH_HISTORY.map(([t,n],i)=>{const v=YT_VIDEOS.find(x=>(x.title+x.cat).includes(t.split(' ')[0]))||YT_VIDEOS[i%YT_VIDEOS.length];return `<div class="yt-hist">${B('yt-search-go',`${g('history')}<span><b>${esc(t)}</b>${n?'<small><i></i>새 동영상</small>':''}</span>`,`data-id="${esc(t)}" class="yt-hist-main"`)}${B('yt-search-fill',g('fill'),`data-id="${esc(t)}" aria-label="검색어 입력"`)}</div>`;}).join('')}</div></div>`,'');
 const inp=$('#yt-q');$('#yt-sform')?.addEventListener('submit',e=>{e.preventDefault();search(inp.value);});if(!qs)setTimeout(()=>inp?.focus(),60);}
let ytBack='home';
/* channel page (mobile layout): picture, name, handle · subscribers · videos, subscribe, tabs, the channel's videos */
let ytChTab='동영상';
function channel(cid){const c=ch(cid),list=YT_VIDEOS.filter(v=>v.ch===cid),sub=SV_().sub.includes(cid);current='yt-channel';
 render(`<div class="app-page yt-app yt-ch-page"><header class="yt-top yt-ch-top">${B('yt-home',g('back'),'aria-label="뒤로"')}<span class="yt-top-ic">${B('yt-noop',g('cast'),'aria-label="전송"')}${B('yt-search',g('search'),'aria-label="검색"')}${B('yt-noop',g('more'),'aria-label="더보기"')}</span></header>
  <div class="content yt-scroll"><div class="yt-ch-head">${av(cid,'ch')}<div><h2>${esc(c.name)}</h2><small>${esc(c.handle||'@'+c.name)} · ${esc(c.subs)} · 동영상 ${list.length}개</small><p>채널 자세히 알아보기 <b>...더보기</b></p></div></div>
  ${B('yt-sub',sub?g('bell')+'구독중':'구독',`data-id="${cid}" class="yt-subbtn yt-ch-sub ${sub?'on':''}"`)}
  <nav class="yt-ch-tabs">${['홈','동영상','Shorts','재생목록'].map(t=>`<span class="${t===ytChTab?'on':''}">${t}</span>`).join('')}</nav>
  <div class="yt-chips"><span class="yt-chip on">최신순</span><span class="yt-chip">인기순</span><span class="yt-chip">날짜순</span></div>
  ${list.map(v=>B('yt-watch',`<span class="yt-ch-thumb">${thumb(v)}</span><span class="yt-txt"><b>${esc(v.title)}</b><small>조회수 ${esc(v.views)}회 · ${esc(v.ago)}</small></span>${g('more','yt-more')}`,`class="yt-ch-row" data-id="${v.id}"`)).join('')}</div>${tabbar('subs')}</div>`,'');}
/* the channel picture or name opens the channel (they sit inside a video card, so the tap is caught first) */
S.addEventListener('click',e=>{const t=e.target.closest('.yt-app [data-ch]');if(!t||t.closest('.yt-ch-head'))return;e.stopPropagation();e.preventDefault();channel(t.dataset.ch);},true);
const resume=()=>({home,subs,me,shorts:()=>shorts()}[ytTab.v]||home)();
youtube=resume;extraRoutes.youtube=resume;
Object.assign(extraActions,{'yt-search':()=>{if(current!=='yt-search')ytBack=current==='yt-shorts'?'shorts':ytTab.v;search();},'yt-search-go':q=>search(q),'yt-search-fill':q=>{const i=$('#yt-q');if(i){i.value=q+' ';i.focus();}},'yt-search-back':()=>({home,subs,me,shorts:()=>shorts()}[ytBack]||home)(),youtube:home,'yt-home':home,'yt-library':me,'yt-me':me,'yt-subs':subs,'yt-shorts':()=>shorts(),'yt-short':id=>shorts(YT_SHORTS.findIndex(s=>s.id===id)),'yt-short-next':i=>shorts(Number(i)),
 'yt-watch':id=>watch(id),'yt-video':id=>watch(YT_VIDEOS[Number(id)]?.id||id),'yt-chip':c=>{ytChip=c;home();},'yt-noop':()=>{},'yt-create':()=>{},
 'yt-sub':c=>{const s=SV_();s.sub=s.sub.includes(c)?s.sub.filter(x=>x!==c):[...s.sub,c];save();if(current==='yt-channel')return channel(c);if(current==='yt-shorts')shorts(Number(S.querySelector('.yt-short-view')?.dataset.i||0));else{const id=S.querySelector('.yt-like')?.dataset.id;if(id)watch(id);}},
 'yt-like':id=>{const s=SV_();s.liked=s.liked.includes(id)?s.liked.filter(x=>x!==id):[...s.liked,id];save();watch(id);},
 'yt-save':id=>{const s=SV_();s.saved=s.saved.includes(id)?s.saved.filter(x=>x!==id):[...s.saved,id];save();watch(id);}});

/* Shorts: drag up (or wheel / tap) and the current short slides up while the next one rises from below; drag down goes back */
function shortSlide(to){const view=S.querySelector('.yt-short-view');if(!view)return shorts(to);if(view.dataset.moving)return;const n=YT_SHORTS.length,ni=(to+n)%n,dir=to>Number(view.dataset.i)?1:-1,nx=YT_SHORTS[ni];
 view.dataset.moving='1';const inc=document.createElement('div');inc.className='yt-short-incoming';inc.style.transform='translateY('+(dir*100)+'%)';inc.innerHTML=thumb(nx,'tall');view.parentNode.insertBefore(inc,view.nextSibling);
 view.querySelector('video')?.pause();requestAnimationFrame(()=>{view.style.transition=inc.style.transition='transform .32s cubic-bezier(.2,.8,.2,1)';view.style.transform='translateY('+(-dir*100)+'%)';inc.style.transform='translateY(0)';});
 setTimeout(()=>{shorts(ni);coverUntilPlaying(nx);},330);}
/* the new short's video is black until its first frame is decoded: keep the thumbnail over it until it plays, then fade it out */
function coverUntilPlaying(nx){const view=S.querySelector('.yt-short-view'),v=view?.querySelector('video');if(!view||!v)return;
 const cov=document.createElement('div');cov.className='yt-short-cover';cov.innerHTML=thumb(nx,'tall');view.insertBefore(cov,view.firstChild.nextSibling);
 let done=false;const off=()=>{if(done)return;done=true;cov.classList.add('off');setTimeout(()=>cov.remove(),220);};
 if(v.readyState>=3&&!v.paused)off();else{v.addEventListener('playing',off,{once:true});v.addEventListener('error',off,{once:true});setTimeout(off,2500);}}
function bindShort(){const view=S.querySelector('.yt-short-view');if(!view)return;let y0=null,dy=0,t0=0;
 view.addEventListener('pointerdown',e=>{if(e.target.closest('button:not(.yt-short-next),label,input'))return;y0=e.clientY;dy=0;t0=Date.now();});
 view.addEventListener('pointermove',e=>{if(y0===null)return;dy=e.clientY-y0;if(Math.abs(dy)>6){view.style.transition='none';view.style.transform='translateY('+dy+'px)';}});
 const end=()=>{if(y0===null)return;y0=null;view.dataset.drag=Math.abs(dy);const i=Number(view.dataset.i);if(dy<-70)return shortSlide(i+1);if(dy>70)return shortSlide(i-1);view.style.transition='transform .2s';view.style.transform='';};
 view.addEventListener('pointerup',end);view.addEventListener('pointercancel',end);
 let wl=0;view.addEventListener('wheel',e=>{e.preventDefault();if(Date.now()-wl<600||Math.abs(e.deltaY)<20)return;wl=Date.now();shortSlide(Number(view.dataset.i)+(e.deltaY>0?1:-1));},{passive:false});}
{const base=shorts;shorts=function(){const r=base.apply(this,arguments);bindShort();return r;};}
extraActions['yt-short-next']=i=>{const v=S.querySelector('.yt-short-view');if(v&&Number(v.dataset.drag||0)>6)return;shortSlide(Number(i));};

/* channel page tabs and sort chips work: 홈 (latest videos and a Shorts shelf), 동영상, Shorts (3-column grid that opens the player), 재생목록;
   최신순 = newest first, 인기순 = most views (Shorts: most likes), 날짜순 = oldest first */
let ytChSort='최신순',ytChCid='';
const num=t=>{t=String(t||'').replace(/,/g,'');const m=t.match(/([\d.]+)\s*(만|천)?/);if(!m)return 0;return parseFloat(m[1])*(m[2]==='만'?1e4:m[2]==='천'?1e3:1);};
const age=t=>{const m=String(t||'').match(/(\d+)\s*(분|시간|일|주|개월|년)/);if(!m)return 0;return +m[1]*{분:1,시간:60,일:1440,주:10080,개월:43200,년:525600}[m[2]];};
function chSorted(list,isShort){const a=[...list];if(ytChSort==='인기순')a.sort((x,y)=>num(isShort?y.likes:y.views)-num(isShort?x.likes:x.views));else if(ytChSort==='날짜순'){if(isShort)a.reverse();else a.sort((x,y)=>age(y.ago)-age(x.ago));}else if(!isShort)a.sort((x,y)=>age(x.ago)-age(y.ago));return a;}
const chRow=v=>B('yt-watch',`<span class="yt-ch-thumb">${thumb(v)}</span><span class="yt-txt"><b>${esc(v.title)}</b><small>조회수 ${esc(v.views)}회 · ${esc(v.ago)}</small></span>${g('more','yt-more')}`,`class="yt-ch-row" data-id="${v.id}"`);
const chShort=s=>B('yt-short',`${thumb(s,'tall')}<b><span class="yt-sg-t">${esc(s.title.length>24?s.title.slice(0,24).trimEnd()+'…':s.title)}</span></b>`,`data-id="${s.id}"`);
channel=function(cid){if(cid!==ytChCid){ytChCid=cid;ytChTab='동영상';ytChSort='최신순';}const c=ch(cid),list=YT_VIDEOS.filter(v=>v.ch===cid),sh=YT_SHORTS.filter(x=>x.ch===cid),sub=SV_().sub.includes(cid);current='yt-channel';
 const tabs=['홈','동영상',...(sh.length?['Shorts']:[]),'재생목록'];if(!tabs.includes(ytChTab))ytChTab='동영상';
 const chips=(ytChTab==='동영상'||ytChTab==='Shorts')?`<div class="yt-chips">${['최신순','인기순','날짜순'].map(k=>B('yt-ch-sort',k,`data-id="${k}" class="yt-chip ${k===ytChSort?'on':''}"`)).join('')}</div>`:'';
 let body='';
 if(ytChTab==='동영상')body=chSorted(list,false).map(chRow).join('');
 else if(ytChTab==='Shorts')body=`<div class="yt-shorts-grid yt-ch-shorts">${chSorted(sh,true).map(chShort).join('')}</div>`;
 else if(ytChTab==='홈')body=chSorted(list,false).slice(0,3).map(chRow).join('')+(sh.length?`<section class="yt-shelf"><h3>${g('shorts','red')}Shorts</h3><div class="yt-shorts-grid">${sh.slice(0,4).map(chShort).join('')}</div></section>`:'');
 else body='<p class="yt-empty">이 채널에는 재생목록이 없습니다.</p>';
 render(`<div class="app-page yt-app yt-ch-page"><header class="yt-top yt-ch-top">${B('yt-home',g('back'),'aria-label="뒤로"')}<span class="yt-top-ic">${B('yt-noop',g('cast'),'aria-label="전송"')}${B('yt-search',g('search'),'aria-label="검색"')}${B('yt-noop',g('more'),'aria-label="더보기"')}</span></header>
  <div class="content yt-scroll"><div class="yt-ch-head">${av(cid,'ch')}<div><h2>${esc(c.name)}</h2><small>${esc(c.handle||'@'+c.name)} · ${esc(c.subs)} · 동영상 ${list.length}개</small><p>채널 자세히 알아보기 <b>...더보기</b></p></div></div>
  ${B('yt-sub',sub?g('bell')+'구독중':'구독',`data-id="${cid}" class="yt-subbtn yt-ch-sub ${sub?'on':''}"`)}
  <nav class="yt-ch-tabs">${tabs.map(t=>B('yt-ch-tab',t,`data-id="${t}" class="${t===ytChTab?'on':''}"`)).join('')}</nav>${chips}${body}</div>${tabbar('subs')}</div>`,'');};
extraActions['yt-ch-tab']=t=>{ytChTab=t;ytChSort='최신순';channel(ytChCid);};
extraActions['yt-ch-sort']=k=>{ytChSort=k;channel(ytChCid);};

/* subscribing on a short changes only the button (re-rendering restarted the video from the beginning) */
{const sub0=extraActions['yt-sub'];extraActions['yt-sub']=(c,el)=>{if(current!=='yt-shorts')return sub0(c,el);const sv=SV_();const on=!sv.sub.includes(c);sv.sub=on?[...sv.sub,c]:sv.sub.filter(x=>x!==c);save();
 S.querySelectorAll('.yt-short-view [data-a="yt-sub"]').forEach(b=>{if(b.dataset.id!==c)return;b.textContent=on?'구독중':'구독';b.classList.toggle('on',on);});};}
/* Shorts side buttons and comments: like / save fill their icons, comments open a sheet (written for each video, mine added on top),
   share and remix open their sheets, the comment bar and its emoji open the comment box, the bar along the bottom follows the video,
   and a tap on the video pauses / plays it (swiping or the wheel moves to another short) */
const YT_SHORT_COMMENTS={
 'FDCg3niPbrk':[['hoodie_dohoon','모자 눌러쓰는 손 누구 손이냐고요 ㅋㅋㅋ','2.1천','5일 전'],['twsday_42','6초짜리인데 열 번 돌려봄','1.4천','5일 전'],['42_oneday','마지막에 고개 드는 표정 미쳤다','987','4일 전'],['overdrive_now','챌린지 중에 제일 짧고 제일 웃김','612','4일 전'],['jihun_sm','후드 푹 눌러쓰는 거 왜 귀엽지','455','3일 전'],['tws_daily_cap','표정 🙄 이거 그대로 따라함 ㅋㅋ','201','2일 전']],
 'V2TWSPJ3S0k':[['shinyu_soda','신유 손동작 하나하나 다 귀여워','3.4천','1주 전'],['stripe_lover','줄무늬 티 어디 거예요 ㅠㅠ','1.2천','1주 전'],['sodasoda_42','소파에서 추는데도 박자 정확한 거 봐','876','6일 전'],['42_bubbles','중간에 웃음 터지는 거 못 참지','640','6일 전'],['yuyu_daily','이 노래 들으면 이제 이 영상만 생각남','318','5일 전'],['twsclub_kr','손하트 나올 때 멈춤 버튼 누름','150','4일 전']],
 'C2a_pDED1Ms':[['tongue_twister','이에로사이다 미에로화이바… 나는 세 번째에서 혀 꼬임','4.8천','2주 전'],['ad_ok_42','광고인데 끝까지 다 봄 이게 되네','2.2천','2주 전'],['hybe_fridge','냉장고 문 여는 장면 왜 웃기지 ㅋㅋㅋ','1.1천','1주 전'],['callme_tws','전화 받는 연기 너무 자연스러움','734','1주 전'],['miero_fan','이거 보고 진짜 사러 감','402','6일 전'],['42_speedrun','2배속으로 들으면 랩임','260','5일 전']],
 'STDNH9y2Zmw':[['mirror_42','거울 밖에 난 울고 있잖아에서 얼굴 가리는 거 반칙','2.6천','3일 전'],['shinyu_blue','셔츠 색 너무 잘 어울려','1.3천','3일 전'],['woody_song','노래 선곡 누가 했어요 ㅠ','812','2일 전'],['selca_king','폰 들고 있는 손까지 화보','509','2일 전'],['42_cry','괜찮다며 부분 표정 연기 진심이다','340','1일 전'],['twsmemo','짧은데 여운 길다','122','1일 전']],
 'V8CTa4pSCxU':[['growl_cover','무대 조명이랑 각 맞추는 거 소름','3.9천','2주 전'],['42_center','센터 바뀌는 동선 깔끔하다','1.7천','2주 전'],['wolf_42','검은 그림자 내 안에 깨어나 자막 왜 웃기냐 ㅋㅋ','1.2천','1주 전'],['stage_view','이 무대 직캠으로도 보고 싶어요','690','1주 전'],['exo_l_tws','선배님 노래 커버 너무 좋다','455','6일 전'],['twsfam','다 같이 맞춰서 손 올리는 부분 최고','233','5일 전']]};
const SD=()=>{const s=SV_();s.sLiked=s.sLiked||[];s.sSaved=s.sSaved||[];s.sCmts=s.sCmts||{};return s;};
const curShort=()=>YT_SHORTS[Number(S.querySelector('.yt-short-view')?.dataset.i||0)];
const AV_TONES=['#e57373','#64b5f6','#81c784','#ffb74d','#ba68c8','#4db6ac','#f06292','#90a4ae'];
const toneOf=h=>AV_TONES[[...h].reduce((a,c)=>a+c.charCodeAt(0),0)%AV_TONES.length];
const IC={heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20.3s-8-4.7-8-10.5A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 8 2.4c0 5.8-8 10.5-8 10.5Z"/></svg>',
 close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 send:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z"/></svg>'};
function cmtRow([h,t,l,a],mine){return `<div class="yt-cm-row"><span class="yt-cm-av" style="background:${mine?'#7e57c2':toneOf(h)}">${esc(h.slice(0,1).toUpperCase())}</span><div><small>@${esc(h)} · ${esc(a)}</small><p>${esc(t)}</p><span class="yt-cm-act">${IC.heart}<em>${esc(l)}</em><b>답글</b></span></div></div>`;}
function sSheet(cls,html){S.querySelector('.yt-s-sheet')?.remove();const page=S.querySelector('.yt-shorts-page');if(!page)return null;const el=document.createElement('div');el.className='yt-s-sheet '+cls;el.innerHTML=`<div class="yt-s-dim"></div><div class="yt-s-panel">${html}</div>`;page.append(el);requestAnimationFrame(()=>el.classList.add('on'));el.querySelector('.yt-s-dim').addEventListener('click',closeSheet);return el;}
function closeSheet(){const el=S.querySelector('.yt-s-sheet');if(!el)return;el.classList.remove('on');setTimeout(()=>el.remove(),220);}
const xBtn=()=>B('yt-s-close',IC.close,'class="yt-s-x" aria-label="닫기"');
function comments(prefill=''){const s=curShort();if(!s)return;const mine=(SD().sCmts[s.id]||[]).map(t=>[playerId(),t,'0','방금 전']);const list=YT_SHORT_COMMENTS[s.id]||[];
 const el=sSheet('cmt',`<header><b>댓글</b><small>${esc(s.comments||String(list.length))}</small>${xBtn()}</header><div class="yt-cm-list">${mine.map(c=>cmtRow(c,true)).join('')}${list.map(c=>cmtRow(c)).join('')}</div>
  <form class="yt-cm-form"><div class="yt-cm-emo">${['❤️','🙌','😂','😢','😮','😍','🔥'].map(e=>`<button type="button" data-emo="${e}">${e}</button>`).join('')}</div><div class="yt-cm-in"><span class="yt-cm-av" style="background:#7e57c2">${esc(playerId().slice(0,1).toUpperCase())}</span><input placeholder="댓글 추가..." maxlength="200" autocomplete="off"><button type="submit" class="yt-cm-send" aria-label="보내기">${IC.send}</button></div></form>`);
 if(!el)return;const inp=el.querySelector('input');inp.value=prefill;
 el.querySelectorAll('[data-emo]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();inp.value+=b.dataset.emo;inp.focus();}));
 el.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const t=inp.value.trim();if(!t)return;const d=SD();(d.sCmts[s.id]=d.sCmts[s.id]||[]).unshift(t);save();el.querySelector('.yt-cm-list').insertAdjacentHTML('afterbegin',cmtRow([playerId(),t,'0','방금 전'],true));inp.value='';});
 if(prefill)setTimeout(()=>inp.focus(),250);}
function sToast(msg){const page=S.querySelector('.yt-shorts-page');if(!page)return;page.querySelector('.yt-s-toast')?.remove();const t=document.createElement('div');t.className='yt-s-toast';t.textContent=msg;page.append(t);setTimeout(()=>t.classList.add('on'),10);setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),250);},1800);}
function decorate(){const view=S.querySelector('.yt-short-view');if(!view)return;const s=curShort(),d=SD();
 const map={heart:'yt-s-like',comment:'yt-s-cmt',save:'yt-s-save',share:'yt-s-share',remix:'yt-s-remix'};
 view.querySelectorAll('.yt-short-side > button[aria-label]').forEach(b=>{const k=b.getAttribute('aria-label');if(map[k])b.dataset.a=map[k];});
 view.querySelector('[data-a="yt-s-like"]')?.classList.toggle('on',d.sLiked.includes(s?.id));view.querySelector('[data-a="yt-s-save"]')?.classList.toggle('on',d.sSaved.includes(s?.id));
 const cb=view.querySelector('.yt-short-cmt');if(cb&&!cb.dataset.bound){cb.dataset.bound=1;cb.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const em=e.target.closest('i')?.textContent||'';comments(em);});}
 const nx=view.querySelector('.yt-short-next');if(nx)nx.dataset.a='yt-s-toggle';
 const bar=view.querySelector('.yt-short-progress'),v=view.querySelector('video');if(bar&&v&&!bar.firstChild){bar.innerHTML='<b></b>';const fill=bar.firstChild;const step=()=>{if(!bar.isConnected)return;fill.style.width=(v.duration?v.currentTime/v.duration*100:0)+'%';requestAnimationFrame(step);};requestAnimationFrame(step);}}
{const base=shorts;shorts=function(){const r=base.apply(this,arguments);decorate();return r;};}
Object.assign(extraActions,{
 'yt-s-toggle':()=>{const view=S.querySelector('.yt-short-view'),v=view?.querySelector('video');if(!v||Number(view.dataset.drag||0)>6)return;if(v.paused)v.play().catch(()=>{});else v.pause();
  view.querySelector('.yt-s-playmark')?.remove();const m=document.createElement('i');m.className='yt-s-playmark'+(v.paused?' paused':'');m.innerHTML=v.paused?'<svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>':'<svg viewBox="0 0 24 24" fill="#fff"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';view.append(m);if(!v.paused)setTimeout(()=>m.remove(),600);},
 'yt-s-like':(_,el)=>{const s=curShort(),d=SD();if(!s)return;const on=!d.sLiked.includes(s.id);d.sLiked=on?[...d.sLiked,s.id]:d.sLiked.filter(x=>x!==s.id);save();(el||S.querySelector('[data-a="yt-s-like"]'))?.classList.toggle('on',on);},
 'yt-s-save':(_,el)=>{const s=curShort(),d=SD();if(!s)return;const on=!d.sSaved.includes(s.id);d.sSaved=on?[...d.sSaved,s.id]:d.sSaved.filter(x=>x!==s.id);save();(el||S.querySelector('[data-a="yt-s-save"]'))?.classList.toggle('on',on);sToast(on?'재생목록에 저장됨':'저장 취소됨');},
 'yt-s-cmt':()=>comments(),
 'yt-s-close':()=>closeSheet(),
 'yt-s-share':()=>sSheet('share',`<header><b>공유</b>${xBtn()}</header><div class="yt-sh-row">${[['link','링크 복사','#3a3a3a','🔗'],['kakao','카카오톡','#fee500','TALK'],['msg','메시지','#34c759','💬'],['x','X','#000','𝕏'],['more','더보기','#3a3a3a','•••']].map(([k,t,c,ic])=>`<button data-a="yt-s-share-go" data-id="${k}"><i style="background:${c};color:${k==='kakao'?'#3c1e1e':'#fff'}">${ic}</i><small>${t}</small></button>`).join('')}</div>`),
 'yt-s-share-go':k=>{closeSheet();if(k==='link')sToast('링크가 복사되었습니다');},
 'yt-s-remix':()=>sSheet('remix',`<header><b>리믹스</b>${xBtn()}</header>${[['사운드 사용','이 Shorts의 사운드로 만들기'],['녹색 화면','이 영상을 배경으로 쓰기'],['잘라내기','이 영상의 일부 쓰기'],['협업','이 영상 옆에 나란히 찍기']].map(([t,s])=>`<button data-a="yt-s-close" class="yt-rm-row"><b>${t}</b><small>${s}</small></button>`).join('')}`)});


/* long videos in 720p from season 2's R2 (example.com/X/media/<id>.mp4); if that fails, the small built-in copy plays instead */
const YT_HQ=new Set(['TgszQBxIwK4','vwyVBeDP6ro','8ecqIwDpkig','wiwdgk7wAhk','XeFEJESzRz0','iAz1SKDglCE','1CljLN_e0v4','J0ezabN_R0s']);
{const w0=watch;watch=function(id){const r=w0.apply(this,arguments);if(!YT_HQ.has(id))return r;const v=S.querySelector('.yt-player video');if(!v)return r;const low=v.getAttribute('src');
 v.addEventListener('error',()=>{if(v.dataset.fell)return;v.dataset.fell='1';v.src=low;v.play?.().catch(()=>{});},{once:true});v.src='/X/media/'+id+'.mp4';v.play?.().catch(()=>{});return r;};}
if(typeof UI_APP_VIEWS==='object')UI_APP_VIEWS['yt-shorts']='youtube';UI_APP_VIEWS['yt-search']='youtube';UI_APP_VIEWS['yt-channel']='youtube';
/* the place in each video is kept: closing the video, leaving YouTube or the game and coming back starts it where it was
   (a player asked for it). Saved every couple of seconds while it plays and when it is paused or the page is left; a video
   watched to its end (or with only a few seconds left) starts from the beginning again. */
(()=>{const KEY='tus-yt-pos-v1';let pos={};try{pos=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){pos={};}
 const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(pos));}catch(e){}};
 let live=null,lastSave=0;
 const keep=(force)=>{const l=live;if(!l||!l.v)return;const v=l.v,t=v.currentTime||0,d=v.duration||0;
  if(d&&(v.ended||d-t<5))delete pos[l.id];else if(t>3)pos[l.id]=Math.floor(t);else if(force&&t<=3)delete pos[l.id];
  if(force||Date.now()-lastSave>2000){lastSave=Date.now();store();}};
 const w0=watch;watch=function(id){keep(true);const r=w0.apply(this,arguments);const v=S.querySelector('.yt-watch-page .yt-player video');live=v?{id,v}:null;
  if(v){const at=pos[id];if(at>0){const go=()=>{try{if(!v.duration||at<v.duration-5)v.currentTime=at;}catch(e){}};if(v.readyState>=1)go();else v.addEventListener('loadedmetadata',go,{once:true});}
   v.addEventListener('timeupdate',()=>keep(false));v.addEventListener('pause',()=>keep(true));v.addEventListener('ended',()=>{delete pos[id];store();});}
  return r;};
 /* leaving the video (any other screen) or the page */
 const r0=render;render=function(){if(live&&!live.v.isConnected)live=null;if(live){keep(true);live=null;}return r0.apply(this,arguments);};
 addEventListener('pagehide',()=>keep(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)keep(true);});
})();
})();
