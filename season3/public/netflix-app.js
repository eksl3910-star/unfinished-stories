

(()=>{
if(window.TUS_STORY!==2)return;
const NF_TITLES=[
  
 {id:'yj-vlog',t:'영재 브이로그',kind:'시리즈',tone:['#c9773f','#2a1a10'],tags:['브이로그','힐링','먹방'],year:2026,age:'ALL',info:'시즌 1개',orig:true,
  img:'assets/netflix/yj-vlog-poster.webp',wide:'assets/netflix/yj-vlog-wide.webp',
  desc:'TWS 영재가 직접 카메라를 켜고 찍은 하루들. 연습실 점심시간부터 공연장 가는 길, 숙소에서 먹는 떡볶이까지 꾸밈없이 담았다.',cast:'영재',
  eps:['연습실 점심시간','파프리카는 진지하게','바다 보고 공연장 가는 길','숙소 떡볶이, 그리고 리더 생일'],
  /* the videos come from R2 (/media/<id>.mp4, byte ranges so iPhone can seek); the local copies are the fallback */
  media:['yj-vlog-1','yj-vlog-2','yj-vlog-3','yj-vlog-4'],
  

  mediaV:[2],
  vids:['assets/netflix/yj-vlog-1.mp4','assets/netflix/yj-vlog-2.mp4','assets/netflix/yj-vlog-3.mp4','assets/netflix/yj-vlog-4.mp4'],
  thumbs:['assets/netflix/yj-vlog-ep1.webp','assets/netflix/yj-vlog-ep2.webp','assets/netflix/yj-vlog-ep3.webp','assets/netflix/yj-vlog-ep4.webp'],
  secs:[152,256,144,171]},
 {id:'season11',t:"폭싹 속았수다",kind:'시리즈',tone:["#e08a2e","#3a1a08"],tags:["감성적","가족","한국 드라마"],year:2025,age:'15',info:'시즌 1개',orig:true,
  desc:"1950년대 제주에서 태어난 요망진 반항아 애순과 그 곁을 묵묵히 지킨 관식. 네 계절에 걸쳐 펼쳐지는 두 사람의 평생.",cast:"아이유, 박보검, 문소리, 박해준",eps:Array.from({length:16},(_,i)=>'에피소드 '+(i+1))},
 {id:'night-rider',t:"오징어 게임",kind:'시리즈',tone:["#1d6b5c","#06100e"],tags:["긴장감 넘치는","서바이벌","스릴러"],year:2021,age:'19',info:'시즌 3개',orig:true,
  desc:"빚에 쫓기는 사람들이 거액의 상금을 걸고 어린 시절 놀이에 목숨을 건다. 탈락은 곧 죽음이다.",cast:"이정재, 박해수, 정호연",eps:Array.from({length:9},(_,i)=>'에피소드 '+(i+1))},
 {id:'hangang',t:"살인자ㅇ난감",kind:'시리즈',tone:["#5b2c2c","#120808"],tags:["범죄","블랙코미디"],year:2024,age:'19',info:'시즌 1개',orig:true,
  desc:"우연히 사람을 죽인 평범한 대학생. 그런데 죽은 사람이 알고 보니 연쇄살인범이었다. 그를 쫓는 형사는 점점 그에게 다가온다.",cast:"최우식, 손석구, 이희준",eps:Array.from({length:8},(_,i)=>'에피소드 '+(i+1))},
 {id:'alien-class',t:"케이팝 데몬 헌터스",kind:'영화',tone:["#7b3fd0","#160a2a"],tags:["애니메이션","음악","액션"],year:2025,age:'ALL',info:'1시간 40분',orig:true,
  desc:"무대 위에선 월드 스타, 무대 밖에선 악령 사냥꾼. 걸그룹 헌트릭스가 노래로 세상을 지킨다.",cast:""},
 {id:'clumsy',t:"웬즈데이",kind:'시리즈',tone:["#3a3a46","#0b0b10"],tags:["미스터리","다크 코미디","하이틴"],year:2022,age:'15',info:'시즌 2개',orig:true,
  desc:"괴짜들만 모인 네버모어 학교에 전학 온 웬즈데이 아담스. 학교 주변의 연쇄 살인 사건을 직접 파헤치기 시작한다.",cast:"제나 오르테가, 엠마 마이어스, 그웬돌린 크리스티",eps:Array.from({length:8},(_,i)=>'에피소드 '+(i+1))},
 {id:'salt-flower',t:"20세기 소녀",kind:'영화',tone:["#d79db0","#3a1622"],tags:["청춘","로맨스","레트로"],year:2022,age:'12',info:'1시간 59분',orig:true,
  desc:"1999년, 단짝의 첫사랑을 대신 관찰해 주기로 한 보라. 그러다 정작 자기가 첫사랑에 빠져 버린다.",cast:"김유정, 변우석, 박정우, 노윤서"},
 {id:'last-stop',t:"길복순",kind:'영화',tone:["#7a1d24","#14060a"],tags:["액션","범죄"],year:2023,age:'19',info:'2시간 17분',orig:true,
  desc:"업계 최고의 킬러이자 사춘기 딸을 둔 싱글맘 길복순. 회사와의 재계약을 앞두고 일과 육아 사이에서 피할 수 없는 승부를 하게 된다.",cast:"전도연, 설경구, 김시아"},
 {id:'osaka',t:"솔로지옥",kind:'시리즈',tone:["#2f8fb5","#08202b"],tags:["리얼리티","연애"],year:2021,age:'15',info:'시즌 4개',orig:true,
  desc:"커플이 되어야만 섬을 떠날 수 있다. 무인도 '지옥도'에 모인 솔로들의 연애 리얼리티.",cast:"홍진경, 한해, 이다희, 규현",eps:Array.from({length:8},(_,i)=>'에피소드 '+(i+1))},
 {id:'fire-chef',t:"흑백요리사: 요리 계급 전쟁",kind:'시리즈',tone:["#2b2b2b","#d8d8d8"],tags:["경연","리얼리티","요리"],year:2024,age:'15',info:'시즌 2개',orig:true,
  desc:"이름을 걸고 싸우는 백수저 셰프들과 이름 대신 별명으로 도전하는 흑수저 요리사들. 계급을 뒤집기 위한 요리 대결.",cast:"백종원, 안성재",eps:Array.from({length:12},(_,i)=>'에피소드 '+(i+1))},
 {id:'yeonnam',t:"이상한 변호사 우영우",kind:'시리즈',tone:["#3b8ccf","#0c1f30"],tags:["휴먼","법정","따뜻한"],year:2022,age:'15',info:'시즌 1개',
  desc:"천재적인 두뇌와 자폐 스펙트럼을 함께 가진 신입 변호사 우영우. 대형 로펌에서 하나씩 사건을 맡으며 자기만의 방식으로 성장한다.",cast:"박은빈, 강태오, 강기영",eps:Array.from({length:16},(_,i)=>'에피소드 '+(i+1))},
 {id:'deep-sea',t:"우리의 지구",kind:'시리즈',tone:["#1f6f8b","#04141a"],tags:["다큐멘터리","자연"],year:2019,age:'ALL',info:'리미티드 시리즈',orig:true,
  desc:"얼어붙은 극지방부터 깊은 바닷속까지, 지구 곳곳의 야생 동물과 그들이 기대어 사는 자연을 담은 다큐멘터리.",cast:"데이비드 애튼버러 (내레이션)",eps:Array.from({length:8},(_,i)=>'에피소드 '+(i+1))},
 {id:'ghost-corp',t:"더 글로리",kind:'시리즈',tone:["#4a4a52","#0e0e12"],tags:["복수극","스릴러","한국 드라마"],year:2022,age:'19',info:'시즌 1개',orig:true,
  desc:"학창 시절 끔찍한 폭력을 당한 동은. 그 뒤로 평생을 바쳐 설계한 복수가 마침내 시작된다.",cast:"송혜교, 이도현, 임지연",eps:Array.from({length:16},(_,i)=>'에피소드 '+(i+1))},
 {id:'black-umbrella',t:"콜",kind:'영화',tone:["#3b4a3a","#0a0f0a"],tags:["스릴러","오싹한"],year:2020,age:'15',info:'1시간 52분',orig:true,
  desc:"오래된 집의 낡은 전화기로 걸려 온 한 통의 전화. 서로 다른 시간에 사는 두 여자가 연결되면서 운명이 뒤틀리기 시작한다.",cast:"박신혜, 전종서"},
 {id:'playlist',t:"너의 시간 속으로",kind:'시리즈',tone:["#a35a7a","#200d17"],tags:["타임슬립","로맨스","미스터리"],year:2023,age:'15',info:'시즌 1개',orig:true,
  desc:"세상을 떠난 연인을 그리워하던 준희. 어느 날 한 곡의 노래를 따라 1998년, 낯선 사람의 몸으로 깨어난다.",cast:"안효섭, 전여빈, 강훈",eps:Array.from({length:12},(_,i)=>'에피소드 '+(i+1))},
];


NF_TITLES.push(
 {id:'kkul-alba',t:'꿀알바',kind:'시리즈',tone:['#226b70','#071618'],tags:['호러','미스터리','한국 드라마'],year:2026,age:'19',info:'리미티드 시리즈',orig:true,
  desc:'빚에 몰린 청년 혁준이 시급을 몇십 배나 준다는 정체불명의 인력사무소를 찾아간다. 하룻밤 버티면 끝나는 알바라는데, 퇴근길이 점점 멀어진다.',cast:'이재욱, 고민시, 김민하',eps:Array.from({length:8},(_,i)=>(i+1)+'화')},
 {id:'doctor-x',t:'닥터X: 하얀 마피아의 시대',kind:'시리즈',tone:['#8a1010','#1a0505'],tags:['메디컬','드라마'],year:2026,age:'15',info:'리미티드 시리즈',
  desc:'파벌과 체면이 먼저인 대학병원에 계약직 외과의가 들어온다. 아무도 손대지 않는 수술만 골라 맡는 그녀 때문에 병원이 시끄러워진다.',cast:'김지원, 이정은, 손현주',eps:Array.from({length:10},(_,i)=>(i+1)+'화')},
 {id:'100-days',t:'100일의 거짓말',kind:'시리즈',tone:['#8a4a2a','#1a1210'],tags:['시대극','로맨스','첩보'],year:2026,age:'15',info:'리미티드 시리즈',
  desc:'1930년대 경성, 손이 제일 빠른 소매치기가 총독부에 숨어들어 문서를 빼내는 일을 맡는다. 그런데 하필 표적의 아들에게 마음이 간다.',cast:'김유정, 박진영, 김현주',eps:Array.from({length:10},(_,i)=>(i+1)+'화')},
 {id:'i-am-solo',t:'나는 솔로',kind:'시리즈',tone:['#6b7a3a','#16180c'],tags:['리얼리티','연애'],year:2026,age:'15',info:'파트 10개',
  desc:'결혼할 사람을 진지하게 찾는 솔로 남녀들이 며칠 동안 한곳에 모여 산다. 첫인상 선택부터 마지막 고백까지, 꾸밈없는 연애 리얼리티.',cast:'데프콘, 송해나, 이이경',eps:Array.from({length:10},(_,i)=>(i+1)+'화')},
 {id:'love-school',t:'연애기숙학교 돌싱N모솔',kind:'시리즈',tone:['#1f4a44','#081412'],tags:['리얼리티','연애','예능'],year:2026,age:'15',info:'시즌 2개',
  desc:'한 번 이혼을 겪어 본 사람과 연애를 한 번도 못 해 본 사람이 같은 기숙학교에 입학한다. 서툰 플러팅이 오가는 연애 수업.',cast:'채정안, 김풍, 넉살',eps:Array.from({length:8},(_,i)=>(i+1)+'화')},
 {id:'dice-tour',t:'지구마불 세계여행',kind:'시리즈',tone:['#8a1a1a','#160606'],tags:['여행','예능'],year:2026,age:'15',info:'시즌 4개',
  desc:'여행 크리에이터들이 주사위를 굴려 나온 나라로 떠난다. 어디로 갈지는 주사위만 안다. 이번 시즌도 주사위 한 번에 일정이 뒤집힌다.',cast:'노홍철, 규현, 빠니보틀',eps:Array.from({length:10},(_,i)=>(i+1)+'화')},
 {id:'our-ballad',t:'우리들의 발라드',kind:'시리즈',tone:['#575c70','#14151b'],tags:['음악','오디션'],year:2026,age:'12',info:'시즌 2개',
  desc:'노래가 좋아서 무대에 선 참가자들이 오래된 발라드를 자기 목소리로 다시 부른다. 심사위원과 관객이 함께 고르는 발라드 오디션.',cast:'정재형, 차태현, 전현무',eps:Array.from({length:10},(_,i)=>(i+1)+'화')},
 {id:'coach-kim',t:'신인감독 김연경',kind:'시리즈',tone:['#b5452a','#1a0a06'],tags:['스포츠','예능'],year:2026,age:'15',info:'시즌 2개',
  desc:'코트를 떠난 배구 레전드 김연경이 이번엔 감독으로 돌아왔다. 처음부터 팀을 꾸리고 선수들과 함께 첫 승을 향해 간다.',cast:'김연경',eps:Array.from({length:12},(_,i)=>(i+1)+'화')},
 {id:'contract-marriage',t:'계약결혼',kind:'시리즈',tone:['#d98a8a','#2a1414'],tags:['리얼리티','연애','결혼'],year:2026,age:'15',info:'시즌 1개',
  desc:'결혼을 진지하게 생각하는 싱글들이 계약서에 도장을 찍고 진짜 부부처럼 함께 산다. 계약 기간이 끝나면 두 사람의 선택은?',cast:'안정환, 효연, 이채영',eps:Array.from({length:24},(_,i)=>(i+1)+'화')},
 {id:'jia-jin-chai',t:'가금채',kind:'시리즈',tone:['#4a3a2a','#120e0a'],tags:['사극','로맨스','중국 드라마'],year:2026,age:'19',info:'시즌 1개',
  desc:'평범하게 살던 아추는 얼굴이 꼭 닮은 상속녀를 대신해 병든 귀족 집안으로 시집간다. 들키면 끝나는 위험한 대역 생활이 시작된다.',cast:'톈시웨이, 옌안, 왕이난',eps:Array.from({length:30},(_,i)=>(i+1)+'화')});




for(const x of NF_TITLES)if(!x.img)x.img='assets/netflix/poster-'+x.id+'.webp'+(x.year===2026?'?v=2':'');
/* this week's titles: their landscape art (search, the title page, the new-arrivals card) and the label the app puts on the poster;
   꿀알바 also has a hero picture without lettering */
{const L={'kkul-alba':'최신 등록','doctor-x':'새로운 에피소드|지금 시청하기','100-days':'새로운 에피소드|지금 시청하기','i-am-solo':'새로운 에피소드',
 'love-school':'새로운 시즌','dice-tour':'새로운 시즌','our-ballad':'새로운 시즌','coach-kim':'새로운 시즌','contract-marriage':'새로운 에피소드','jia-jin-chai':'새로운 에피소드'};
 for(const [id,b] of Object.entries(L)){const x=NF_TITLES.find(t=>t.id===id);if(x){x.badge=b;x.wide='assets/netflix/wide-'+id+'.webp';}}
 const k=NF_TITLES.find(t=>t.id==='kkul-alba');if(k)k.hero='assets/netflix/hero-kkul-alba.webp';}
const NF_CONTINUE=[['season11',4,.62],['fire-chef',2,.3],['yeonnam',7,.85],['night-rider',0,.12]];
const NF_TOP10=['kkul-alba','doctor-x','100-days','i-am-solo','love-school','dice-tour','our-ballad','coach-kim','contract-marriage','jia-jin-chai'];
const NF_ROWS=[['넷플릭스에서 인기 있는 콘텐츠',['yj-vlog','night-rider','ghost-corp','fire-chef','alien-class','season11','clumsy']],['감성 로맨스',['season11','salt-flower','playlist','yeonnam']],['오늘 뭐 볼까요? 짧고 가볍게',['osaka','fire-chef','alien-class','deep-sea']],['숨 막히는 스릴러',['night-rider','hangang','last-stop','black-umbrella','ghost-corp']]];
const NF_NEW=[[5,'osaka','시즌 5'],[9,'fire-chef','시즌 3'],[14,'clumsy','시즌 3'],[21,'deep-sea','시즌 3']];
const nfS=()=>state.nf||(state.nf={list:['salt-flower','last-stop'],rated:{},remind:[]});
const nf={profile:'',tab:'home',chip:'',from:'',launched:false,timer:0};
const T=id=>NF_TITLES.find(x=>x.id===id);


const nfWatch=()=>{const s=nfS();return s.watch||(s.watch={});};
const cwOf=id=>{const w=nfWatch()[id];if(w&&!w.done&&T(id)?.vids)return [id,w.ep,w.d?Math.min(.98,w.t/w.d):0];return NF_CONTINUE.find(c=>c[0]===id);};
const contList=()=>{const w=nfWatch(),mine=Object.keys(w).filter(id=>T(id)?.vids&&!w[id].done).sort((a,b)=>w[b].at-w[a].at).map(cwOf);return [...mine,...NF_CONTINUE.filter(c=>!mine.some(m=>m[0]===c[0]))];};
const I={
 cast:'<path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="M3 12a8 8 0 0 1 8 8M3 16a4 4 0 0 1 4 4"/><circle cx="3.5" cy="19.5" r=".6" fill="currentColor"/>',
 down:'<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.6-4.6"/>',
 home:'<path d="M4 10.5 12 4l8 6.5V20h-5.5v-6h-5v6H4Z"/>',
 homeOn:'<path d="M4 10.5 12 4l8 6.5V20h-5.5v-6h-5v6H4Z" fill="currentColor"/>',
 hot:'<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M7 4h10"/><path d="m10.5 10.5 4 2.5-4 2.5Z" fill="currentColor"/>',
 play:'<path d="M7 4.5v15l12.5-7.5Z" fill="currentColor" stroke="none"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',
 check:'<path d="m4.5 12.5 5 5 10-11"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/>',
 more:'<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 back:'<path d="m15 5-7 7 7 7"/>',
 chev:'<path d="m6 9 6 6 6-6"/>',
 thumb:'<path d="M7 11v9H4v-9Zm0 0 4-7a2 2 0 0 1 3 2l-1 4h5.5a2 2 0 0 1 2 2.4l-1.3 6A2 2 0 0 1 17.2 20H7"/>',
 share:'<path d="M12 15V4m-4.5 4.5L12 4l4.5 4.5"/><path d="M6 12H5v8h14v-8h-1"/>',
 bell:'<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 15 6 10Z"/><path d="M10 19.5a2 2 0 0 0 4 0"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 pencil:'<path d="M4 20h4L19 9l-4-4L4 16Z"/><path d="m13.5 6.5 4 4"/>',
 pause:'<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/>',
 r10:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/><text x="12.2" y="15.4" font-size="6.4" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">10</text>',
 f10:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9"/><path d="M19.5 4.5V9H15"/><text x="11.8" y="15.4" font-size="6.4" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">10</text>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 speed:'<path d="M4 16a8 8 0 1 1 16 0"/><path d="m12 16 4-5"/>',
 eps:'<rect x="3" y="6" width="14" height="12" rx="1.5"/><path d="M20 8v9a2 2 0 0 1-2 2H7"/>',
 sub:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 13h4M13 13h4M7 16h10"/>',
 next:'<path d="M5 5v14l10-7Z" fill="currentColor" stroke="none"/><path d="M18 5v14"/>'};
/* the chip's solid ▼ and the muted-speaker mark on the new-arrivals card */
I.tri='<path d="M6.5 9.5h11L12 15.5Z" fill="currentColor" stroke="none"/>';I.mute='<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" fill="currentColor"/><path d="m16 9.5 5 5m0-5-5 5"/>';
const g=(n,cls='')=>`<svg class="nf-ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
/* the N: two dark bars and the bright ribbon over them */
const N_MARK=(cls='')=>`<svg class="nf-n ${cls}" viewBox="0 0 100 180" aria-hidden="true"><path d="M0 0h29v180H0Z" fill="#b1060f"/><path d="M71 0h29v180H71Z" fill="#b1060f"/><path d="M0 0h29l71 180H71Z" fill="#e50914"/></svg>`;
const N_SMALL='<svg class="nf-n-sm" viewBox="0 0 100 180" aria-hidden="true"><path d="M0 0h29v180H0ZM71 0h29v180H71Z" fill="#b1060f"/><path d="M0 0h29l71 180H71Z" fill="#e50914"/></svg>';
const PROFILE_TONES={me:'#2a72e5',kids:'',jh:'#f2c14e'};
const myName=()=>String(state.name||'나').trim()||'나';


const S2NF=window.TUS_STORY===2;
const jhName=()=>{try{return String(window.TUS_CAST?.name?.('hwan')||'').trim()||'정환';}catch(e){return '정환';}};
const myNick=()=>String(nfS().myNick||'').trim()||myName();
const nfNorm=v=>String(v||'').replace(/\s+/g,' ').trim();
const nfSy=day=>{try{return (ST().log?.sy||[]).filter(l=>l&&l.day===day&&typeof l.text==='string');}catch(e){return [];}};
 
const nfFrom=(list,open)=>{let i=-1;list.forEach((l,k)=>{if(l.who==='them'&&nfNorm(l.text).includes(open))i=k;});return i<0?null:list.slice(i);};
const nfMine=list=>list.filter(l=>l.who==='me').map(l=>nfNorm(l.text));
function jhNick(){
 let s,sv;try{s=ST();sv=s.s||{};}catch(e){return jhName();}
 const d=s.day||0,cheat=sv.S2_TRUTH==='cheat',plain=jhName();
 if(d<2||!sv.S2_TRUTH)return plain;
  
 let n=plain;const day1=nfSy(1);
 if(cheat){const seg=nfFrom(day1,'예시 문장 85');if(seg){const m=nfMine(seg);
  n=m.some(x=>x.includes('예시 문장 86'))?'예시 문장 70':m.some(x=>x.includes('예시 문장 87'))?'예시 문장 71':seg[seg.length-1].who==='them'?'예시 문장 72':'예시 문장 73';}}
 else{const seg=nfFrom(day1,'예시 문장 88');if(seg){const m=nfMine(seg),last=m[m.length-1]||'';
  n=m.some(x=>x.includes('예시 문장 89'))?'예시 문장 74':m.some(x=>x.includes('예시 문장 90'))?'예시 문장 75':m.includes('예시 문장 91')?'예시 문장 76'
    
   :/^(알았어|괜찮아|안 미안해해도 돼|응)/.test(last)?'예시 문장 77':'예시 문장 78';}}
 if(d<3)return n;
 /* 11/6 0시: 11/5 — 바람: 전 애인 고백과 이별 통보 / 가족·잘린 사진: S2-SY-04 */
 const day2=nfSy(2),m2=nfMine(day2);
 if(cheat)n=m2.some(x=>x.includes('예시 문장 92'))?'예시 문장 79':plain;
 else if(sv.S2_BREAKUP||m2.some(x=>x.includes('예시 문장 93')))n=plain;
 else if(m2.some(x=>x.includes('예시 문장 94')))n='진짜야믿어줘';
 else if(m2.some(x=>x.includes('예시 문장 95')))n='준비되면말해줘';
 else if(m2.some(x=>x.includes('예시 문장 96')||x.includes('예시 문장 97')))n='예시 문장 80';
 else if(day2.length)n=day2[day2.length-1].who==='them'?'예시 문장 81':'예시 문장 82';
 if(d<4)return n;
 /* 11/7 0시 (생일) */
 if(cheat)return sv.S2_X_EXPOSE_AT?'예시 문장 83':plain;
 if(sv.S2_BREAKUP||n===plain)return plain;
 return nfMine(nfSy(3)).some(x=>x.includes('예시 문장 98'))?'생일인데한마디만':'예시 문장 84';}
const profiles=()=>S2NF?[{id:'jh',name:jhNick()},{id:'me',name:myNick()}]:[{id:'me',name:myName()},{id:'kids',name:'키즈'}];
const face=(id,cls='')=>id==='kids'?`<span class="nf-pf kids ${cls}"><b>키즈</b></span>`:`<span class="nf-pf ${cls}" style="--pf:${PROFILE_TONES[id]||'#2a72e5'}"><i></i><i></i><u></u></span>`;
/* poster: the image if there is one, otherwise the title on its colours */


const top10=x=>NF_TOP10.includes(x.id);
const badges=x=>`${top10(x)?'<i class="nf-b10"><small>TOP</small>10</i>':''}${x.badge?`<span class="nf-blab">${x.badge.split('|').map((t,i)=>`<b${i?' class="w"':''}>${esc(t)}</b>`).join('')}</span>`:''}`;
const poster=(x,cls='')=>{const hero=cls.includes('hero');return `<span class="nf-poster ${cls}" style="--a:${x.tone[0]};--b:${x.tone[1]}">${x.img?`<img src="${esc(cls.includes('wide')&&x.wide||x.img)}" alt="">`:`<em>${esc(x.t)}</em>`}${x.orig&&(hero||!top10(x))?N_SMALL:''}${hero?'':badges(x)}</span>`;};
const tile=(id,extra='')=>{const x=T(id);return x?B('nf-title',poster(x)+extra,`class="nf-tile" data-id="${id}" aria-label="${esc(x.t)}"`):'';};
const still=fn=>{const p=spatialAction;spatialAction='ig-tab';try{fn();}finally{spatialAction=p;}};
const enter=(kind='fade')=>{const r=S.firstElementChild;if(!r||!r.animate||spatialReduced())return;r.animate(kind==='up'?[{transform:'translate3d(0,100%,0)'},{transform:'none'}]:[{opacity:0},{opacity:1}],{duration:kind==='up'?380:260,easing:'cubic-bezier(.22,.75,.2,1)'});};


const tabbar=on=>`<nav class="nf-tabbar">${[['home','홈'],['search','검색'],['me','나의 넷플릭스']].map(([k,l])=>B('nf-tab',(k==='me'?face(nf.profile||'me','xs'):g(k==='home'&&on==='home'?'homeOn':k))+`<small>${l}</small>`,`data-id="${k}" class="${on===k?'on':''}" aria-label="${l}"`)).join('')}</nav>`;
const page=(cls,body,on,mode='white',st='')=>{current='netflix';clearTimeout(nf.timer);nf.timer=0;render(`<div class="app-page nf-app ${cls}"${st?` style="${st}"`:''}>${body}${on?tabbar(on):''}</div>`,mode);};

/* 1. launch screen */


function splash(){page('nf-splash',`<div class="nf-wm" aria-label="Netflix">${'NETFLIX'.split('').map((c,i)=>`<b style="--i:${i}">${c}</b>`).join('')}<i class="nf-wm-cover"></i></div><i class="nf-wm-spin"></i>`,'');nf.launched=true;
 

 const wm=S.querySelector('.nf-wm'),cv=S.querySelector('.nf-wm-cover');
 if(wm&&cv&&wm.animate&&!spatialReduced()){/* layout widths: the on-screen size is still shrunken while the app opens from its icon (that left only the N showing) */
  const W=wm.offsetWidth,V0=wm.firstElementChild.offsetWidth,o={duration:1050,delay:420,easing:'cubic-bezier(.42,0,.28,1)',fill:'both'};
  wm.animate([{transform:`translate3d(${(W-V0)/2}px,0,0)`},{transform:'translate3d(0,0,0)'}],o);
  if(!W||!V0)cv.remove();else{cv.animate([{transform:`translate3d(${V0}px,0,0)`},{transform:`translate3d(${W+2}px,0,0)`}],o).finished.then(()=>cv.remove(),()=>cv.remove());
  /* the whole word always ends up shown, whatever happened to the animation */
  setTimeout(()=>cv.remove(),1700);}}
 else cv?.remove();
 nf.timer=setTimeout(()=>{S.querySelector('.nf-splash')?.classList.add('dim');nf.timer=setTimeout(()=>{nf.timer=0;if(current!=='netflix'||!S.querySelector('.nf-splash'))return;still(profilePicker);enter();},420);},2050);}
/* 2. who's watching */
function profilePicker(){nf.profile='';const ed=S2NF&&nf.editing;if(S2NF){const s=nfS(),n=jhNick();if(s.jhSeen!==n){s.jhSeen=n;save();}}
  
 const cell=p=>ed?(p.id==='me'?B('nf-edit-me',face(p.id)+'<span class="nf-pf-pen">'+g('pencil')+'</span>'+`<small>${esc(p.name)}</small>`,'class="nf-pf-cell nf-pf-editable" aria-label="프로필 편집"'):`<span class="nf-pf-cell nf-pf-locked">${face(p.id)}<small>${esc(p.name)}</small></span>`)
  :B('nf-pick',face(p.id)+`<small>${esc(p.name)}</small>`,`data-id="${p.id}" class="nf-pf-cell"`);
 page('nf-profiles'+(ed?' nf-pf-editing':''),`<header class="nf-pf-top"><span></span>${N_MARK('wordmark-n')}${ed?B('nf-edit-done','<span>완료</span>','class="nf-edit nf-edit-done" aria-label="완료"'):B(S2NF?'nf-edit-start':'nf-noop',g('pencil')+'<span>편집</span>','class="nf-edit" aria-label="프로필 편집"')}</header>
 <div class="nf-pf-body"><h2>${ed?'프로필 관리':'시청할 프로필을 선택하세요.'}</h2><div class="nf-pf-grid">${profiles().map(cell).join('')}${ed?'':B('nf-noop','<span class="nf-pf add">'+g('plus')+'</span><small>프로필 추가</small>','class="nf-pf-cell"')}</div></div>`,'');}
/* story 2: her profile name, typed freely (it never changes the story) */
function nameEditor(){const v=myNick();page('nf-profiles nf-name-edit',`<header class="nf-pf-top nf-ne-top">${B('nf-ne-cancel','<span>취소</span>','class="nf-edit" aria-label="취소"')}<b>프로필 편집</b>${B('nf-ne-save','<span>저장</span>','class="nf-edit nf-ne-save" aria-label="저장"')}</header>
 <div class="nf-pf-body nf-ne-body">${face('me','lg')}<label class="nf-ne-field" aria-label="프로필 이름"><input id="nf-ne-input" maxlength="20" value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" data-i18n-user></label></div>`,'');
 const i=S.querySelector('#nf-ne-input');if(i){i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();extraActions['nf-ne-save']();}});}}


