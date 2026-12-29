

(()=>{
const EA='assets/eats/',SA2='assets/story/';
const dOf=off=>typeof stDayDate==='function'?stDayDate(off):new Date(Date.now()+off*864e5);
const dTxt=(off,hm)=>{const d=dOf(off);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}${hm?' '+hm:''}`;};
const won=n=>n.toLocaleString('ko-KR')+'원';
/* the originals of the review photos go into Photos */
const NEW_PHOTOS=[['PHOTO-010','ph-15',-12,'오후 8:41'],['PHOTO-011','ph-18',-26,'오후 7:58'],['PHOTO-012','ph-17',-40,'오후 9:12'],['PHOTO-013','ph-16',-40,'오후 9:15']];
const addEatsPhotos=()=>{for(const [id,f,off,t] of NEW_PHOTOS){MEDIA.photos[id]=SA2+f+'.webp';if(photoData.some(p=>p.id===id))continue;const d=dOf(off),item={id,offset:off,date:typeof stShort==='function'?stShort(off):`${d.getMonth()+1}월 ${d.getDate()}일`,time:t,caption:''};
 const at=photoData.findIndex(p=>p.offset!==undefined&&p.offset<off);at<0?photoData.push(item):photoData.splice(at,0,item);}};
addEatsPhotos();if(typeof stBuildPhotos==='function'){const baseBuild=stBuildPhotos;stBuildPhotos=function(){const out=baseBuild.apply(this,arguments);addEatsPhotos();return out;};}
/* stores: [name, category, minutes, rating, reviews, min order, photo] */
const STORES={
 kkochi:['BHC 연희점','치킨',28,4.8,1214,15000,EA+'st-bhc.webp'],
 oyster:['바다품은굴 본점','회·해물',35,4.9,862,25000,EA+'st-oyster.webp'],
 tuna:['방어한상 마포점','회·해물',41,4.7,2031,30000,EA+'st-tuna.webp'],
 ddeok:['노랑통닭 망원점','치킨',24,4.7,3380,16000,EA+'st-noran.webp'],
 rose:['엽기떡볶이 합정점','분식',26,4.8,1876,14000,EA+'st-yupdduk.webp'],
 salmon:['연어한판','회·해물',33,4.7,940,20000,SA2+'ph-07.webp']};
/* past orders, newest first: [store, day offset, time, menu, items, price, status, review id or null] */
const ORDERS=[
 ['kkochi',-12,'오후 08:09','치필링 + 닭꼬치 세트',[['치필링',21000],['닭꼬치 세트',12000],['콜라 1.25L',0]],33000,'배달 완료','r1'],
 ['ddeok',-18,'오후 06:40','후라이드 치킨',[['후라이드 치킨',19000],['치킨무 추가',500]],19500,'배달 완료','r4'],
 ['oyster',-26,'오후 07:21','석화 한 판 (2인)',[['석화 한 판 (2인)',32000],['초장·레몬',0]],32000,'배달 완료','r2'],
 ['rose',-33,'오후 12:15','엽기떡볶이 2인 세트',[['엽기떡볶이 (오리지널)',14000],['주먹김밥',3000],['당면 추가',2000]],19000,'배달 완료','r5'],
 ['tuna',-40,'오후 08:32','방어 모둠 中 (2~3인)',[['방어 모둠 中',58000],['김·밥 추가',2000]],60000,'배달 완료','r3'],
 ['salmon',-52,'오후 07:05','생연어 한판',[['생연어 한판',26000]],26000,'배달 완료','r6'],
 ['ddeok',-3,'오후 09:44','반반 치킨',[['반반 치킨 (후라이드+양념)',20000]],20000,'배달 완료',null],
 ['rose',-6,'오후 01:02','엽기떡볶이 1인',[['엽기떡볶이 (1인)',12000]],12000,'주문 취소',null]];


const REVIEWS={
 r1:['kkochi',-11,5,'치필링 처음 먹어봤는데 치즈가 진짜 끝도 없이 늘어나요 ㅋㅋ\n옆에서 남친이 어디까지 늘어나나 해본다고 계속 들고 있어서 사진까지 찍음\n닭꼬치 세트는 양념이 달달해서 맥주랑 잘 맞아요!',[EA+'rv-kkochi.webp'],'치필링',null],
 r2:['oyster',-25,5,'석화가 손바닥만 해요 사진에 남친 손이랑 비교해 보시면 ㅋㅋ\n하나도 안 비리고 알이 꽉 차 있어요\n초장이랑 레몬도 넉넉히 주셔서 둘이 배부르게 먹었습니다',[EA+'rv-oyster.webp'],'석화 한 판 (2인)','맛있게 드셔주셔서 감사합니다! 다음에도 싱싱한 석화로 보답하겠습니다 :)'],
 r3:['tuna',-39,4,'방어 철 되자마자 시켰어요\n대방어 뱃살이 입에서 그냥 녹아요 남친은 사진 찍기도 전에 한 점 먼저 집어감 ㅋㅋ\n배달이 생각보다 늦어서 별 하나만 뺄게요ㅠ',[EA+'rv-tuna1.webp',EA+'rv-tuna2.webp'],'방어 모둠 中','늦은 배달로 불편을 드려 죄송합니다. 다음 주문 때는 더 빠르게 보내드리겠습니다.'],
 r4:['ddeok',-17,5,'튀김옷이 얇고 바삭해서 식어도 맛있어요\n한 마리면 남을 줄 알았는데 남친이랑 둘이 순식간에 다 먹음',[EA+'st-chicken.webp'],'후라이드 치킨',null],
 r5:['rose',-32,5,'오리지널로 시켰는데 역시 맵긴 매워요\n2인 세트인데 양이 많아서 남친이랑 주먹김밥까지 먹고도 남았어요\n당면 추가는 필수입니다',[SA2+'ph-06.webp'],'엽기떡볶이 (오리지널)',null],
 r6:['salmon',-51,4,'연어 두께가 두툼해서 좋아요 양파도 많이 주셨어요',[SA2+'ph-07.webp'],'생연어 한판',null]};
/* a story set later (window.TUS_PAST_SHIFT, see s2-storage.js) keeps these orders and reviews on their own dates (their photos are
   moved with the other old photos by that story); its own newer orders can be put in front through window.CE_ORDERS */
{const ps=window.TUS_PAST_SHIFT||0;if(ps){for(const o of ORDERS)o[1]+=ps;for(const r of Object.values(REVIEWS))r[1]+=ps;}}
window.CE_ORDERS=ORDERS;
const CATS=[['한식','🍲'],['치킨','🍗'],['분식','🍢'],['돈까스','🍛'],['찜·탕','🥘'],['피자','🍕'],['중식','🥟'],['회·해물','🐟'],['족발·보쌈','🍖'],['카페·디저트','🍰'],['버거','🍔'],['일식','🍣']];
let ceTab='home',ceOrdTab='past',ceQ='',ceRecent=null;
state.ceRecent=Array.isArray(state.ceRecent)?state.ceRecent:['석화','방어','엽기떡볶이','치필링'];
if(state.ceRecent.join()==='굴,참치회,로제떡볶이,꼬치')state.ceRecent=['석화','방어','엽기떡볶이','치필링'];
const ICON={home:'<path d="M4 11.5 12 5l8 6.5V20h-5v-5H9v5H4z"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.4 4.4 0 0 1 12 7.4 4.4 4.4 0 0 1 19.5 10C19.5 15.4 12 20 12 20z"/>',
 orders:'<rect x="6" y="4.5" width="12" height="16" rx="2"/><path d="M9.5 4.5h5v2.5h-5zM9 11h6M9 14.5h4"/>',my:'<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-4 3.5-6 7-6s6.2 2 7 6"/>',back:'<path d="M14 5 7 12l7 7M7 12h13"/>',
 bell:'<path d="M6.5 16V11a5.5 5.5 0 0 1 11 0v5l1.5 2h-14zM10 20.5h4"/>',pin:'<path d="M12 21s-6-5.4-6-11a6 6 0 0 1 12 0c0 5.6-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',star:'<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>'};
const ic=(k,fill)=>`<svg viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
const STAR='<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" d="m12 3.2 2.7 5.5 6 .9-4.35 4.25 1.03 6L12 17l-5.38 2.85 1.03-6L3.3 9.6l6-.9z"/></svg>';
const stars=n=>`<span class="ce-stars">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}">${STAR}</i>`).join('')}</span>`;
const myName=()=>{const n=String(state.name||'나').replace(/\s/g,'');return n.length<2?n:n.length===2?n[0]+'*':n[0]+'*'.repeat(n.length-2)+n.at(-1);};
const tabbar=()=>`<nav class="ce-tabbar">${[['home','홈','home'],['search','검색','search'],['fav','즐겨찾기','heart'],['orders','주문내역','orders'],['my','마이이츠','my']].map(([k,l,i])=>B('ce-tab',`${ic(i)}<span>${l}</span>`,`data-id="${k}" class="${ceTab===k?'on':''}"`)).join('')}</nav>`;
const page=(body,cls='')=>render(`<div class="app-page ce-page ${cls}">${body}${tabbar()}</div>`,'');
function storeCard(k){const s=STORES[k];return B('ce-store',`<span class="ce-store-img"><img src="${s[6]}" alt="" loading="lazy"></span><span class="ce-store-meta"><b>${esc(s[0])}</b><em>${s[2]}분</em></span><small>${ic('star',true)}${s[3]}(${s[4].toLocaleString('ko-KR')}) · 최소주문 ${won(s[5])} · <s>배달비 2,900원</s> <b>배달비 0원</b></small>`,`data-id="${k}" class="ce-store-card"`);}
function home(){ceTab='home';page(`<div class="content ce-scroll"><div class="ce-promo"><b>와우 회원이면</b><span>매 주문 배달비 0원</span>${B('ce-noop','혜택 보기','class="ce-promo-btn"')}</div>
 <div class="ce-addr">${ic('pin')}<b>우리집</b><span>⌄</span>${B('ce-noop',ic('bell'),'class="ce-bell" aria-label="알림"')}</div>
 ${B('ce-tab','<i>'+ic('search')+'</i><span>오늘은 로제떡볶이 어때요?</span>','data-id="search" class="ce-searchpill"')}
 <div class="ce-cats">${CATS.map(([n,e])=>B('ce-cat',`<i>${e}</i><span>${n}</span>`,`data-id="${n}" class="ce-cat"`)).join('')}</div>
 <h2 class="ce-h">골라먹는 맛집</h2><div class="ce-filters">${B('ce-noop','<b>WOW</b> 와우할인','class="ce-chip on"')}${B('ce-noop','추천순 ⌄','class="ce-chip"')}${B('ce-noop','필터','class="ce-chip"')}</div>
 <div class="ce-stores">${Object.keys(STORES).map(storeCard).join('')}</div></div>`);}
function search(){ceTab='search';const pop=['떡볶이','치킨','마라탕','김밥','굴','초밥'];
 page(`<header class="ce-top">${B('ce-tab',ic('back'),'data-id="home" class="ce-back" aria-label="뒤로"')}<label class="ce-input"><input id="ce-q" placeholder="검색어를 입력해주세요" value="${esc(ceQ)}" autocomplete="off"></label>${B('ce-search-go',ic('search'),'class="ce-back" aria-label="검색"')}</header>
 <div class="content ce-scroll">${ceQ?searchResults():`<div class="ce-sec-h"><b>최근 검색어</b>${B('ce-recent-clear','전체삭제','class="ce-link"')}</div><div class="ce-recent">${state.ceRecent.map(t=>`<span class="ce-rchip">${B('ce-recent-go',esc(t),`data-id="${esc(t)}"`)}${B('ce-recent-del',ic('x'),`data-id="${esc(t)}" aria-label="삭제"`)}</span>`).join('')||'<p class="ce-muted">최근 검색어가 없습니다.</p>'}</div>
 <div class="ce-sec-h"><b>인기 검색어</b><small>${(()=>{const m=typeof stMinutes==='function'&&stMinutes()!=null?stMinutes():new Date().getHours()*60;return `${m%1440<720?'오전':'오후'} ${Math.floor(m%1440/60)%12||12}:${String(Math.floor(m%60)).padStart(2,'0')} 업데이트`;})()}</small></div>
 <ol class="ce-pop">${pop.map((t,i)=>`<li>${B('ce-recent-go',`<em>${i+1}</em>${t}`,`data-id="${t}"`)}<span>-</span></li>`).join('')}</ol>
 <div class="ce-sec-h"><b>자주 찾은 카테고리</b></div><div class="ce-cats one">${CATS.slice(0,6).map(([n,e])=>B('ce-cat',`<i>${e}</i><span>${n}</span>`,`data-id="${n}" class="ce-cat"`)).join('')}</div>`}</div>`);
 const q=$('#ce-q');q?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();extraActions['ce-search-go']();}});}
function searchResults(){const q=ceQ.trim(),hit=Object.keys(STORES).filter(k=>I18N.matches([STORES[k][0],STORES[k][1]],q)||ORDERS.some(o=>o[0]===k&&I18N.matches(o[3],q)));
 return hit.length?`<div class="ce-stores">${hit.map(storeCard).join('')}</div>`:`<div class="ce-empty"><b>'${esc(q)}' 검색 결과가 없습니다.</b><p>다른 검색어를 입력해 보세요.</p></div>`;}
function fav(){ceTab='fav';page(`<header class="ce-top center">${B('ce-tab',ic('back'),'data-id="home" class="ce-back" aria-label="뒤로"')}<h1>즐겨찾기</h1><span class="ce-back"></span></header><div class="content ce-scroll ce-gray"><div class="ce-fav-empty"><p>즐겨찾는 맛집이 없습니다.<br>좋아하는 맛집에 하트를 눌러주세요.</p>
 <div class="ce-fav-card"><span class="ce-fav-img"><img src="${STORES.rose[6]}" alt=""><i>${ic('heart',true)}</i></span><b>쿠팡이츠 맛집</b><small>${ic('star',true)}4.8 <u>리뷰 312개</u></small></div>${B('ce-tab','쿠팡이츠 맛집 구경가기','data-id="home" class="ce-outline"')}</div></div>`);}
const unreviewed=()=>ORDERS.filter(o=>o[6]==='배달 완료'&&!o[7]).length;
/* 리뷰 삭제: the ids the player deleted are kept in state; a deleted review cannot be written again (as in the real app) */
const ceGone=()=>Array.isArray(state.ceDeletedReviews)?state.ceDeletedReviews:(state.ceDeletedReviews=[]);
const liveReviews=()=>Object.entries(REVIEWS).filter(([id])=>!ceGone().includes(id));
function orders(){ceTab='orders';const past=ceOrdTab==='past';
 page(`<nav class="ce-otabs">${B('ce-otab','과거 주문 내역','data-id="past" class="'+(past?'on':'')+'"')}${B('ce-otab','준비중','data-id="prep" class="'+(past?'':'on')+'"')}</nav>
 <div class="content ce-scroll ce-gray">${past?`${unreviewed()?`<p class="ce-notice">${ic('orders')}아직 리뷰를 작성하지 않은 주문이 ${unreviewed()}건 있어요</p>`:''}${ORDERS.map((o,i)=>{const s=STORES[o[0]],left=Math.max(0,14+o[1]);
  return `<div class="ce-order"><div class="ce-order-top"><span><b>${esc(s[0])}</b><small>${dTxt(o[1],o[2])}</small><em class="${o[6]==='주문 취소'?'cancel':''}">${o[6]}</em><span class="ce-order-menu">${esc(o[3])} <b>${won(o[5])}</b> ${B('ce-receipt','영수증',`data-id="${i}" class="ce-mini"`)}</span></span><img src="${s[6]}" alt=""></div>
  ${o[6]==='배달 완료'?(o[7]?(ceGone().includes(o[7])?'<small class="ce-left">삭제한 리뷰는 다시 작성할 수 없습니다.</small>':B('ce-myreviews','작성한 리뷰 보기',`data-id="${o[7]}" class="ce-outline wide"`)):B('ce-noop','리뷰 쓰기','class="ce-outline wide blue"')+(left?`<small class="ce-left">리뷰 작성 기간이 ${left}일 남았습니다.</small>`:'')):''}</div>`;}).join('')}`
 :active()?(()=>{const a=active(),st=stepOf(a),s=STORES[a.store];return `<div class="ce-order">${B('ce-status',`<div class="ce-order-top"><span><b>${esc(s[0])}</b><small>${dTxt(a.day,hmTxt(a.clock))}</small><em class="live">${STEPS[st]}</em><span class="ce-order-menu">${esc(a.items[0][0])} <b>${won(a.total)}</b></span></span><img src="${s[6]}" alt=""></div>`,'class="ce-status-open"')}${B('ce-status','주문 현황 보기','class="ce-outline wide blue"')}</div>`;})():`<div class="ce-prep">${ic('orders')}${B('ce-otab','과거 주문 내역 보기','data-id="past" class="ce-outline"')}</div>`}</div>`);}
function receipt(i){const o=ORDERS[Number(i)],s=STORES[o[0]],items=o[4],sum=items.reduce((a,x)=>a+x[1],0),disc=sum-o[5];
 O.hidden=false;O.innerHTML=`<div class="ce-receipt"><header>${B('dismiss',ic('x'),'aria-label="닫기"')}<b>영수증</b><span></span></header><div class="ce-receipt-body"><h2>${esc(s[0])}</h2><p class="ce-rno">주문번호: ${(o[0].slice(0,3)+String(1000+Number(i)*137)).toUpperCase()}</p><p class="ce-rdate">${dTxt(o[1],o[2])}</p>
 <div class="ce-rsec">${items.map(([n,p])=>`<p><span>${esc(n)}</span><span>${won(p)}</span></p>`).join('')}</div>
 <div class="ce-rsec"><p><span>주문금액</span><span>${won(sum)}</span></p><p><span>배달비</span><span>0원</span></p><p><span>할인금액</span><span>${disc>0?'-'+won(disc):'0원'}</span></p></div>
 <div class="ce-rsec"><p><span>쿠팡페이 결제</span><span>${won(o[5])}</span></p></div><div class="ce-rsec total"><p><b>총 결제금액</b><b>${won(o[5])}</b></p></div>
 <p class="ce-rnote">(배달주소) 우리집<br>쿠팡페이 결제완료</p><p class="ce-rfine">주문하신 상점에서는 중개이용료와 결제수수료, 배달비를 부담하고 있습니다.</p>${B('dismiss','닫기','class="ce-outline wide"')}</div></div>`;}
function my(){ceTab='my';const n=liveReviews().length;
 page(`<div class="content ce-scroll"><div class="ce-me"><h1>${esc(myName())}</h1><p>+8210****${String(state.phone||'0000').slice(-4).replace(/\D/g,'0').padStart(4,'0')}</p><div class="ce-stats"><span><b>${n}</b><small>내가 남긴 리뷰</small></span><span><b>0</b><small>도움이 됐어요</small></span><span><b>0</b><small>즐겨찾기</small></span></div>${B('ce-profile','자세히 보기','class="ce-outline wide blue"')}</div>
 <div class="ce-banner"><small>매일 결제만 해도</small><b>이번 달 최대 30,000원 적립</b></div>
 <div class="ce-menu">${['주소 관리','즐겨찾기','쿠폰 · 이용권','기프트카드','진행중인 이벤트','친구 초대','이츠 룰렛','결제관리','와우 멤버십','배달파트너 모집','자주 묻는 질문','고객 지원','설정','공지사항','약관 및 정책','개인정보 처리방침'].map(t=>B('ce-noop',`<span>${t}</span>`)).join('')}</div></div>`);}
let ceProfTab='review',cePhotoOnly=false;
function profile(){ceTab='my';const n=liveReviews().length,list=liveReviews().filter(([,r])=>!cePhotoOnly||r[4].length);
 render(`<div class="app-page ce-page"><header class="ce-top">${B('ce-tab',ic('back'),'data-id="my" class="ce-back" aria-label="뒤로"')}</header><div class="content ce-scroll"><div class="ce-me tight"><h1>${esc(myName())}</h1><div class="ce-stats"><span><b>${n}</b><small>내가 남긴 리뷰</small></span><span><b>0</b><small>도움이 됐어요</small></span><span><b>0</b><small>즐겨찾기</small></span></div></div>
 <nav class="ce-ptabs">${[['review','리뷰'],['orders','주문내역'],['fav','즐겨찾기']].map(([k,l])=>B('ce-ptab',l,`data-id="${k}" class="${ceProfTab===k?'on':''}"`)).join('')}</nav>
 ${ceProfTab==='review'?`<div class="ce-seg">${B('ce-photo-only','전체리뷰',`data-id="0" class="${cePhotoOnly?'':'on'}"`)}${B('ce-photo-only','포토리뷰',`data-id="1" class="${cePhotoOnly?'on':''}"`)}</div>${list.map(([id,r])=>B('ce-myreviews',`<span><b>${esc(STORES[r[0]][0])}</b>${stars(r[2])}<small>${dTxt(r[1])}</small><p>${esc(r[3].split('\n')[0])}</p></span>${r[4][0]?`<img src="${r[4][0]}" alt="">`:''}`,`data-id="${id}" class="ce-rrow"`)).join('')}`
 :ceProfTab==='orders'?ORDERS.slice(0,6).map(o=>`<div class="ce-rrow"><span><b>${esc(STORES[o[0]][0])}</b><small>${dTxt(o[1],o[2])}</small><p>${esc(o[3])}</p></span><img src="${STORES[o[0]][6]}" alt=""></div>`).join(''):'<p class="ce-muted center">즐겨찾는 맛집이 없습니다.</p>'}</div>
 ${unreviewed()?B('ce-tab',`<em>${unreviewed()}</em>리뷰 남기기`,'data-id="orders" class="ce-leave"'):''}</div>`,'');}
function myReviews(focus){render(`<div class="app-page ce-page"><header class="ce-top">${B('ce-profile',ic('back'),'class="ce-back" aria-label="뒤로"')}<h1 class="left">내가 남긴 리뷰</h1></header><div class="ce-photo-filter">${B('ce-photo-only2',`<i class="${cePhotoOnly?'on':''}"></i>포토리뷰`)}</div>
 <div class="content ce-scroll" id="ce-rv">${liveReviews().filter(([,r])=>!cePhotoOnly||r[4].length).map(([id,r])=>`<article class="ce-review" id="rv-${id}"><b class="ce-rstore">${esc(STORES[r[0]][0])} ›</b><div class="ce-rmeta">${stars(r[2])}<small>${dTxt(r[1])}</small></div>
  ${r[4].length?`<div class="ce-carousel" data-n="${r[4].length}">${r[4].map(src=>`<img src="${src}" alt="">`).join('')}<em>1 / ${r[4].length}</em></div>`:''}<p class="ce-rtext">${esc(r[3]).replace(/\n/g,'<br>')}</p><span class="ce-menuchip">${ic('heart')} ${esc(r[5])}</span>
  <div class="ce-rfoot"><small>0명에게 도움이 되었습니다</small>${B('ce-del','삭제',`data-id="${id}" class="ce-del"`)}</div>${r[6]?`<div class="ce-owner"><b>사장님</b><small>${dTxt(r[1]+1)}</small><p>${esc(r[6])}</p></div>`:''}</article>`).join('')||'<p class="ce-muted center">작성한 리뷰가 없습니다.</p>'}</div></div>`,'');
 S.querySelectorAll('.ce-carousel').forEach(c=>c.addEventListener('scroll',()=>{const i=Math.round(c.scrollLeft/c.clientWidth)+1;c.querySelector('em').textContent=`${i} / ${c.dataset.n}`;},{passive:true}));
 if(focus)setTimeout(()=>S.querySelector('#rv-'+focus)?.scrollIntoView({block:'start'}),30);}
/* ── 주문·배달: 가게 → 메뉴 담기 → 카트 → 카카오페이 머니로 결제 → 주문 현황 (접수 → 준비 → 배달 → 완료, about 3 minutes of real time).
   The money comes from 엄마 (mom-money.js); finished orders join 과거 주문 내역 and can be reviewed like the others. */
const MENUS={
 kkochi:[['치필링',21000,'치즈가 끝없이 늘어나는 시그니처'],['후라이드 치킨',19000,'바삭한 기본 한 마리'],['닭꼬치 세트',12000,'달콤 양념 닭꼬치 5개'],['치즈볼 5개',5000,''],['콜라 1.25L',2500,'']],
 oyster:[['석화 한 판 (2인)',32000,'통영 석화 20미 · 초장·레몬'],['굴보쌈 (2인)',38000,'보쌈 수육 + 생굴 + 김치'],['굴전',15000,''],['굴국밥',10000,'']],
 tuna:[['방어 모둠 中 (2~3인)',58000,'대방어 뱃살·등살·사잣살'],['방어 모둠 小 (1~2인)',42000,''],['대방어 뱃살',35000,''],['매운탕',9000,''],['김·밥 추가',2000,'']],
 ddeok:[['후라이드 치킨',19000,'얇은 튀김옷 한 마리'],['양념 치킨',20000,''],['반반 치킨 (후라이드+양념)',20000,''],['감자튀김',4000,''],['치킨무 추가',500,'']],
 rose:[['엽기떡볶이 (1인)',12000,''],['엽기떡볶이 (오리지널)',14000,'2~3인'],['주먹김밥',3000,''],['계란찜',2500,''],['당면 추가',2000,''],['쿨피스',1500,'']],
 salmon:[['생연어 한판',26000,'두툼한 생연어 400g'],['연어 반반 (생연어+숙성)',29000,''],['연어 덮밥',13000,''],['연어 초밥 12p',18000,'']]};
const cart=()=>{const c=state.ceCart;if(c&&STORES[c.store]&&c.items)return c;return state.ceCart={store:'',items:{}};};
const cartList=()=>{const c=cart();return Object.entries(c.items).filter(([,n])=>n>0).map(([name,n])=>{const m=(MENUS[c.store]||[]).find(x=>x[0]===name);return m?[name,n,m[1]]:null;}).filter(Boolean);};
const cartSum=()=>cartList().reduce((a,[,n,p])=>a+n*p,0),cartCount=()=>cartList().reduce((a,[,n])=>a+n,0);
const storyMin=()=>{try{const m=stMinutes();if(m!=null)return m;}catch(e){}const d=new Date();return d.getHours()*60+d.getMinutes();};
const hmTxt=m=>{m=((Math.round(m)%1440)+1440)%1440;const h=Math.floor(m/60);return `${h<12?'오전':'오후'} ${String(h%12||12).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;};
const STEPS=['주문 접수 중','메뉴 준비 중','배달 중','배달 완료'],STEP_AT=[0,12000,70000,170000];
const STEP_NOTE=['가게에서 주문을 확인하고 있어요','가게에서 메뉴를 준비하고 있어요','배달파트너가 음식을 가지고 출발했어요','문 앞에 두고 벨을 눌렀어요'];
const active=()=>state.ceActive&&STORES[state.ceActive.store]?state.ceActive:null;
const stepOf=a=>{const t=Date.now()-a.at;let s=0;STEP_AT.forEach((x,i)=>{if(t>=x)s=i;});return s;};
state.ceMine=Array.isArray(state.ceMine)?state.ceMine:[];
for(const o of state.ceMine.slice().reverse())ORDERS.unshift(o);
let ceStore='',ceView='';
const bar=()=>{const n=cartCount();return n&&cart().store?B('ce-cart',`<i>${n}</i><span>카트 보기</span><b>${won(cartSum())}</b>`,'class="ce-cartbar"'):'';};
function storePage(k){ceStore=k;ceView='store';const s=STORES[k],menu=MENUS[k]||[],c=cart();
 render(`<div class="app-page ce-page"><div class="content ce-scroll ce-store-page"><div class="ce-store-hero"><img src="${s[6]}" alt="">${B('ce-tab',ic('back'),'data-id="home" class="ce-back ce-float" aria-label="뒤로"')}</div>
 <div class="ce-store-head"><h1>${esc(s[0])}</h1><p>${ic('star',true)}<b>${s[3]}</b> <u>${s[4].toLocaleString('ko-KR')}</u></p>
 <div class="ce-store-info"><p><span>배달시간</span><b>${s[2]}분</b></p><p><span>배달비</span><b><s>2,900원</s> 0원</b><em>WOW</em></p><p><span>최소주문</span><b>${won(s[5])}</b></p></div></div>
 <h2 class="ce-h">메뉴</h2><div class="ce-menu-list">${menu.map(([n,p,d],i)=>B('ce-menu-open',`<span><b>${esc(n)}</b>${d?`<small>${esc(d)}</small>`:''}<em>${won(p)}</em></span>${i===0?`<img src="${s[6]}" alt="">`:''}${c.store===k&&c.items[n]?`<i class="ce-incart">${c.items[n]}</i>`:''}`,`data-id="${i}" class="ce-menu-row"`)).join('')}</div></div>${bar()}</div>`,'');}
