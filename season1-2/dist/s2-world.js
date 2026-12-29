

(()=>{if(window.TUS_STORY!==2)return;
const T=()=>ST().s.S2_TRUTH||'cheat',day=()=>ST().day||0,by=o=>o[T()]??o.def;
const mm=t=>{const [h,m]=String(t).split(':').map(Number);return h*60+m;};
const A=(d,t)=>d*1440+mm(t);
const now=()=>typeof stAbs==='function'?stAbs():0;
const past=at=>now()>=at;
const I=window.S2_IMG||{crop:'assets/story2/photo-crop.webp',full:'assets/story2/photo-full.webp',friend:'assets/story2/friend-ig.webp'};
Object.assign(MEDIA.photos,{'S2-IMG-CROP':I.crop,'S2-IMG-FULL':I.full,'S2-IMG-FRIEND':I.friend,

 'S2-IMG-HER':'assets/story2/her-cafe.webp','S2-IMG-SIS':'assets/story2/sister-baby.webp'});

X_ACCOUNTS.s2_tip={name:'대사 1511',handle:'live_tip_now',tone:'#444'};
X_ACCOUNTS.s2_detect={name:'대사 1512',handle:'magnifier_on',tone:'#5c6f86'};
X_ACCOUNTS.s2_lol={name:'대사 1513',handle:'failed_to_hold',tone:'#8a9a5b'};
X_ACCOUNTS.s2_sup={name:'대사 1514',handle:'sy_bday_cafe',tone:'#c98aa6'};

for(let i=X_POSTS.length-1;i>=0;i--)if(X_POSTS[i].stage)X_POSTS.splice(i,1);

const S2P=[];
const post=(stage,id,acc,[d,t],text,stats,extra={})=>{const at=A(d,t),p={id,stage,by:acc,stats,...extra};
 Object.defineProperty(p,'_at',{enumerable:true,configurable:true,value:at});
 Object.defineProperty(p,'ago',{enumerable:true,configurable:true,get(){return typeof tmAgo==='function'?tmAgo(now()-at):'방금';}});
 Object.defineProperty(p,'text',{enumerable:true,configurable:true,get(){return typeof text==='string'?text:by(text);}});
 const w=extra.when;p.when=()=>past(at)&&(!w||w());S2P.push(p);return p;};
const only=(...k)=>()=>k.includes(T());

post(1,'S2-X001','s2_tip',[0,'21:38'],'대사 1515',[402,3120,2210,'61만'],{media:'S2-IMG-CROP',pin:true});
post(1,'S2-X002','s_lurk',[0,'21:41'],'대사 1516',[88,412,903,'4.1만']);
post(1,'S2-X003','s_nine',[0,'21:44'],'대사 1517',[41,120,388,'1.9만']);
post(1,'S2-X004','s_heart',[0,'21:47'],'대사 1518',[302,1102,1840,'12만']);
post(1,'S2-X005','s_cool',[0,'21:52'],'대사 1519',[77,690,3301,'7.5만']);
post(1,'S2-X006','s_ana',[0,'21:58'],'대사 1520',[210,980,1102,'8.8만']);
post(1,'S2-X007','s_moon',[0,'22:10'],'대사 1521',[64,830,2950,'9.2만']);
post(1,'S2-X008','s2_lol',[0,'22:31'],'대사 1522',[120,2210,8840,'21만']);

post(2,'S2-X101','s_ent',[1,'10:03'],'대사 1523',[1203,8840,5120,'188만'],{pin:true,card:{brand:'대사 1524',title:'대사 1525',src:'ent-issue.invalid'}});
post(2,'S2-X102','s_ssun',[1,'10:11'],'대사 1526',[44,538,764,'3.1만']);
post(2,'S2-X103','s_tw42',[1,'10:20'],'대사 1527',[63,540,2210,'6.2만']);
post(2,'S2-X104','s_cap',[1,'10:34'],'대사 1528',[302,4410,6620,'44만']);
post(2,'S2-X105','s_angry',[1,'12:48'],'대사 1529',[402,320,980,'9.9만']);
post(2,'S2-X106','s_cool',[1,'13:05'],'대사 1530',[150,3304,9801,'30만']);
post(2,'S2-X107','s_heart',[1,'19:22'],'대사 1531',[96,410,3302,'7.7만']);

Object.assign(X_ACCOUNTS,{
 s2q_a:{name:'대사 1532',handle:'sy_sideline',tone:'#7a8fb0'},s2q_b:{name:'대사 1533',handle:'stream_daily_tws',tone:'#b07a9a'},
 s2q_c:{name:'대사 1534',handle:'just_passing_by_0',tone:'#8a8a8a'},s2q_d:{name:'대사 1535',handle:'cant_sleep_tonight',tone:'#4f5d75'},
 s2q_e:{name:'대사 1536',handle:'facts_only_pls',tone:'#5b7f6a'},s2q_f:{name:'대사 1537',handle:'moment_42_',tone:'#c49a5a'},
 s2q_g:{name:'대사 1538',handle:'tws_3rd_year',tone:'#9a7ac4'},s2q_h:{name:'대사 1539',handle:'tl_watcher',tone:'#6f6f9a'}});
const TIP={quoteOf:'S2-X001'};
post(1,'S2-XQ01','s2q_a',[0,'21:40'],'대사 1540',[38,402,1120,'3.3만'],TIP);
post(1,'S2-XQ02','s2q_b',[0,'21:42'],'대사 1541',[12,88,640,'1.2만'],TIP);
post(1,'S2-XQ03','s2q_c',[0,'21:45'],'대사 1542',[21,1302,4410,'9.8만'],TIP);
post(1,'S2-XQ04','s_cool',[0,'21:48'],'대사 1543',[44,2210,5530,'12만'],TIP);
post(1,'S2-XQ05','s2q_e',[0,'21:51'],'대사 1544',[63,1840,3302,'15만'],TIP);
post(1,'S2-XQ06','s2q_d',[0,'21:56'],'대사 1545',[9,140,980,'2.1만'],TIP);
post(1,'S2-XQ07','s2q_f',[0,'22:03'],'대사 1546',[17,320,1450,'3.9만'],TIP);
post(1,'S2-XQ08','s2q_g',[0,'22:11'],'대사 1547',[30,260,2210,'4.4만'],TIP);
post(1,'S2-XQ09','s2q_h',[0,'22:24'],'대사 1548',[8,190,870,'2.6만'],TIP);
post(1,'S2-XQ10','s_ana',[0,'22:47'],'대사 1549',[51,980,2950,'7.1만'],TIP);
post(1,'S2-XQ11','s2q_d',[0,'23:18'],'대사 1550',[14,402,1840,'3.8만'],TIP);
post(1,'S2-XQ12','s_moon',[0,'23:52'],'대사 1551',[26,710,2440,'6.6만'],TIP);
post(2,'S2-XQ13','s2q_c',[1,'08:41'],'대사 1552',[11,230,1302,'2.9만'],TIP);
post(2,'S2-XQ14','s2q_e',[1,'10:14'],'대사 1553',[88,3302,7740,'22만'],TIP);
post(2,'S2-XQ15','s2q_h',[1,'11:02'],'대사 1554',[40,1450,3840,'9.1만'],TIP);
post(2,'S2-XQ16','s2q_g',[1,'13:37'],'대사 1555',[19,280,1720,'3.4만'],TIP);

{const xm=xMedia;xMedia=function(p){const h=xm.apply(this,arguments);if(!p||!p.quoteOf)return h;const q=S2P.find(x=>x.id===p.quoteOf),img=q?.media&&MEDIA.photos[q.media];
 if(!img||h.includes('x-quote-img'))return h;const i=h.lastIndexOf('</button>');return i<0?h:h.slice(0,i)+`<img class="x-quote-img" src="${esc(img)}" alt="">`+h.slice(i);};}

const TIP_REPLIES=[[0,'21:39','헐'],[0,'21:39','대사 1556'],[0,'21:40','대사 1557'],[0,'21:40','대사 1558'],[0,'21:41','대사 1559'],
 [0,'21:42','대사 1560'],[0,'21:43','대사 1561'],[0,'21:44','대사 1562'],[0,'21:45','대사 1563'],[0,'21:46','대사 1564'],
 [0,'21:48','대사 1565'],[0,'21:49','대사 1566'],[0,'21:51','대사 1567'],[0,'21:53','대사 1568'],[0,'21:55','대사 1569'],
 [0,'21:58','대사 1570'],[0,'22:01','대사 1571'],[0,'22:04','대사 1572'],[0,'22:08','대사 1573'],[0,'22:13','대사 1574'],
 [0,'22:19','대사 1575'],[0,'22:26','대사 1576'],[0,'22:34','대사 1577'],[0,'22:41','대사 1578'],[0,'22:55','대사 1579'],
 [0,'23:09','대사 1580'],[0,'23:27','대사 1581'],[0,'23:48','대사 1582'],[1,'08:12','대사 1583'],[1,'10:09','대사 1584'],
 [1,'10:25','대사 1585'],[1,'12:40','대사 1586']].map(([d,t,x])=>({at:A(d,t),x}));
{const xd=xDetail;xDetail=function(id){const r=xd.apply(this,arguments);if(id!=='S2-X001')return r;const box=S.querySelector('.x-detail');if(!box)return r;
 const n=now(),list=TIP_REPLIES.filter(c=>c.at<=n).reverse(),post0=S2P.find(x=>x.id==='S2-X001'),ah=post0?xAccount(post0.by).handle:'';
 const rows=list.map((c,i)=>{const h=typeof floodHandle==='function'?floodHandle(i*7+3,51):'user'+i;const ago=typeof tmAgo==='function'?tmAgo(n-c.at):'';
  return `<article class="x-post x-reply-row"><span class="x-avatar x-default" style="--x-tone:#8899a6"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="15" r="7"/><path d="M6 36c1.5-8 7-12 14-12s12.5 4 14 12"/></svg></span><div class="x-body"><span class="x-meta"><b class="x-name">${esc(h)}</b><span class="x-handle">@${esc(h)} · ${esc(ago)}</span></span><span class="x-reply-to">@${esc(ah)} 대사 1587</span><span class="x-text">${esc(c.x)}</span></div></article>`;}).join('');
 const after=[...S.querySelectorAll('.x-reply-row')].at(-1)||box;after.insertAdjacentHTML('afterend',rows);return r;};}

post(2,'S2-X201','s2_detect',[2,'10:30'],{cheat:'대사 1588',
 family:'대사 1589',
 crop:'대사 1590'},[880,2240,3120,'51만'],{searchOnly:true});
post(2,'S2-X202','s_moon',[2,'10:52'],{cheat:'대사 1591',
 family:'대사 1592',
 crop:'대사 1593'},[504,5520,13220,'101만']);
post(2,'S2-X203','s_cool',[2,'11:20'],'대사 1594',[150,2210,7730,'38만']);
post(2,'S2-X204','s_cap',[2,'12:05'],{cheat:'대사 1595',
 family:'대사 1596',
 crop:'대사 1597'},[1302,6620,7710,'130만']);
post(2,'S2-X205','s_ssun',[2,'16:40'],{cheat:'대사 1598',
 family:'대사 1599',
 crop:'대사 1600'},[220,1830,5520,'27만']);

post(2,'S2-X301','s_angry',[3,'09:40'],'대사 1601',[310,1220,3310,'19만']);
post(2,'S2-X302','s_tw42',[3,'11:15'],'대사 1602',[180,2020,6630,'44만']);
post(2,'S2-X303','s_lurk',[3,'13:30'],{cheat:'대사 1603',
 family:'대사 1604',
 crop:'대사 1605'},[402,3310,8840,'52만']);
post(2,'S2-X304','s2_sup',[3,'18:00'],'대사 1606',[88,2210,4410,'12만']);

post(2,'S2-X401','s_heart',[4,'00:00'],'대사 1607',[402,8840,22010,'210만']);
post(2,'S2-X402','s_ent',[4,'14:32'],{cheat:'대사 1608',
 family:'대사 1609',
 crop:'대사 1610'},[3310,22010,18830,'520만'],{pin:true});
post(2,'S2-X403','s2_lol',[4,'14:41'],{cheat:'대사 1611',
 family:'대사 1612',
 crop:'대사 1613'},[1820,9903,6620,'240만']);
post(2,'S2-X404','s_cool',[4,'14:47'],{cheat:'대사 1614',
 family:'대사 1615',
 crop:'대사 1616'},[410,4420,12020,'88만']);
post(2,'S2-X405','s_moon',[4,'15:05'],'대사 1617',[96,1220,6630,'31만']);
X_POSTS.push(...S2P);

if(typeof X_DMS!=='undefined'){
 const old={d1:['2026. 7. 18.',['2026년 7월 18일 (토) 오후 3:12','2026년 7월 18일 (토) 오후 8:40']],d2:['2026. 1. 12.',['2026년 1월 11일 (일) 오후 5:49','2026년 1월 12일 (월) 오전 12:08']]};
 for(const d of X_DMS){const o=old[d.id];if(!o)continue;d.ago=o[0];let i=0;d.lines=d.lines.map(l=>l[0]==='time'?['time',o[1][i++]||l[1]]:l);}
 Object.assign(X_ACCOUNTS,{s2_tix:{name:'대사 1618',handle:'tws_ticket_pass',tone:'#b5838d'},s2_pc:{name:'대사 1619',handle:'pc_trade_tws',tone:'#6a994e'}});
 const at=X_DMS.findIndex(d=>d.id==='d1');
 X_DMS.splice(at<0?X_DMS.length:at,0,
  {id:'s2d-cafe',by:'s2_sup',ago:'5일',read:true,lines:[['time','10월 29일 (일) 오후 2:31'],['them','대사 1620'],['them','대사 1621'],['me','대사 1622'],['them','대사 1623'],['me','대사 1624']]},
  {id:'s2d-pc',by:'s2_pc',ago:'5월 16일',read:true,lines:[['time','5월 16일 (화) 오후 10:02'],['them','대사 1625'],['me','대사 1626'],['me','대사 1627'],['them','대사 1628']]},
  {id:'s2d-tix',by:'s2_tix',ago:'2027. 4. 28.',read:true,lines:[['time','2027년 4월 28일 (수) 오후 9:14'],['me','대사 1629'],['me','대사 1630'],['them','대사 1631'],['time','2027년 4월 28일 (수) 오후 9:40'],['me','대사 1632'],['them','대사 1633']]});}

if(typeof tmAppear==='function'){const ta=tmAppear;tmAppear=function(p){if(p&&/^S2-X/.test(String(p.id))&&p._at!==undefined)return p._at;return ta.apply(this,arguments);};}

for(let i=X_TRENDS.length-1;i>=0;i--)if(X_TRENDS[i].stage)X_TRENDS.splice(i,1);
const trend=(topic,from,to,rank,posts,cond)=>{const t={topic,meta:/^#/.test(topic)?'대사 1634':'대사 1635',rank,posts};
 const on=()=>past(A(...from))&&(!to||!past(A(...to)))&&(!cond||cond());
 Object.defineProperty(t,'stage',{enumerable:true,configurable:true,get(){return on()?1:99;}});X_TRENDS.push(t);return t;};
trend('대사 1636',[0,'21:45'],[3,'09:00'],1,'12.8만');
trend('신유',[0,'21:50'],null,2,'4.2만');
trend('투어스',[0,'22:00'],null,3,'8.1만');
trend('대사 1637',[1,'10:05'],[2,'10:00'],0,'9.6만');
trend('대사 1638',[1,'10:02'],[1,'20:00'],4,'2.3만');
trend('대사 1639',[1,'13:00'],[3,'12:00'],5,'1.7만');
trend('대사 1640',[2,'10:40'],[4,'00:00'],0,'6.4만',only('cheat'));
trend('대사 1641',[2,'10:40'],[4,'00:00'],0,'5.9만',only('family'));
trend('대사 1642',[2,'10:40'],[4,'00:00'],0,'7.2만',only('crop'));
trend('대사 1643',[3,'18:10'],null,4,'1.2만');
trend('대사 1644',[4,'00:00'],null,-1,'31.5만');
trend('대사 1645',[4,'14:33'],null,0,'8.8만',only('cheat'));
trend('대사 1646',[4,'14:33'],null,0,'14.9만',only('family'));
trend('대사 1647',[4,'14:33'],null,0,'10.3만',only('crop'));

{const TP=window.X_TREND_TP;if(TP){for(let i=TP.length-1;i>=0;i--)if(TP[i].stage)TP.splice(i,1);
 const BYS=['s_nyang','s_ddb','s_twinkle','s_tteok','s_yuyu','s_blue','s_plain','s_mute','sodapop','plotlog','a42log','calm','sharp','skeptic'];
 const tp=(from,to,cond,list)=>list.forEach((text,i)=>{const k=TP.length,at=A(...from),p={id:'xt_s2_'+k,by:BYS[(k*5+i)%BYS.length],text,stats:[2+i*3,9+k+i*4,40+k*6+i*9,(2+i)+'천']};
  Object.defineProperty(p,'stage',{enumerable:true,configurable:true,get(){return past(at)&&(!to||!past(A(...to)))&&(!cond||cond())?1:99;}});
  Object.defineProperty(p,'ago',{enumerable:true,configurable:true,get(){return tmAgo(Math.max(0,now()-at)+(i*11+3));}});TP.push(p);});
 tp([0,'21:45'],null,null,['대사 1648','대사 1649','대사 1650']);
 tp([1,'10:05'],null,null,['대사 1651','대사 1652','대사 1653']);
 tp([1,'10:02'],null,null,['대사 1654','대사 1655']);
 tp([1,'13:00'],null,null,['대사 1656','대사 1657']);
 tp([2,'10:40'],null,only('cheat'),['대사 1658','대사 1659','대사 1660']);
 tp([2,'10:40'],null,only('family'),['대사 1661','대사 1662','대사 1663']);
 tp([2,'10:40'],null,only('crop'),['대사 1664','대사 1665','대사 1666']);
 tp([3,'18:10'],null,null,['대사 1667','대사 1668']);
 tp([4,'00:00'],null,null,['대사 1669','대사 1670','대사 1671']);
 tp([4,'14:33'],null,only('cheat'),['대사 1672','대사 1673']);
 tp([4,'14:33'],null,only('family'),['대사 1674','대사 1675']);
 tp([4,'14:33'],null,only('crop'),['대사 1676','대사 1677']);}}

if(typeof X_NEWS!=='undefined'){for(let i=X_NEWS.length-1;i>=0;i--)if(X_NEWS[i].stage)X_NEWS.splice(i,1);
 const news=(from,title,cond)=>{const at=A(...from),n={meta:'K-POP · 방금'};
  Object.defineProperty(n,'title',{enumerable:true,configurable:true,get(){return typeof title==='string'?title:by(title);}});
  Object.defineProperty(n,'stage',{enumerable:true,configurable:true,get(){return past(at)&&(!cond||cond())?1:99;}});X_NEWS.push(n);};
 news([0,'21:55'],'대사 1678');
 news([1,'10:08'],'대사 1679');
 news([2,'11:30'],'대사 1680');
 news([4,'14:41'],{cheat:'대사 1681',family:'대사 1682',crop:'대사 1683'});}

const LIVE={
 0:['대사 1684','대사 1685','대사 1686','대사 1687','대사 1688','대사 1689','대사 1690','대사 1691','대사 1692','대사 1693','대사 1694','대사 1695'],
 1:['대사 1696','대사 1697','대사 1698','대사 1699','대사 1700','대사 1701','대사 1702','대사 1703','대사 1704','대사 1705','대사 1706','대사 1707'],
 2:{def:['대사 1708','대사 1709','대사 1710','대사 1711'],
  cheat:['대사 1712','대사 1713','대사 1714','대사 1715','대사 1716'],
  family:['대사 1717','대사 1718','대사 1719','대사 1720','대사 1721'],
  crop:['대사 1722','대사 1723','대사 1724','대사 1725','대사 1726']},
 3:{def:['대사 1727','대사 1728','대사 1729','대사 1730','대사 1731','대사 1732'],
  cheat:['대사 1733','대사 1734'],
  family:['대사 1735','대사 1736'],
  crop:['대사 1737','대사 1738']},
 4:{def:['대사 1739','대사 1740','대사 1741','대사 1742'],
  cheat:['대사 1743','대사 1744','대사 1745'],
  family:['대사 1746','대사 1747','대사 1748'],
  crop:['대사 1749','대사 1750','대사 1751']}};
const pick=(o)=>Array.isArray(o)?o:[...o.def,...(o[T()]||[])];
const ALL=[...new Set(Object.values(LIVE).flatMap(o=>Array.isArray(o)?o:Object.values(o).flat()))];
let allMode=false;
if(typeof X_LIVE_BAND!=='undefined'){Object.defineProperty(X_LIVE_BAND,'1',{enumerable:true,configurable:true,get(){return allMode?ALL:pick(LIVE[Math.min(4,day())]);}});
 if(typeof window.xLiveKeep==='function'){allMode=true;try{window.xLiveKeep();}finally{allMode=false;}}}

const REP={
 0:['대사 1752','대사 1753','대사 1754','대사 1755','대사 1756','대사 1757','대사 1758','222','대사 1759'],
 1:['대사 1760','대사 1761','대사 1762','ㅋㅋㅋ 지인','대사 1763','대사 1764','대사 1765','대사 1766','대사 1767'],
 2:{def:['대사 1768','대사 1769','대사 1770','대사 1771'],cheat:['대사 1772','대사 1773','대사 1774'],family:['대사 1775','대사 1776','대사 1777'],crop:['대사 1778','대사 1779','대사 1780']},
 3:{def:['대사 1781','대사 1782','대사 1783','대사 1784'],cheat:['대사 1785'],family:['대사 1786'],crop:['대사 1787']},
 4:{def:['대사 1788','대사 1789','대사 1790'],cheat:['대사 1791','대사 1792'],family:['대사 1793','대사 1794'],crop:['대사 1795','대사 1796']}};
const s2Story=p=>!!p&&(/^S2-X(?!9)|^xt_s2_/.test(String(p.id))||/^xl/.test(String(p.id))&&Number(p.stage)>=1||/^xs1_/.test(String(p.id)));
{const rp=window.xReplyPool;window.xReplyPool=function(p){if(s2Story(p)){const d=Math.min(4,Math.max(0,p._at!=null?Math.floor(p._at/1440):day()));return pick(REP[d]);}return rp?rp.apply(this,arguments):null;};}

STORY_NOTICES.splice(0,STORY_NOTICES.length,
 {id:'W2-N001',stage:2,day:1,date:'10:00',title:'대사 1279',body:`안녕하세요. ${AGENCY_NAME}대사 1797`},
 {id:'W2-N002',stage:2,day:4,date:'14:30',when:()=>day()>=4,get title(){return by({cheat:'대사 1798',family:'대사 1799',crop:'대사 1799'});},
  get body(){return `안녕하세요. ${AGENCY_NAME}입니다.\n\n`+by({cheat:'대사 1800',
   family:'대사 1801',
   crop:'대사 1802'})+'대사 1803';}});

{const x201=X_POSTS.find(p=>p.id==='S2-X201');if(x201)Object.defineProperty(x201,'media',{configurable:true,enumerable:true,get(){return T()==='crop'?'S2-IMG-FULL':T()==='cheat'?'S2-IMG-HER':'S2-IMG-SIS';}});
 let searching=0;const p0=xPosts;xPosts=function(){const l=p0.apply(this,arguments);return searching?l:l.filter(p=>!p.searchOnly);};
 const e0=xExploreBody;xExploreBody=function(){searching=1;let h;try{h=e0.apply(this,arguments);}finally{searching=0;}if(String(h).includes('S2-X201')&&day()>=2){const sv=ST().s;if(!sv.S2_FOUND_X){sv.S2_FOUND_X=Date.now();sv.S2_CLUE=true;save();}}return h;};
 const d0=typeof xDetail==='function'?xDetail:null;if(d0)xDetail=function(id){if(id==='S2-X201'&&day()>=2){const sv=ST().s;if(!sv.S2_FOUND_X){sv.S2_FOUND_X=Date.now();sv.S2_CLUE=true;save();}}return d0.apply(this,arguments);};}

if(typeof igBWaveInstall==='function')igBWaveInstall=function(){};
if(typeof igBWave==='function')igBWave=function(){};

if(typeof SS_ME_EARLY!=='undefined')SS_ME_EARLY.splice(0,SS_ME_EARLY.length,'대사 1804','대사 1805','대사 1806','대사 1807','대사 1808','대사 1809');
if(typeof SS_ME_LATE!=='undefined')SS_ME_LATE.splice(0,SS_ME_LATE.length);

STORY_NEWS.splice(0,STORY_NEWS.length,
 {id:'N2-001',stage:1,when:()=>past(A(0,'21:52')),outlet:'대사 1810',reporter:'대사 1811',time:'21:52',title:'대사 1812',body:['대사 1813','대사 1814','대사 1815']},
 {id:'N2-002',stage:2,day:1,when:()=>past(A(1,'10:08')),outlet:'대사 1816',reporter:'대사 1817',time:'10:08',title:`[공식] ${AGENCY_NAME} 대사 1818`,body:['대사 1819',`${AGENCY_NAME}대사 1820`,'대사 1821']},
 {id:'N2-004',stage:2,day:2,when:()=>past(A(2,'11:30')),outlet:'대사 1810',reporter:'대사 1811',time:'11:30',title:'대사 1822',body:['대사 1823','대사 1824','대사 1825']},
 {id:'N2-003',stage:2,day:4,when:()=>day()>=4,outlet:'대사 1810',reporter:'대사 1811',time:'14:41',get title(){return by({cheat:'대사 1826',family:'대사 1827',crop:'대사 1828'});},
  get body(){return [by({cheat:'대사 1829',family:'대사 1830',crop:'대사 1831'}),'대사 1832'];}}
);
})();