function pick(id,el){if(nf.timer||S.querySelector('.nf-picking'))return;const root=S.querySelector('.nf-profiles');if(!root)return;root.classList.add('nf-picking');
 const cell=el?.closest('.nf-pf-cell'),box=cell?.querySelector('.nf-pf'),r=box?.getBoundingClientRect(),rr=root.getBoundingClientRect(),still_=spatialReduced();
 let to=null;
 if(box&&r&&box.animate&&!still_){const k=Math.min(1.6,rr.width*.42/r.width),dx=rr.left+rr.width/2-(r.left+r.width/2),dy=rr.top+rr.height*.42-(r.top+r.height/2);cell.classList.add('chosen');
  const T=s=>`translate(${dx}px,${dy}px) scale(${s})`;
  box.animate([{transform:'none'},{transform:T(k),offset:.36},{transform:T(k*1.15),offset:.52},{transform:T(k),offset:.68},{transform:T(k*.97)}],{duration:1150,easing:'cubic-bezier(.3,.7,.25,1)',fill:'forwards'});
  to={x:rr.left+rr.width/2,y:rr.top+rr.height*.42,w:r.width*k*.97};}
 const sp=document.createElement('i');sp.className='nf-spinner nf-pick-spin';root.append(sp);
 nf.timer=setTimeout(()=>{nf.timer=0;if(current!=='netflix')return;nf.profile=id;nf.tab='home';
  const ghost=to&&box?box.cloneNode(true):null;still(id==='kids'?kidsHome:homeView);enter();
  /* the picture flies down into the tab bar's 나의 넷플릭스 */
  const dest=S.querySelector('.nf-tabbar [data-id="me"] .nf-pf');if(!ghost||!dest||!ghost.animate)return;const sr=S.getBoundingClientRect(),d=dest.getBoundingClientRect();
  ghost.className+=' nf-pf-fly';Object.assign(ghost.style,{left:(to.x-sr.left-to.w/2)+'px',top:(to.y-sr.top-to.w/2)+'px',width:to.w+'px',height:to.w+'px'});S.append(ghost);dest.style.opacity='0';
  ghost.animate([{transform:'none',opacity:1},{transform:`translate(${d.left+d.width/2-to.x}px,${d.top+d.height/2-to.y}px) scale(${d.width/to.w})`,opacity:1}],{duration:520,easing:'cubic-bezier(.5,0,.25,1)',fill:'forwards'}).finished.finally(()=>{ghost.remove();dest.style.opacity='';});
  /* never left floating (an animation can stall while the page is in the background) */
  setTimeout(()=>{ghost.remove();dest.style.opacity='';},900);},1250);}