function menuSheet(i){const s=STORES[ceStore],m=(MENUS[ceStore]||[])[Number(i)];if(!m)return;let q=1;
 O.hidden=false;O.innerHTML=`<div class="ce-dlg-wrap bottom"><div class="ce-sheet"><b class="ce-sheet-name">${esc(m[0])}</b>${m[2]?`<small>${esc(m[2])}</small>`:''}<p class="ce-sheet-price">${won(m[1])}</p>
 <div class="ce-qty"><span>수량</span><div>${B('ce-q-step','−','data-id="-1" aria-label="빼기"')}<b id="ce-q-n">1</b>${B('ce-q-step','+','data-id="1" aria-label="더하기"')}</div></div>
 <div class="ce-sheet-btns">${B('dismiss','취소','class="ce-dlg-no"')}${B('ce-add',`<span>담기</span> <b id="ce-q-sum">${won(m[1])}</b>`,`data-id="${i}" class="ce-dlg-yes"`)}</div></div></div>`;
 menuSheet.q=()=>q;menuSheet.set=v=>{q=Math.max(1,Math.min(20,v));$('#ce-q-n').textContent=q;$('#ce-q-sum').textContent=won(q*m[1]);};}
function addToCart(i,force){const m=(MENUS[ceStore]||[])[Number(i)];if(!m)return;const c=cart(),q=menuSheet.q?menuSheet.q():1;
 if(c.store&&c.store!==ceStore&&cartCount()&&!force){O.innerHTML=`<div class="ce-dlg-wrap"><div class="ce-dialog" role="alertdialog" aria-modal="true"><p>같은 가게의 메뉴만 담을 수 있어요</p><small>카트에 담긴 다른 가게 메뉴를 비우고</small><small>새로 담을까요?</small><div>${B('dismiss','취소','class="ce-dlg-no"')}${B('ce-add-force','담기',`data-id="${i}" class="ce-dlg-yes"`)}</div></div></div>`;return;}
 if(c.store!==ceStore){c.store=ceStore;c.items={};}c.items[m[0]]=(c.items[m[0]]||0)+q;save();closeOverlay();storePage(ceStore);}