/* 3. home */


const NF_BELL=3;
function header(title,right=true,logo=true){return `<header class="nf-top">${logo?N_MARK('nf-top-n'):''}<h1>${esc(title)}</h1>${right?`<span class="nf-top-ic">${B('nf-noop',g('cast'),'aria-label="화면 전송"')}${B('nf-tab',g('down'),'data-id="me" aria-label="저장한 콘텐츠"')}${B('nf-noop',g('bell')+`<i class="nf-badge">${NF_BELL}</i>`,'class="nf-bell" aria-label="알림"')}</span>`:''}</header>`;}
function chips(){const c=nf.chip;return `<div class="nf-chips">${c?B('nf-chip',g('close'),'data-id="" class="nf-chip x" aria-label="전체"'):''}${['시리즈','영화'].filter(x=>!c||x===c).map(x=>B('nf-chip',x,`data-id="${x}" class="nf-chip ${x===c?'on':''}"`)).join('')}${c?'':B('nf-hot','NEW & HOT','class="nf-chip nf-chip-hot"')}${B('nf-noop','카테고리'+g('tri'),'class="nf-chip"')}</div>`;}
/* the hero card: a picture without lettering gets the title written on it; a poster that has its own title is shown whole */
function heroCard(x){const s=nfS(),inList=s.list.includes(x.id),own=!!x.hero;
 return `<div class="nf-hero${own?' own':''}">${B('nf-title',(own?`<span class="nf-poster hero" style="--a:${x.tone[0]};--b:${x.tone[1]}"><img src="${esc(x.hero)}" alt="">${x.orig?N_SMALL:''}</span><strong class="nf-hero-t">${esc(x.t)}</strong>`:poster(x,'hero')),`data-id="${x.id}" class="nf-hero-art"`)}
 <div class="nf-hero-foot"><span class="nf-hero-tags">${x.tags.map(esc).join('<i>·</i>')}</span>${B('nf-play',g('play','fill')+(x.kind==='영화'?'영화 재생':'시리즈 재생'),`data-id="${x.id}" class="nf-btn white pill"`)}${B('nf-list',g(inList?'check':'plus')+'내가 찜한 리스트',`data-id="${x.id}" class="nf-btn gray pill"`)}</div></div>`;}