function cartPage(){ceView='cart';const c=cart(),s=STORES[c.store],list=cartList();if(!s||!list.length)return storePage(ceStore||'rose');
 const sum=cartSum(),bal=window.kpay?kpay.get():0,low=sum<s[5],poor=bal<sum,busy=!!active();
 render(`<div class="app-page ce-page"><header class="ce-top center">${B('ce-store-back',ic('back'),'class="ce-back" aria-label="뒤로"')}<h1>카트</h1><span class="ce-back"></span></header><div class="content ce-scroll ce-gray">
 <div class="ce-box"><p class="ce-addr2">${ic('pin')}<b>우리집</b></p><small class="ce-muted">문 앞에 두고 벨 눌러주세요</small></div>
 <div class="ce-box"><b class="ce-box-h">${esc(s[0])}</b>${list.map(([n,q,p])=>`<div class="ce-cart-row"><span><b>${esc(n)}</b><em>${won(p*q)}</em></span><div class="ce-stepper">${B('ce-c-step','−',`data-id="${esc(n)}|-1" aria-label="빼기"`)}<b>${q}</b>${B('ce-c-step','+',`data-id="${esc(n)}|1" aria-label="더하기"`)}</div></div>`).join('')}${B('ce-store-back','+ 메뉴 추가','class="ce-addmore"')}</div>
 <div class="ce-box"><b class="ce-box-h">결제수단</b><div class="ce-pay"><i class="kp-logo">pay</i><span><b>카카오페이 머니</b><small><span>잔액</span> ${won(bal)}</small></span></div></div>
 <div class="ce-box"><div class="ce-sum"><p><span>주문금액</span><span>${won(sum)}</span></p><p><span>배달비</span><span>0원</span></p><p class="tot"><b>총 결제금액</b><b>${won(sum)}</b></p></div></div>
 ${low?`<p class="ce-warn"><span>최소주문금액</span> ${won(s[5])}</p>`:poor?'<p class="ce-warn">카카오페이 머니 잔액이 부족합니다.</p>':busy?'<p class="ce-warn">진행 중인 주문이 있습니다.</p>':''}</div>
 ${B('ce-pay-go',`<b>${won(sum)}</b> <span>결제하기</span>`,`class="ce-paybtn" ${low||poor||busy?'disabled':''}`)}</div>`,'');}