/* new on Netflix: one wide card under Top 10 (the app plays a muted preview there; here it is the still) */
function newCard(id){const x=T(id);if(!x)return '';return `<section class="nf-row nf-newcard"><h3>넷플릭스에 새로 올라온 콘텐츠</h3>${B('nf-title',`<span class="nf-nc-art"><img src="${esc(x.wide||x.img)}" alt="">${x.orig?N_SMALL:''}<span class="nf-nc-mute">${g('mute')}</span></span><b>${esc(x.t)}</b><small>${esc(x.kind==='영화'?'영화':(x.tags.includes('예시 문장 99')?'리얼리티 시리즈':'시리즈'))} • ${esc(x.info)} • <i class="nf-age a${esc(x.age)}">${esc(x.age)}</i></small>`,`data-id="${id}" class="nf-nc"`)}</section>`;}
function homeView(){nf.tab='home';const s=nfS(),c=nf.chip,ok=id=>!c||T(id)?.kind===c,hero=T(c==='영화'?'last-stop':NF_TOP10[0]);
 const cont=contList().filter(([id])=>ok(id)),top=NF_TOP10.filter(ok);
 page('nf-home',`<div class="content nf-scroll">${header(c||'홈')}${chips()}
 ${heroCard(hero)}
 ${cont.length?`<section class="nf-row"><h3>${esc(myName())}님이 시청 중인 콘텐츠</h3><div class="nf-rail">${cont.map(([id,ep,p])=>{const x=T(id);return `<span class="nf-cw">${B('nf-play',poster(x)+`<span class="nf-cw-play">${g('play')}</span><span class="nf-cw-bar"><i style="width:${Math.round(p*100)}%"></i></span>`,`data-id="${id}" class="nf-cw-art" aria-label="${esc(x.t)} 이어서 보기"`)}<span class="nf-cw-foot">${B('nf-title',g('info'),`data-id="${id}" aria-label="상세 정보"`)}<small>${x.eps?esc('S1:E'+(ep+1)):''}</small>${B('nf-more',g('more'),`data-id="${id}" aria-label="더보기"`)}</span></span>`;}).join('')}</div></section>`:''}
 ${top.length?`<section class="nf-row"><h3>오늘 대한민국의 TOP 10 ${c==='영화'?'영화':'시리즈'}</h3><div class="nf-rail nf-top10">${top.map((id,i)=>`<span class="nf-rank"><b>${i+1}</b>${tile(id)}</span>`).join('')}</div></section>`:''}
 ${c==='영화'?'':newCard('love-school')}
 ${NF_ROWS.map(([h,ids])=>{const l=ids.filter(ok);return l.length?`<section class="nf-row"><h3>${esc(h)}</h3><div class="nf-rail">${l.map(id=>tile(id)).join('')}</div></section>`:'';}).join('')}
 <section class="nf-row"><h3>내가 찜한 리스트</h3><div class="nf-rail">${s.list.map(id=>tile(id)).join('')||'<p class="nf-empty">찜한 콘텐츠가 여기에 표시됩니다.</p>'}</div></section></div>`,'home','white',`--hero:${hero.tone[0]};background-color:${hero.tone[0]}`);}
function kidsHome(){nf.tab='home';page('nf-home nf-kids',`<div class="content nf-scroll">${header('키즈')}${heroCard(T('alien-class'))}
 <section class="nf-row"><h3>모두 함께 보기 좋은 콘텐츠</h3><div class="nf-rail">${['alien-class','deep-sea','fire-chef'].map(id=>tile(id)).join('')}</div></section></div>`,'home','white',`--hero:#3657c8;background-color:#3657c8`);}
/* New & Hot */
function hotView(){nf.tab='hot';const s=nfS();const day=n=>{const d=offsetDate(20+n);return [d.getMonth()+1,d.getDate()];};
 page('nf-hot',`<div class="content nf-scroll">${header('NEW & HOT')}<div class="nf-chips nf-hot-chips"><span class="nf-chip on">🍿 공개 예정</span><span class="nf-chip">🔥 모두의 인기 콘텐츠</span><span class="nf-chip">TOP 10 시리즈</span><span class="nf-chip">TOP 10 영화</span></div>
 ${NF_NEW.map(([n,id,sub])=>{const x=T(id),[m,d]=day(n),on=s.remind.includes(id);return `<article class="nf-new"><span class="nf-new-date"><small>${m}월</small><b>${d}</b></span><div class="nf-new-body">${B('nf-title',poster(x,'wide'),`data-id="${id}" class="nf-new-art"`)}<div class="nf-new-act"><span class="nf-new-logo"></span>${B('nf-remind',g(on?'check':'bell')+`<small>${on?'알림 설정됨':'알림 받기'}</small>`,`data-id="${id}" class="nf-mini"`)}${B('nf-title',g('info')+'<small>상세 정보</small>',`data-id="${id}" class="nf-mini"`)}</div><small class="nf-new-when">${m}월 ${d}일 공개${sub?' · '+esc(sub):''}</small><h4>${esc(x.t)}</h4><p>${esc(x.desc)}</p><span class="nf-new-tags">${x.tags.map(esc).join('<i>·</i>')}</span></div></article>`;}).join('')}</div>`,'home');}
/* My Netflix */
function meView(){nf.tab='me';const s=nfS(),seen=[...new Set([...Object.keys(nfWatch()).filter(id=>T(id)),...NF_CONTINUE.map(([id])=>id)])];const p=profiles().find(x=>x.id===nf.profile)||profiles()[0];
 page('nf-me',`<div class="content nf-scroll"><header class="nf-top nf-me-top"><h1>나의 넷플릭스</h1><span class="nf-top-ic">${B('nf-noop',g('cast'),'aria-label="화면 전송"')}${B('nf-search',g('search'),'aria-label="검색"')}${B('nf-noop',g('menu'),'aria-label="메뉴"')}</span></header>
 <div class="nf-me-head">${face(p.id,'lg')}${B('nf-switch',`<b>${esc(p.name)}</b>${g('chev')}`,'class="nf-me-name" aria-label="프로필 변경"')}</div>
 <div class="nf-me-rows">${B('nf-noop',`<span class="nf-me-ic red">${g('bell')}</span><b>알림</b>${g('back','flip')}`,'class="nf-me-row"')}${B('nf-noop',`<span class="nf-me-ic blue">${g('down')}</span><b>저장한 콘텐츠</b>${g('back','flip')}`,'class="nf-me-row"')}</div>
 <section class="nf-row"><h3>시청한 시리즈 & 영화 <small>모두 보기</small></h3><div class="nf-rail">${seen.map(id=>tile(id,`<span class="nf-tile-foot">${g('share')}<small>공유</small></span>`)).join('')}</div></section>
 <section class="nf-row"><h3>내가 찜한 리스트 <small>모두 보기</small></h3><div class="nf-rail">${s.list.map(id=>tile(id)).join('')||'<p class="nf-empty">찜한 콘텐츠가 여기에 표시됩니다.</p>'}</div></section>
 <section class="nf-row"><h3>좋아요 표시한 콘텐츠</h3><div class="nf-rail">${Object.keys(s.rated).filter(id=>s.rated[id]>0).map(id=>tile(id)).join('')||'<p class="nf-empty">평가한 콘텐츠가 여기에 표시됩니다.</p>'}</div></section></div>`,'me');}