function place(){const c=cart(),s=STORES[c.store],list=cartList(),sum=cartSum();if(!s||!list.length||sum<s[5]||active())return;if(!window.kpay||!kpay.spend(sum))return cartPage();
 state.ceActive={store:c.store,at:Date.now(),clock:storyMin(),day:(()=>{try{return ST().day||0;}catch(e){return 0;}})(),items:list,total:sum,said:0};state.ceCart={store:'',items:{}};save();statusPage();}
function finish(a,st){const o=[a.store,a.day,hmTxt(a.clock),a.items[0][0],a.items.map(([n,q,p])=>[n,q*p]),a.total,st,null];state.ceMine.unshift(o);ORDERS.unshift(o);state.ceActive=null;save();}
function statusPage(){ceView='status';const a=active();if(!a){ceView='';return orders();}const s=STORES[a.store],st=stepOf(a);
 render(`<div class="app-page ce-page"><header class="ce-top center">${B('ce-tab',ic('back'),'data-id="orders" class="ce-back" aria-label="뒤로"')}<h1>주문 현황</h1><span class="ce-back"></span></header><div class="content ce-scroll ce-gray">
 <div class="ce-box ce-status"><small>${st<3?'도착 예정':'배달 완료'}</small><h2>${hmTxt(a.clock+s[2]+5)}</h2><p>${STEP_NOTE[st]}</p>
 <ol class="ce-steps">${STEPS.map((t,i)=>`<li class="${i<st?'done':i===st?'on':''}"><i></i><span>${t}</span></li>`).join('')}</ol></div>
 ${st===2?`<div class="ce-box ce-rider"><i>🛵</i><span><b>배달파트너</b><small>안전하게 배달하고 있어요</small></span></div>`:''}
 <div class="ce-box"><b class="ce-box-h">${esc(s[0])}</b>${a.items.map(([n,q,p])=>`<div class="ce-sum"><p><span>${esc(n)}</span><span><em>${q}</em> · ${won(q*p)}</span></p></div>`).join('')}<div class="ce-sum"><p class="tot"><b>카카오페이 머니 결제</b><b>${won(a.total)}</b></p></div></div>
 ${st===0?B('ce-cancel','주문 취소','class="ce-outline wide"'):''}</div>${tabbar()}</div>`,'');}