/* search */


function searchView(q='',focus=false){nf.tab='search';const qs=q.trim(),pick=[...NF_TOP10,...NF_TITLES.map(x=>x.id).filter(id=>!NF_TOP10.includes(id))].map(T).filter(Boolean),
 hits=qs?NF_TITLES.filter(x=>(x.t+' '+x.tags.join(' ')+' '+x.kind+' '+x.cast).replace(/\s/g,'').includes(qs.replace(/\s/g,''))):pick.slice(0,12);
 page('nf-search-page',`<div class="content nf-scroll">${header('검색',true,false)}<div class="nf-sbar${qs||focus?' typing':''}"><form id="nf-sform">${g('search')}<input id="nf-q" placeholder="시리즈, 영화를 검색해 보세요..." value="${esc(qs)}" autocomplete="off" enterkeyhint="search"></form>${B('nf-search-back','취소','class="nf-s-cancel"')}</div>
 <h3 class="nf-s-h">${qs?'영화 & 시리즈':'추천 시리즈 & 영화'}</h3>${hits.map(x=>B('nf-title',`<span class="nf-s-art">${poster(x,'wide')}</span><b>${esc(x.t)}</b><span class="nf-s-play">${g('play')}</span>`,`data-id="${x.id}" class="nf-s-row"`)).join('')||`<p class="nf-empty center">'${esc(qs)}'에 대한 검색 결과가 없습니다.</p>`}</div>`,'search');
 const inp=$('#nf-q'),bar=S.querySelector('.nf-sbar');inp?.addEventListener('focus',()=>bar?.classList.add('typing'));inp?.addEventListener('blur',()=>{if(!inp.value.trim())bar?.classList.remove('typing');});
 $('#nf-sform')?.addEventListener('submit',e=>{e.preventDefault();inp?.blur();searchView(inp.value);});let tm;inp?.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{const v=inp.value;searchView(v,true);const i=$('#nf-q');if(i){i.focus();i.setSelectionRange(v.length,v.length);}},350);});if(focus&&!qs)setTimeout(()=>inp?.focus(),60);}
/* the title page slides up over the screen it was opened from */
let detailBack=null;
function detail(id,slide=true){const x=T(id);if(!x)return;const s=nfS(),inList=s.list.includes(id),rate=s.rated[id]||0,cw=cwOf(id);
 if(slide&&!S.querySelector('.nf-detail')){const q=S.querySelector('.nf-search-page')?$('#nf-q')?.value||'':null;detailBack=q!==null?()=>searchView(q):()=>tabView(nf.tab);}
 const eps=x.eps||[];const draw=()=>page('nf-detail',`<div class="content nf-scroll"><div class="nf-d-top">${B('nf-noop',g('cast'),'aria-label="화면 전송"')}${B('nf-close',g('close'),'aria-label="닫기"')}</div>
 ${B('nf-play',`<span class="nf-d-art" style="--a:${x.tone[0]};--b:${x.tone[1]}">${x.wide||x.img?`<img src="${esc(x.wide||x.img)}" alt="">`:''}<span class="nf-d-play">${g('play')}</span></span>`,`data-id="${id}" class="nf-d-player" aria-label="재생"`)}
 <div class="nf-d-body">${x.orig?`<span class="nf-d-kind">${N_SMALL}<small>${x.kind==='영화'?'영화':'시리즈'}</small></span>`:''}<h2>${esc(x.t)}</h2>
 <p class="nf-d-meta"><span>${x.year}</span><b class="nf-age a${esc(x.age)}">${esc(x.age)}</b><span>${esc(x.info)}</span><i>HD</i><i class="ad">AD</i></p>
 ${NF_TOP10.includes(id)?`<p class="nf-d-top10"><b>TOP<br>10</b>오늘 시리즈 순위 ${NF_TOP10.indexOf(id)+1}위</p>`:''}
 ${B('nf-play',g('play')+(cw?'이어서 시청하기':'재생'),`data-id="${id}" class="nf-btn white full"`)}${B('nf-noop',g('down')+(x.eps?'시즌 1 에피소드 1 저장':'저장'),'class="nf-btn gray full"')}
 ${cw&&x.eps?`<div class="nf-d-cw"><span class="nf-cw-bar"><i style="width:${Math.round(cw[2]*100)}%"></i></span><small>S1:E${cw[1]+1} 「${esc(x.eps[cw[1]])}」</small></div>`:''}
 <p class="nf-d-desc">${esc(x.desc)}</p>${x.cast?`<p class="nf-d-cast">출연: ${esc(x.cast)} <span>...더 보기</span></p>`:''}
 <div class="nf-d-acts">${B('nf-list',g(inList?'check':'plus')+'<small>내가 찜한 리스트</small>',`data-id="${id}"`)}${B('nf-rate',g('thumb')+`<small>${rate>0?'좋아요':'평가'}</small>`,`data-id="${id}" class="${rate>0?'on':''}"`)}${B('nf-noop',g('share')+'<small>공유</small>')}</div>
 ${eps.length?`<nav class="nf-d-tabs"><span class="on">에피소드</span><span>함께 시청된 콘텐츠</span></nav><p class="nf-season">시즌 1 ${g('chev')}</p>${eps.map((e,i)=>`<div class="nf-ep">${B('nf-play',`<span class="nf-ep-art" style="--a:${x.tone[0]};--b:${x.tone[1]}">${x.thumbs?.[i]?`<img src="${esc(x.thumbs[i])}" alt="">`:''}${g('play')}${cw&&i<=cw[1]?`<span class="nf-cw-bar"><i style="width:${i<cw[1]?100:Math.round(cw[2]*100)}%"></i></span>`:''}</span><span class="nf-ep-t"><b>${i+1}. <span>${esc(e)}</span></b><small>${x.secs?Math.max(1,Math.round(x.secs[i]/60)):48+((i*7+x.t.length)%17)}분</small></span>`,`data-id="${id}|${i}" class="nf-ep-main"`)}${B('nf-noop',g('down'),'class="nf-ep-dl" aria-label="저장"')}</div>`).join('')}`:`<nav class="nf-d-tabs"><span class="on">함께 시청된 콘텐츠</span><span>예고편 및 다른 영상</span></nav><div class="nf-grid">${NF_TITLES.filter(y=>y.id!==id&&y.kind===x.kind).slice(0,6).map(y=>tile(y.id)).join('')}</div>`}</div></div>`,'');
 if(slide){still(draw);enter('up');}else still(draw);}