/* the order moves on even while the app is closed: a notification at each step, and 배달 완료 files it under 과거 주문 내역 */
setInterval(()=>{const a=active();if(!a)return;const st=stepOf(a);if(st>(a.said||0)){a.said=st;const msg=['','가게에서 주문을 접수했어요. 맛있게 준비할게요!','배달파트너가 음식을 픽업했어요. 곧 도착해요!','배달이 완료되었어요. 맛있게 드세요!'][st];
  if(st===3)finish(a,'배달 완료');else save();setTimeout(()=>{try{if(typeof floodBanner==='function')floodBanner('eats','쿠팡이츠',msg);}catch(e){}},0);}
 if(typeof current!=='undefined'&&current==='eats'&&ceView==='status'&&O.hidden)statusPage();},2000);
eats=function(mode){({home,search,fav,orders,my}[mode]||home)();};
extraRoutes.eats=()=>eats(ceTab);
Object.assign(extraActions,{
 'ce-tab':k=>{ceView='';if(k==='search')ceQ='';({home,search,fav,orders,my}[k]||home)();},'ce-noop':()=>{},
 'ce-otab':k=>{ceOrdTab=k;orders();},'ce-receipt':receipt,'ce-profile':()=>{profile();},'ce-ptab':k=>{ceProfTab=k;profile();},
 'ce-photo-only':v=>{cePhotoOnly=v==='1';profile();},'ce-photo-only2':()=>{cePhotoOnly=!cePhotoOnly;myReviews();},'ce-myreviews':id=>myReviews(id),
 'ce-menu-open':i=>menuSheet(i),'ce-q-step':d=>menuSheet.set&&menuSheet.set(menuSheet.q()+Number(d)),'ce-add':i=>addToCart(i),'ce-add-force':i=>addToCart(i,true),
 'ce-cart':()=>cartPage(),'ce-store-back':()=>storePage(cart().store||ceStore||'rose'),'ce-pay-go':()=>place(),'ce-status':()=>statusPage(),
 'ce-c-step':v=>{const i=v.lastIndexOf('|'),n=v.slice(0,i),c=cart();c.items[n]=Math.max(0,(c.items[n]||0)+Number(v.slice(i+1)));if(!c.items[n])delete c.items[n];save();cartList().length?cartPage():storePage(c.store);},
 'ce-cancel':()=>{const a=active();if(!a||stepOf(a)>0)return statusPage();if(window.kpay)kpay.add(a.total);finish(a,'주문 취소');ceOrdTab='past';orders();},
 'ce-del':id=>{if(!REVIEWS[id])return;O.hidden=false;O.innerHTML=`<div class="ce-dlg-wrap"><div class="ce-dialog" role="alertdialog" aria-modal="true"><p>리뷰를 삭제하시겠습니까?</p><small>삭제한 리뷰는 복구할 수 없으며<br>같은 주문에 다시 작성할 수 없습니다.</small><div>${B('dismiss','취소','class="ce-dlg-no"')}${B('ce-del-ok','삭제',`data-id="${id}" class="ce-dlg-yes"`)}</div></div></div>`;},
 'ce-del-ok':id=>{if(!REVIEWS[id])return;if(!ceGone().includes(id))ceGone().push(id);save();closeOverlay();myReviews();const t=document.createElement('div');t.className='ce-toast';t.textContent='리뷰가 삭제되었습니다.';S.querySelector('.ce-page')?.append(t);setTimeout(()=>t.remove(),1800);},
 'ce-store':k=>{if(!STORES[k])return;/* ordering is still in testing (lab.js): others keep the old store search */if(window.TUS_LAB)return storePage(k);ceQ=STORES[k][0].split(' ')[0];search();},'ce-cat':n=>{ceQ=n.split('·')[0];search();},
 'ce-search-go':()=>{const v=$('#ce-q')?.value.trim();if(!v)return;ceQ=v;state.ceRecent=[v,...state.ceRecent.filter(x=>x!==v)].slice(0,8);save();search();},
 'ce-recent-go':t=>{ceQ=t;state.ceRecent=[t,...state.ceRecent.filter(x=>x!==t)].slice(0,8);save();search();},
 'ce-recent-del':t=>{state.ceRecent=state.ceRecent.filter(x=>x!==t);save();search();},'ce-recent-clear':()=>{state.ceRecent=[];save();search();},
 'eats-home':()=>home(),'eats-orders':()=>orders()});
})();
if(typeof I18N!=='undefined'){const T=[['리뷰를 삭제하시겠습니까?','レビューを削除しますか？','要删除评价吗？','Delete this review?'],
 ['삭제한 리뷰는 복구할 수 없으며','削除したレビューは復元できず、','删除的评价无法恢复，','A deleted review can’t be restored'],
 ['같은 주문에 다시 작성할 수 없습니다.','同じ注文に再度書くことはできません。','也不能为同一订单再次撰写。','or written again for the same order.'],
 ['리뷰가 삭제되었습니다.','レビューを削除しました。','评价已删除。','Review deleted.'],
 ['삭제한 리뷰는 다시 작성할 수 없습니다.','削除したレビューは再度書けません。','已删除的评价无法再次撰写。','A deleted review can’t be written again.'],
 ['작성한 리뷰가 없습니다.','書いたレビューはありません。','还没有撰写评价。','No reviews yet.']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}
 
if(typeof I18N!=='undefined'){const T=[['카트 보기','カートを見る','查看购物车','View cart'],['배달시간','配達時間','配送时间','Delivery time'],['배달비','配達料','配送费','Delivery fee'],['최소주문','最低注文','起送价','Minimum order'],['메뉴','メニュー','菜单','Menu'],['수량','数量','数量','Quantity'],['담기','追加','加入','Add'],
 ['같은 가게의 메뉴만 담을 수 있어요','同じお店のメニューだけ追加できます','只能加入同一家店的菜品','You can only add items from one store'],['카트에 담긴 다른 가게 메뉴를 비우고','カートの他店メニューを空にして','清空购物车里其他店的菜品','Empty the other store’s items from your cart'],['새로 담을까요?','新しく追加しますか？','再重新加入吗？','and add this instead?'],
 ['카트','カート','购物车','Cart'],['우리집','わが家','我家','Home'],['문 앞에 두고 벨 눌러주세요','ドアの前に置いてチャイムを鳴らしてください','放门口后按门铃','Leave at the door and ring the bell'],['+ 메뉴 추가','+ メニュー追加','+ 添加菜品','+ Add more'],['결제수단','支払い方法','支付方式','Payment method'],
 ['주문금액','注文金額','订单金额','Order total'],['총 결제금액','お支払い総額','支付总额','Total'],['최소주문금액','最低注文金額','起送金额','Minimum order'],['카카오페이 머니 잔액이 부족합니다.','カカオペイマネーの残高が足りません。','KakaoPay零钱余额不足。','Not enough KakaoPay Money.'],['진행 중인 주문이 있습니다.','進行中の注文があります。','有正在进行的订单。','You already have an order in progress.'],
 ['결제하기','支払う','支付','Pay'],['주문 현황','注文状況','订单状态','Order status'],['도착 예정','到着予定','预计送达','Arriving'],['주문 접수 중','注文受付中','正在接单','Order received'],['메뉴 준비 중','調理中','正在备餐','Preparing'],['배달 중','配達中','配送中','On the way'],['배달 완료','配達完了','已送达','Delivered'],
 ['가게에서 주문을 확인하고 있어요','お店が注文を確認しています','店家正在确认订单','The store is checking your order'],['가게에서 메뉴를 준비하고 있어요','お店がメニューを準備しています','店家正在准备菜品','The store is preparing your food'],['배달파트너가 음식을 가지고 출발했어요','配達パートナーが料理を持って出発しました','骑手已取餐出发','Your rider has picked up your food'],['문 앞에 두고 벨을 눌렀어요','ドアの前に置いてチャイムを鳴らしました','已放门口并按了门铃','Left at the door, bell rung'],
 ['배달파트너','配達パートナー','骑手','Rider'],['안전하게 배달하고 있어요','安全に配達しています','正在安全配送','Delivering safely'],['카카오페이 머니 결제','カカオペイマネー決済','KakaoPay零钱支付','Paid with KakaoPay Money'],['주문 현황 보기','注文状況を見る','查看订单状态','View order status'],['쿠팡이츠','クーパンイーツ','Coupang Eats','Coupang Eats'],
 ['가게에서 주문을 접수했어요. 맛있게 준비할게요!','お店が注文を受け付けました。おいしく作りますね！','店家已接单，马上为您准备！','The store accepted your order. Cooking it up now!'],['배달파트너가 음식을 픽업했어요. 곧 도착해요!','配達パートナーが料理を受け取りました。まもなく到着します！','骑手已取餐，马上送到！','Your rider picked up your food. Almost there!'],['배달이 완료되었어요. 맛있게 드세요!','配達が完了しました。召し上がれ！','已送达，请慢用！','Delivered. Enjoy your meal!'],
 ['치즈볼 5개','チーズボール5個','芝士球5个','Cheese balls (5)'],['굴보쌈 (2인)','牡蠣ポッサム（2人前）','生蚝菜包肉（2人份）','Oyster bossam (for 2)'],['굴전','牡蠣のチヂミ','生蚝煎饼','Oyster pancake'],['굴국밥','牡蠣クッパ','生蚝汤饭','Oyster rice soup'],['방어 모둠 小 (1~2인)','ブリ盛り合わせ 小（1〜2人前）','鰤鱼拼盘 小（1~2人份）','Yellowtail platter S (1–2)'],
 ['대방어 뱃살','大ブリの腹身','大鰤鱼腹肉','Large yellowtail belly'],['매운탕','メウンタン','辣鱼汤','Spicy fish stew'],['양념 치킨','ヤンニョムチキン','调味炸鸡','Yangnyeom chicken'],['감자튀김','フライドポテト','薯条','French fries'],['계란찜','茶碗蒸し風卵蒸し','鸡蛋羹','Steamed egg'],['쿨피스','クールピス','Coolpis饮料','Coolpis'],
 ['연어 반반 (생연어+숙성)','サーモンハーフ＆ハーフ（生＋熟成）','三文鱼双拼（生+熟成）','Salmon half & half (fresh + aged)'],['연어 덮밥','サーモン丼','三文鱼盖饭','Salmon rice bowl'],['연어 초밥 12p','サーモン寿司12貫','三文鱼寿司12个','Salmon sushi (12 pcs)'],
 ['치즈가 끝없이 늘어나는 시그니처','チーズがどこまでも伸びる看板メニュー','芝士拉丝不断的招牌','The signature with endlessly stretchy cheese'],['바삭한 기본 한 마리','サクサクの定番1羽','酥脆的经典一整只','A crispy whole classic'],['달콤 양념 닭꼬치 5개','甘いタレの焼き鳥5本','甜味酱烤鸡串5串','Sweet-glazed chicken skewers (5)'],
 ['통영 석화 20미 · 초장·레몬','統営産の殻付き牡蠣20個・酢コチュジャン・レモン','统营带壳生蚝20个・醋辣酱・柠檬','20 Tongyeong oysters · chili vinegar · lemon'],['보쌈 수육 + 생굴 + 김치','ポッサム＋生牡蠣＋キムチ','菜包肉+生蚝+泡菜','Boiled pork + fresh oysters + kimchi'],['대방어 뱃살·등살·사잣살','大ブリの腹身・背身・カマ','大鰤鱼腹肉・背肉・下巴肉','Yellowtail belly, back and collar'],
 ['얇은 튀김옷 한 마리','薄い衣の1羽','薄脆外皮一整只','A whole chicken in a thin crust'],['2~3인','2〜3人前','2~3人份','For 2–3'],['두툼한 생연어 400g','分厚い生サーモン400g','厚切生三文鱼400g','Thick-cut fresh salmon, 400 g'],['미안해...','ごめんね…','对不起……','I’m sorry...']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}
/* an ending waits for a 쿠팡이츠 delivery under way: a player's chicken was still on its way when the ending came. The ending starts
   once the order has been delivered (its last step, at 170 s) and a few seconds have passed, so the delivered notice comes first. */
(()=>{if(typeof seRunEnding!=='function')return;const run0=seRunEnding;
 seRunEnding=function(){const s=ST(),a=state.ceActive;if(!s.ending&&s.endingAt&&a&&a.at&&Date.now()<a.at+176000){if(s.endingAt<a.at+176000){s.endingAt=a.at+176000;save();}return;}return run0.apply(this,arguments);};})();