function closeDetail(){const r=S.querySelector('.nf-detail');const back=detailBack||(()=>tabView(nf.tab));detailBack=null;
 if(!r||!r.animate||spatialReduced())return still(back);const ghost=r.cloneNode(true);ghost.inert=true;ghost.classList.add('nf-ghost');still(back);S.append(ghost);ghost.animate([{transform:'none'},{transform:'translate3d(0,100%,0)'}],{duration:320,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'}).finished.finally(()=>ghost.remove());}
/* the player: dark, the controls over it, and the bar at the saved point */
function player(arg){const [id,ep]=String(arg).split('|');const x=T(id);if(!x)return;if(x.vids)return vplayer(id,ep!=null?Number(ep):(cwOf(id)?.[1]??0));
  
 return;const cw=NF_CONTINUE.find(c=>c[0]===id),e=ep!=null?Number(ep):cw?cw[1]:0,len=x.eps?52*60:(()=>{const m=x.info.match(/(\d+)시간 (\d+)분/);return m?(+m[1]*60+ +m[2])*60:6000;})(),pos=Math.round(len*(cw&&(ep==null||Number(ep)===cw[1])?cw[2]:0));
 const fmt=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(ss).padStart(2,'0');};
 page('nf-player',`<div class="nf-pl-video" style="--a:${x.tone[0]}"></div><i class="nf-spinner"></i><div class="nf-pl-ui"><header>${B('nf-noop',g('cast'),'aria-label="화면 전송"')}<b>${esc(x.t)}${x.eps?` <small>S1:E${e+1} 「${esc(x.eps[e]||'')}」</small>`:''}</b>${B('nf-close-player',g('close'),`data-id="${id}" aria-label="닫기"`)}</header>
 <div class="nf-pl-mid">${B('nf-noop',g('r10'),'aria-label="10초 뒤로"')}${B('nf-pp',g('play'),'class="nf-pp" aria-label="재생"')}${B('nf-noop',g('f10'),'aria-label="10초 앞으로"')}</div>
 <footer><div class="nf-pl-bar"><span><i style="width:${pos/len*100}%"></i><b style="left:${pos/len*100}%"></b></span><small>${fmt(len-pos)}</small></div><nav>${B('nf-noop',g('speed')+'<small>속도 (1x)</small>')}${B('nf-noop',g('lock')+'<small>잠금</small>')}${x.eps?B('nf-noop',g('eps')+'<small>회차</small>'):''}${B('nf-noop',g('sub')+'<small>자막 및 음성</small>')}${x.eps?B('nf-noop',g('next')+'<small>다음 회차</small>'):''}</nav></footer></div>`,'');
 enter();nf.timer=setTimeout(()=>S.querySelector('.nf-player')?.classList.add('ready'),900);}


function vplayer(id,e){const x=T(id);if(!x||!x.vids)return;e=Math.max(0,Math.min(x.vids.length-1,Number(e)||0));
 const fmt=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
 page('nf-player nf-real',`<div class="nf-pl-video"><video class="nf-pl-vid" src="${esc(x.media?.[e]?'/X/media/'+x.media[e]+'.mp4'+(x.mediaV?.[e]?'?v='+x.mediaV[e]:''):x.vids[e])}" playsinline webkit-playsinline preload="auto"${x.thumbs?.[e]?` poster="${esc(x.thumbs[e])}"`:''}></video></div><i class="nf-spinner"></i><div class="nf-pl-ui"><header>${B('nf-noop',g('cast'),'aria-label="화면 전송"')}<b>${esc(x.t)} <small>S1:E${e+1} 「${esc(x.eps[e]||'')}」</small></b>${B('nf-close-player',g('close'),`data-id="${id}" aria-label="닫기"`)}</header>
 <div class="nf-pl-mid">${B('nf-seek',g('r10'),'data-id="-10" aria-label="10초 뒤로"')}${B('nf-vpp',g('pause'),'class="nf-pp on" aria-label="재생"')}${B('nf-seek',g('f10'),'data-id="10" aria-label="10초 앞으로"')}</div>
 <footer><div class="nf-pl-bar"><span><i style="width:0%"></i><b style="left:0%"></b></span><small>${fmt(x.secs?.[e])}</small></div><nav>${B('nf-noop',g('speed')+'<small>속도 (1x)</small>')}${B('nf-noop',g('lock')+'<small>잠금</small>')}${B('nf-close-player',g('eps')+'<small>회차</small>',`data-id="${id}"`)}${B('nf-noop',g('sub')+'<small>자막 및 음성</small>')}${e<x.vids.length-1?B('nf-play',g('next')+'<small>다음 회차</small>',`data-id="${id}|${e+1}"`):''}</nav></footer></div>`,'');
 const root=S.querySelector('.nf-player'),v=root?.querySelector('.nf-pl-vid');if(!v)return;
 /* R2 not there (local preview, or a failed request): the bundled copy */
 v.addEventListener('error',()=>{if(v.dataset.fell||!x.media?.[e])return;v.dataset.fell='1';v.src=x.vids[e];v.play?.().catch(()=>{});});
 const btn=on=>{const b=root.querySelector('.nf-pp');if(!b)return;b.classList.toggle('on',on);b.innerHTML=g(on?'pause':'play');};
 let drag=false;const sync=()=>{if(drag)return;const d=v.duration||x.secs?.[e]||1,p=Math.min(100,v.currentTime/d*100),bar=root.querySelector('.nf-pl-bar');if(!bar)return;bar.querySelector('i').style.width=p+'%';bar.querySelector('b').style.left=p+'%';bar.querySelector('small').textContent=fmt(d-v.currentTime);};
 v.addEventListener('timeupdate',sync);v.addEventListener('playing',()=>{root.classList.add('ready');btn(true);});v.addEventListener('pause',()=>btn(false));
 /* the place is kept every couple of seconds, on pause and when an episode ends; opening the episode it was left in goes back there */
 /* until the jump back to the saved place has happened, the saved place is not overwritten by the first seconds of the episode */
 const opened=Date.now();let hold=0;
 const keep=(o={})=>{if(hold&&!o.done&&o.ep===undefined&&(v.currentTime||0)<hold-1&&Date.now()-opened<8000)return;const w=nfWatch();w[id]={ep:e,t:v.currentTime||0,d:v.duration||x.secs?.[e]||0,at:Date.now(),...o};save();};let kept=0;
 const back=nfWatch()[id];if(back&&!back.done&&back.ep===e&&back.t>3){hold=back.t;v.addEventListener('seeked',()=>{if(v.currentTime>=back.t-2)hold=0;});const go=()=>{const d=v.duration||0;if(!d||back.t<d-4)v.currentTime=back.t;else hold=0;sync();};if(v.readyState>=1)go();else v.addEventListener('loadedmetadata',go,{once:true});}
 v.addEventListener('timeupdate',()=>{if(v.currentTime>1&&Date.now()-kept>2000){kept=Date.now();keep();}});v.addEventListener('pause',()=>{if(v.currentTime>1&&!v.ended)keep();});
 v.addEventListener('ended',()=>{if(e<x.vids.length-1){keep({ep:e+1,t:0,d:x.secs?.[e+1]||0});if(S.contains(v))still(()=>vplayer(id,e+1));}else keep({done:true});});
 

 const track=root.querySelector('.nf-pl-bar span');
 const at=ev=>{const r=track.getBoundingClientRect(),down=r.height>r.width;return Math.max(0,Math.min(1,down?(ev.clientY-r.top)/r.height:(ev.clientX-r.left)/r.width));};
 const paint=f=>{const bar=root.querySelector('.nf-pl-bar');bar.querySelector('i').style.width=f*100+'%';bar.querySelector('b').style.left=f*100+'%';const d=v.duration||x.secs?.[e]||0;bar.querySelector('small').textContent=fmt(d-d*f);};
 const go=f=>{const d=v.duration;if(d)v.currentTime=Math.max(0,Math.min(d-.25,f*d));};
 track?.addEventListener('pointerdown',ev=>{drag=true;try{track.setPointerCapture(ev.pointerId);}catch(_){}paint(at(ev));show();ev.preventDefault();});
 track?.addEventListener('pointermove',ev=>{if(drag){paint(at(ev));show();}});
 const end=ev=>{if(!drag)return;drag=false;go(at(ev));show();};track?.addEventListener('pointerup',end);track?.addEventListener('pointercancel',()=>{drag=false;sync();});
 

 const fit=()=>{const box=root.parentElement;if(!box||!S.contains(root))return;root.style.setProperty('--pw',box.clientWidth+'px');root.style.setProperty('--ph',box.clientHeight+'px');};
 fit();addEventListener('resize',fit);try{dispatchEvent(new Event('resize'));}catch(_){}
 

 let hideT=0;const ui=root.querySelector('.nf-pl-ui');
 const show=()=>{root.classList.remove('nf-ui-off');clearTimeout(hideT);hideT=setTimeout(()=>{if(S.contains(root)&&!v.paused)root.classList.add('nf-ui-off');},3000);};
 root.addEventListener('click',ev=>{if(root.classList.contains('nf-ui-off')){ev.preventDefault();ev.stopPropagation();show();return;}
  if(!ev.target.closest('button,.nf-pl-bar'))root.classList.add('nf-ui-off');else show();},true);
 v.addEventListener('playing',show);v.addEventListener('pause',()=>{clearTimeout(hideT);root.classList.remove('nf-ui-off');});
 v.play().catch(()=>{btn(false);root.classList.add('ready');});
 enter();}
function tabView(t){({home:nf.profile==='kids'?kidsHome:homeView,hot:hotView,search:()=>searchView(),me:meView}[t]||homeView)();}
/* opening the app: the launch screen and profiles the first time, after that it comes back where it was */
function open(){
  
 if(S2NF&&nf.launched&&nf.profile&&nfS().jhSeen!==jhNick())nf.profile='';
 if(!nf.launched||!nf.profile)return splash();tabView(nf.tab);}
appNames.netflix='Netflix';
extraRoutes.netflix=open;
Object.assign(extraActions,{
 'nf-pick':(id,el)=>pick(id,el),
 'nf-tab':id=>{if(id===nf.tab&&S.querySelector('.nf-scroll')&&!S.querySelector('.nf-detail,.nf-search-page')){const sc=S.querySelector('.nf-scroll');sc.scrollTo?sc.scrollTo({top:0,behavior:'smooth'}):sc.scrollTop=0;return;}still(()=>tabView(id));},
 'nf-chip':c=>{nf.chip=c;still(homeView);},
 'nf-title':id=>detail(id),
 'nf-close':closeDetail,
 

 'nf-play':id=>{const x=T(String(id).split('|')[0]);if(x&&!x.vids){if(!S.querySelector('.nf-detail:not(.nf-ghost)'))detail(x.id);return;}still(()=>player(id));},
 'nf-more':id=>detail(id),
 'nf-close-player':id=>{if(detailBack||S.querySelector('.nf-player'))still(()=>detail(id,false));try{dispatchEvent(new Event('resize'));}catch(_){}},
 'nf-pp':(_,el)=>{const on=el.classList.toggle('on');el.innerHTML=g(on?'pause':'play');},
 'nf-list':id=>{const s=nfS();s.list=s.list.includes(id)?s.list.filter(x=>x!==id):[id,...s.list];save();const sc=S.querySelector('.nf-scroll')?.scrollTop||0;still(S.querySelector('.nf-detail')?()=>detail(id,false):()=>tabView(nf.tab));const n=S.querySelector('.nf-scroll');if(n)n.scrollTop=sc;},
 'nf-rate':id=>{const s=nfS();s.rated[id]=s.rated[id]>0?0:1;save();const sc=S.querySelector('.nf-scroll')?.scrollTop||0;still(()=>detail(id,false));const n=S.querySelector('.nf-scroll');if(n)n.scrollTop=sc;},
 'nf-remind':id=>{const s=nfS();s.remind=s.remind.includes(id)?s.remind.filter(x=>x!==id):[...s.remind,id];save();const sc=S.querySelector('.nf-scroll')?.scrollTop||0;still(hotView);const n=S.querySelector('.nf-scroll');if(n)n.scrollTop=sc;},
 'nf-search':()=>still(()=>searchView('',true)),
 /* 취소: the field empties and the keyboard goes away */
 'nf-search-back':()=>{$('#nf-q')?.blur();still(()=>searchView(''));},
 'nf-hot':()=>still(hotView),
 'nf-switch':()=>{still(profilePicker);enter();},
 'nf-vpp':()=>{const v=S.querySelector('.nf-pl-vid');if(!v)return;if(v.paused)v.play().catch(()=>{});else v.pause();},
 'nf-seek':n=>{const v=S.querySelector('.nf-pl-vid');if(!v)return;const d=v.duration||0;v.currentTime=Math.max(0,Math.min(d||1e9,v.currentTime+Number(n||0)));},
 'nf-edit-start':()=>{nf.editing=true;still(profilePicker);},
 'nf-edit-done':()=>{nf.editing=false;still(profilePicker);},
 'nf-edit-me':()=>{still(nameEditor);enter();},
 'nf-ne-cancel':()=>{still(profilePicker);},
 'nf-ne-save':()=>{const i=S.querySelector('#nf-ne-input');if(i){const v=nfNorm(i.value).slice(0,20);const s=nfS();if(v&&v!==myName())s.myNick=v;else delete s.myNick;save();}still(profilePicker);},
 'nf-noop':()=>{}});
/* home screen: next to YouTube in the folder, in the App Library, settings, and the app switcher */
if(typeof LAUNCH_FOLDERS!=='undefined'){const f=LAUNCH_FOLDERS.find(x=>x.id==='favorites');if(f&&!f.apps.includes('netflix'))f.apps.splice(f.apps.indexOf('youtube')+1,0,'netflix');}
if(typeof LIBRARY_GROUPS!=='undefined'&&!LIBRARY_GROUPS['엔터테인먼트'].includes('netflix'))LIBRARY_GROUPS['엔터테인먼트'].splice(1,0,'netflix');
if(typeof APP_ACCESS!=='undefined')APP_ACCESS.netflix=['notifications','cellular','background'];
if(typeof UI_APP_VIEWS!=='undefined')UI_APP_VIEWS.netflix='netflix';
const base=appIcon;appIcon=function(id){if(id==='netflix')return `<span class="app-icon native-image nf-app-icon" data-app-id="netflix">${N_SMALL}</span>`;return base(id);};



if(typeof I18N!=='undefined'){const NF_TR=[
 ['정환','ジョンファン','正焕','Junghwan'],
 ['시청할 프로필을 선택하세요.','視聴するプロフィールを選択してください。','选择要观看的个人资料。','Who’s watching?'],
 ['편집','編集','编辑','Edit'],['프로필 편집','プロフィールを編集','编辑个人资料','Edit Profile'],['프로필 추가','プロフィールを追加','添加个人资料','Add Profile'],
 ['프로필 관리','プロフィールの管理','管理个人资料','Manage Profiles'],['완료','完了','完成','Done'],['취소','キャンセル','取消','Cancel'],['저장','保存','保存','Save'],
 ['프로필 이름','プロフィール名','个人资料名称','Profile name'],['키즈','キッズ','儿童','Kids'],
  
 ['연락하지말라는거진심?','連絡するなって本気？','不让我联系是认真的？','no texting, for real?'],
 ['하루면돼?','1日でいい？','一天够吗？','is one day enough?'],
 ['읽씹은좀아니지','既読無視はないでしょ','已读不回过分了吧','leaving me on read? really'],
 ['내일얘기좀해','明日ちょっと話そ','明天聊聊吧','lets talk tmrw'],
 ['너그런애아니잖아','お前そんなやつじゃないだろ','你不是那种人吧','thats not like u'],
 ['그렇게까지해야했냐','そこまでする必要あった？','至于做到这份上吗','did u have to go that far'],
 ['내일은다말할게','明日は全部話す','明天全都告诉你','telling u everything tmrw'],
 ['오늘은꼭말할게','今日こそ話す','今天一定说','today ill tell u. promise'],
 ['기다리고있을게','待ってるから','我等你','ill be waiting'],
 ['읽은거알아','既読ついてるの見た','我知道你看了','i know u read it'],
 ['어제고마웠어','昨日はありがと','昨天谢谢你','thx for yesterday'],
 ['믿어줘서고마워','信じてくれてありがと','谢谢你相信我','thx for believing me'],
 ['진짜야믿어줘','ほんとだって信じて','是真的 相信我','its true. believe me'],
 ['준비되면말해줘','準備できたら言って','准备好了告诉我','tell me when ur ready'],
 ['읽기만해도괜찮아','読むだけでもいいよ','只看不回也没关系','just reading is ok too'],
 ['생일인데한마디만','誕生日なんだし一言だけ','生日了 说一句就好','its my bday. just one word'],
 ['오늘내생일인데','今日オレの誕生日なんだけど','今天是我生日欸','its my birthday today'],
  
 ['영재 브이로그','ヨンジェのVlog','英宰 Vlog','Youngjae Vlog'],['브이로그','Vlog','Vlog','Vlog'],['힐링','癒やし','治愈','Feel-good'],['먹방','モッパン','吃播','Mukbang'],
 ['연습실 점심시간','練習室のランチタイム','练习室午餐时间','Lunch Break at the Studio'],
 ['파프리카는 진지하게','パプリカは真剣に','认真切彩椒','Serious About Bell Peppers'],
 ['바다 보고 공연장 가는 길','海を見ながら会場へ','看着大海去演出场地','Ocean Views on the Way to the Show'],
 ['숙소 떡볶이, 그리고 리더 생일','宿舎でトッポッキ、そしてリーダーの誕生日','宿舍里的炒年糕，还有队长的生日','Dorm Tteokbokki and the Leader’s Birthday'],
 ['TWS 영재가 직접 카메라를 켜고 찍은 하루들. 연습실 점심시간부터 공연장 가는 길, 숙소에서 먹는 떡볶이까지 꾸밈없이 담았다.',
  'TWSのヨンジェが自らカメラを回して撮った日々。練習室のランチタイムから会場へ向かう道、宿舎で食べるトッポッキまで、飾らずに収めた。',
  'TWS英宰亲自打开相机记录下的日常。从练习室的午餐时间、去演出场地的路上，到在宿舍吃的炒年糕，都原原本本地记录了下来。',
  'Days TWS’s Youngjae filmed himself, camera in hand — from lunch breaks at the studio and the road to the venue to tteokbokki back at the dorm, just as they were.'],
  
 ['폭싹 속았수다','おつかれさま','苦尽柑来遇见你','When Life Gives You Tangerines'],
 ['오징어 게임','イカゲーム','鱿鱼游戏','Squid Game'],
 ['살인자ㅇ난감','殺人者のパラドックス','杀人者的难堪','A Killer Paradox'],
 ['케이팝 데몬 헌터스','KPOPガールズ！ デーモン・ハンターズ','K-pop猎魔女团','KPop Demon Hunters'],
 ['웬즈데이','ウェンズデー','星期三','Wednesday'],
 ['20세기 소녀','20世紀のキミ','20世纪少女','20th Century Girl'],
 ['길복순','キル・ボクスン','杀死福顺','Kill Boksoon'],
 ['솔로지옥','脱出おひとり島','单身即地狱','Single’s Inferno'],
 ['흑백요리사: 요리 계급 전쟁','白と黒のスプーン～料理階級戦争～','黑白厨师：料理阶级战争','Culinary Class Wars'],
 ['이상한 변호사 우영우','ウ・ヨンウ弁護士は天才肌','非常律师禹英禑','Extraordinary Attorney Woo'],
 ['우리의 지구','アワ・プラネット','我们的星球','Our Planet'],
 ['더 글로리','ザ・グローリー ～輝かしき復讐～','黑暗荣耀','The Glory'],
 ['콜','ザ・コール','电话','The Call'],
 ['너의 시간 속으로','時をかける愛','走进你的时间','A Time Called You'],
 ['1950년대 제주에서 태어난 요망진 반항아 애순과 그 곁을 묵묵히 지킨 관식. 네 계절에 걸쳐 펼쳐지는 두 사람의 평생.','1950年代の済州島に生まれた勝ち気な少女エスンと、黙ってそばを守り続けたグァンシク。四つの季節にわたって描かれる二人の一生。','生于1950年代济州岛的倔强少女爱纯，和一直默默守在她身边的宽植。跨越四季的两人的一生。','Ae-sun, a headstrong girl born on 1950s Jeju, and Gwan-sik, who quietly stayed by her side — two lifetimes told across four seasons.'],
 ['빚에 쫓기는 사람들이 거액의 상금을 걸고 어린 시절 놀이에 목숨을 건다. 탈락은 곧 죽음이다.','借金に追われる人々が、巨額の賞金をかけて子どもの遊びに命を懸ける。脱落は死を意味する。','被债务追赶的人们为巨额奖金，在儿时的游戏中赌上性命。淘汰即死亡。','People drowning in debt stake their lives on childhood games for a huge cash prize. Losing means dying.'],
 ['우연히 사람을 죽인 평범한 대학생. 그런데 죽은 사람이 알고 보니 연쇄살인범이었다. 그를 쫓는 형사는 점점 그에게 다가온다.','偶然人を殺してしまった平凡な大学生。だが死んだ男は連続殺人犯だった。彼を追う刑事が少しずつ近づいてくる。','普通大学生意外杀了人，没想到死者竟是连环杀手。追查他的刑警一步步逼近。','An ordinary student kills a man by accident — and the man turns out to be a serial killer. The detective on his trail keeps getting closer.'],
 ['무대 위에선 월드 스타, 무대 밖에선 악령 사냥꾼. 걸그룹 헌트릭스가 노래로 세상을 지킨다.','ステージの上ではワールドスター、ステージの外では悪霊ハンター。ガールズグループ・ハントリックスが歌で世界を守る。','台上是世界巨星，台下是驱魔猎人。女团HUNTR/X用歌声守护世界。','World stars on stage, demon hunters off it — girl group HUNTR/X protects the world with their songs.'],
 ['괴짜들만 모인 네버모어 학교에 전학 온 웬즈데이 아담스. 학교 주변의 연쇄 살인 사건을 직접 파헤치기 시작한다.','変わり者ばかりのネヴァーモア学園に転校してきたウェンズデー・アダムス。学園周辺の連続殺人事件を自ら調べ始める。','转学到怪人云集的奈弗莫尔学院的星期三·亚当斯，开始亲自调查学校附近的连环杀人案。','Wednesday Addams transfers to Nevermore, a school full of outcasts, and starts digging into a string of murders around it.'],
 ['1999년, 단짝의 첫사랑을 대신 관찰해 주기로 한 보라. 그러다 정작 자기가 첫사랑에 빠져 버린다.','1999年、親友の初恋の相手を代わりに観察することにしたボラ。ところが自分のほうが初恋に落ちてしまう。','1999年，宝拉答应替好友观察她的初恋对象，结果自己却坠入了初恋。','1999: Bo-ra agrees to keep an eye on her best friend’s crush — and ends up falling for someone herself.'],
 ['업계 최고의 킬러이자 사춘기 딸을 둔 싱글맘 길복순. 회사와의 재계약을 앞두고 일과 육아 사이에서 피할 수 없는 승부를 하게 된다.','業界トップの殺し屋で、思春期の娘を育てるシングルマザーのキル・ボクスン。会社との再契約を前に、仕事と子育ての間で避けられない勝負に挑む。','业界顶级杀手、带着青春期女儿的单亲妈妈吉福顺，在与公司续约前，不得不在工作与育儿之间展开一场决战。','Top assassin and single mom to a teenage daughter, Gil Bok-soon faces a fight she can’t avoid just before her contract renewal.'],
 ['커플이 되어야만 섬을 떠날 수 있다. 무인도 \'지옥도\'에 모인 솔로들의 연애 리얼리티.','カップルにならなければ島を出られない。無人島「地獄島」に集まった独身たちの恋愛リアリティ。','只有成为情侣才能离开小岛。聚集在无人岛“地狱岛”的单身男女恋爱真人秀。','Only couples get to leave the island: a dating reality show for singles stuck on “Inferno.”'],
 ['이름을 걸고 싸우는 백수저 셰프들과 이름 대신 별명으로 도전하는 흑수저 요리사들. 계급을 뒤집기 위한 요리 대결.','名前を懸けて戦う白スプーンのシェフたちと、名前の代わりにニックネームで挑む黒スプーンの料理人たち。階級をひっくり返す料理対決。','以名誉为赌注的白勺大厨，和以昵称代替名字挑战的黑勺厨师。一场颠覆阶级的料理对决。','Famous “white spoon” chefs against unknown “black spoon” cooks competing under nicknames — a cooking battle to flip the hierarchy.'],
 ['천재적인 두뇌와 자폐 스펙트럼을 함께 가진 신입 변호사 우영우. 대형 로펌에서 하나씩 사건을 맡으며 자기만의 방식으로 성장한다.','天才的な頭脳と自閉スペクトラムを併せ持つ新人弁護士ウ・ヨンウ。大手法律事務所で事件を一つずつ担当し、自分らしく成長していく。','拥有天才头脑和自闭症谱系障碍的新人律师禹英禑，在大型律所逐一接手案件，以自己的方式成长。','Rookie lawyer Woo Young-woo, brilliant and on the autism spectrum, takes on case after case at a big firm and grows in her own way.'],
 ['얼어붙은 극지방부터 깊은 바닷속까지, 지구 곳곳의 야생 동물과 그들이 기대어 사는 자연을 담은 다큐멘터리.','凍てつく極地から深い海の底まで、地球のあちこちに生きる野生動物と、彼らを支える自然を描いたドキュメンタリー。','从冰封的极地到深海之下，记录地球各地的野生动物及其赖以生存的自然。','From frozen poles to the deep sea, a documentary on the planet’s wildlife and the nature they depend on.'],
 ['학창 시절 끔찍한 폭력을 당한 동은. 그 뒤로 평생을 바쳐 설계한 복수가 마침내 시작된다.','学生時代にひどい暴力を受けたドンウン。人生をかけて練り上げた復讐が、ついに始まる。','学生时代遭受过可怕霸凌的东恩，倾尽一生策划的复仇终于开始。','Bullied brutally in school, Dong-eun has spent her whole life planning revenge — and now it begins.'],
 ['오래된 집의 낡은 전화기로 걸려 온 한 통의 전화. 서로 다른 시간에 사는 두 여자가 연결되면서 운명이 뒤틀리기 시작한다.','古い家の古びた電話にかかってきた一本の電話。違う時代を生きる二人の女性がつながり、運命がねじれ始める。','老房子里的旧电话打来一通电话，生活在不同时空的两个女人被连接，命运开始扭曲。','A call on an old phone in an old house connects two women living in different times — and their fates start to twist.'],
 ['세상을 떠난 연인을 그리워하던 준희. 어느 날 한 곡의 노래를 따라 1998년, 낯선 사람의 몸으로 깨어난다.','亡くなった恋人を想い続けていたジュニ。ある日、一曲の歌に導かれ、1998年に見知らぬ人の体で目を覚ます。','思念已故恋人的俊熙，某天随着一首歌，在1998年以陌生人的身体醒来。','Still missing the boyfriend she lost, Jun-hee follows a song and wakes up in 1998 in a stranger’s body.'],
 ['출연: 아이유, 박보검, 문소리, 박해준','出演: IU、パク・ボゴム、ムン・ソリ、パク・へジュン','主演：IU、朴宝剑、文素利、朴海俊','Cast: IU, Park Bo-gum, Moon So-ri, Park Hae-joon'],
 ['출연: 이정재, 박해수, 정호연','出演: イ・ジョンジェ、パク・ヘス、チョン・ホヨン','主演：李政宰、朴海秀、郑浩妍','Cast: Lee Jung-jae, Park Hae-soo, Jung Ho-yeon'],
 ['출연: 최우식, 손석구, 이희준','出演: チェ・ウシク、ソン・ソック、イ・ヒジュン','主演：崔宇植、孙锡久、李熙俊','Cast: Choi Woo-shik, Son Suk-ku, Lee Hee-joon'],
 ['출연: 제나 오르테가, 엠마 마이어스, 그웬돌린 크리스티','出演: ジェナ・オルテガ、エマ・マイヤーズ、グウェンドリン・クリスティー','主演：珍娜·奥尔特加、艾玛·迈尔斯、格温多林·克里斯蒂','Cast: Jenna Ortega, Emma Myers, Gwendoline Christie'],
 ['출연: 김유정, 변우석, 박정우, 노윤서','出演: キム・ユジョン、ビョン・ウソク、パク・ジョンウ、ノ・ユンソ','主演：金裕贞、边佑锡、朴庭佑、卢允瑞','Cast: Kim You-jung, Byeon Woo-seok, Park Jung-woo, Roh Yoon-seo'],
 ['출연: 전도연, 설경구, 김시아','出演: チョン・ドヨン、ソル・ギョング、キム・シア','主演：全度妍、薛景求、金诗雅','Cast: Jeon Do-yeon, Sol Kyung-gu, Kim Si-a'],
 ['출연: 홍진경, 한해, 이다희, 규현','出演: ホン・ジンギョン、ハンへ、イ・ダヒ、キュヒョン','主演：洪真英、韩海、李多熙、圭贤','Cast: Hong Jin-kyung, Hanhae, Lee Da-hee, Kyuhyun'],
 ['출연: 백종원, 안성재','出演: ペク・ジョンウォン、アン・ソンジェ','主演：白种元、安成宰','Cast: Paik Jong-won, Anh Sung-jae'],
 ['출연: 박은빈, 강태오, 강기영','出演: パク・ウンビン、カン・テオ、カン・ギヨン','主演：朴恩斌、姜泰伍、姜其永','Cast: Park Eun-bin, Kang Tae-oh, Kang Ki-young'],
 ['출연: 데이비드 애튼버러 (내레이션)','出演: デイビッド・アッテンボロー（ナレーション）','主演：大卫·爱登堡（旁白）','Cast: David Attenborough (narrator)'],
 ['출연: 송혜교, 이도현, 임지연','出演: ソン・ヘギョ、イ・ドヒョン、イム・ジヨン','主演：宋慧乔、李到晛、林智妍','Cast: Song Hye-kyo, Lee Do-hyun, Lim Ji-yeon'],
 ['출연: 박신혜, 전종서','出演: パク・シネ、チョン・ジョンソ','主演：朴信惠、全钟瑞','Cast: Park Shin-hye, Jeon Jong-seo'],
 ['출연: 안효섭, 전여빈, 강훈','出演: アン・ヒョソプ、チョン・ヨビン、カン・フン','主演：安孝燮、全余赟、姜勋','Cast: Ahn Hyo-seop, Jeon Yeo-been, Kang Hoon'],
 ['출연: 영재','出演: ヨンジェ','主演：英宰','Cast: Youngjae'],
 ['감성적','エモーショナル','感性','Heartfelt'],
 ['한국 드라마','韓国ドラマ','韩剧','K-drama'],
 ['긴장감 넘치는','スリリング','紧张刺激','Suspenseful'],
 ['서바이벌','サバイバル','生存','Survival'],
 ['스릴러','スリラー','惊悚','Thriller'],
 ['범죄','犯罪','犯罪','Crime'],
 ['블랙코미디','ブラックコメディ','黑色喜剧','Dark Comedy'],
 ['애니메이션','アニメーション','动画','Animation'],
 ['액션','アクション','动作','Action'],
 ['미스터리','ミステリー','悬疑','Mystery'],
 ['다크 코미디','ダークコメディ','黑色喜剧','Dark Comedy'],
 ['하이틴','ハイティーン','青春校园','Teen'],
 ['청춘','青春','青春','Coming of Age'],
 ['로맨스','ロマンス','爱情','Romance'],
 ['레트로','レトロ','复古','Retro'],
 ['리얼리티','リアリティ','真人秀','Reality'],
 ['연애','恋愛','恋爱','Dating'],
 ['경연','コンペティション','竞赛','Competition'],
 ['휴먼','ヒューマン','人文','Human Drama'],
 ['법정','法廷','法庭','Legal'],
 ['따뜻한','心温まる','温暖','Feel-good'],
 ['다큐멘터리','ドキュメンタリー','纪录片','Documentary'],
 ['자연','自然','自然','Nature'],
 ['복수극','復讐劇','复仇','Revenge'],
 ['오싹한','ゾクッとする','惊悚','Chilling'],
 ['타임슬립','タイムスリップ','穿越','Time Slip'],
 ['넷플릭스에서 인기 있는 콘텐츠','Netflixで人気のコンテンツ','Netflix热门内容','Popular on Netflix'],
 ['감성 로맨스','エモーショナルなロマンス','感性爱情','Heartfelt Romance'],
 ['오늘 뭐 볼까요? 짧고 가볍게','今日は何を観る？ 気軽にさくっと','今天看什么？轻松一下','What to Watch Tonight? Short & Easy'],
 ['숨 막히는 스릴러','息をのむスリラー','令人窒息的惊悚','Edge-of-Your-Seat Thrillers'],
 ['모두 함께 보기 좋은 콘텐츠','みんなで楽しめるコンテンツ','适合全家观看','Fun for Everyone'],
 ['시즌 1개','シーズン1','1季','1 Season'],
 ['시즌 2개','シーズン2','2季','2 Seasons'],
 ['시즌 3개','シーズン3','3季','3 Seasons'],
 ['시즌 4개','シーズン4','4季','4 Seasons'],
 ['리미티드 시리즈','リミテッドシリーズ','限定剧','Limited Series'],
 ['1시간 40분','1時間40分','1小时40分钟','1h 40m'],
 ['1시간 59분','1時間59分','1小时59分钟','1h 59m'],
 ['2시간 17분','2時間17分','2小时17分钟','2h 17m'],
 ['1시간 52분','1時間52分','1小时52分钟','1h 52m'],
 ['시즌 3','シーズン3','第3季','Season 3'],
 ['시즌 5','シーズン5','第5季','Season 5'],
 ['에피소드 1','エピソード 1','第1集','Episode 1'],
 ['에피소드 2','エピソード 2','第2集','Episode 2'],
 ['에피소드 3','エピソード 3','第3集','Episode 3'],
 ['에피소드 4','エピソード 4','第4集','Episode 4'],
 ['에피소드 5','エピソード 5','第5集','Episode 5'],
 ['에피소드 6','エピソード 6','第6集','Episode 6'],
 ['에피소드 7','エピソード 7','第7集','Episode 7'],
 ['에피소드 8','エピソード 8','第8集','Episode 8'],
 ['에피소드 9','エピソード 9','第9集','Episode 9'],
 ['에피소드 10','エピソード 10','第10集','Episode 10'],
 ['에피소드 11','エピソード 11','第11集','Episode 11'],
 ['에피소드 12','エピソード 12','第12集','Episode 12'],
 ['에피소드 13','エピソード 13','第13集','Episode 13'],
 ['에피소드 14','エピソード 14','第14集','Episode 14'],
 ['에피소드 15','エピソード 15','第15集','Episode 15'],
 ['에피소드 16','エピソード 16','第16集','Episode 16']];
 for(const [i,lang] of [[1,'ja'],[2,'zh-CN'],[3,'en']]){const have=I18N.catalogs?.[lang]||{},add={};for(const r of NF_TR)if(have[r[0]]===undefined)add[r[0]]=r[i];I18N.register(lang,add);}}
/* no picking up a poster or a title with the mouse while swiping a row */
document.addEventListener('dragstart',e=>{if(e.target?.closest?.('.nf-app'))e.preventDefault();},true);


document.addEventListener('scroll',e=>{const r=e.target;if(r?.classList?.contains('nf-rail')&&r.scrollTop)r.scrollTop=0;},true);
 
document.addEventListener('scroll',e=>{const sc=e.target;if(!sc?.classList?.contains('nf-scroll'))return;const app=sc.closest('.nf-app');if(app)app.classList.toggle('nf-scrolled',sc.scrollTop>8);},true);
})();
