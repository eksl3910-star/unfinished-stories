

(()=>{if(window.TUS_STORY!==2)return;
const PS=window.TUS_PAST_SHIFT||-733;
const D0=new Date((window.S2_YEAR||2028),10,3);
const o=(y,m,d)=>Math.round((new Date(y,m-1,d)-D0)/864e5);

const OLD_CAL=new Set(['대사 1833','대사 1834','대사 1835','대사 1836','대사 1837','대사 139','대사 1838','대사 1839','대사 1840','대사 1841','대사 1842']);
const cal1=ST_CAL.filter(([,t])=>OLD_CAL.has(t)).map(([off,t,c])=>[off+PS,t,c]);

const CAL2=[
 [2026,11,7,'대사 355','대사 1843'],
 [2026,11,14,'대사 1844','대사 1845'],
 [2026,11,20,'대사 1846','대사 1847'],
 [2026,11,27,'대사 1848','대사 1849'],
 [2026,12,5,'대사 1850','대사 1851'],
 [2026,12,12,'대사 1852','대사 1853'],
 [2026,12,18,'면접','대사 1854'],
 [2026,12,24,'대사 1855','대사 1856'],
 [2026,12,31,'대사 1857','대사 1858'],
 [2027,1,8,'대사 1859','대사 1860'],
 [2027,1,22,'대사 1861','대사 1862'],
 [2027,1,30,'대사 1863','대사 1864'],
 [2027,2,6,'대사 1865','대사 1866'],
 [2027,2,15,'2주년 💐','대사 1867'],
 [2027,2,24,'대사 1868','대사 1869'],
 [2027,3,2,'대사 1870','대사 1871'],
 [2027,3,5,'대사 1872','대사 1873'],
 [2027,3,14,'대사 1874','대사 1875'],
 [2027,3,25,'대사 1876','대사 1877'],
 [2027,4,3,'대사 1878','대사 1879'],
 [2027,4,17,'대사 1880','대사 1881'],
 [2027,4,26,'컴백 🎤','대사 1882'],
 [2027,5,2,'대사 1883','대사 1884'],
 [2027,5,8,'대사 1885','대사 1886'],
 [2027,5,22,'대사 1887','대사 1888'],
 [2027,5,31,'대사 1889','대사 1890'],
 [2027,6,1,'대사 1891','대사 1892'],
 [2027,6,5,'대사 1893','대사 1894'],
 [2027,6,12,'대사 1895','대사 1896'],
 [2027,6,26,'대사 1897','대사 1898'],
 [2027,7,3,'대사 1899','대사 1900'],
 [2027,7,16,'제주 ✈️','대사 1901'],
 [2027,7,18,'대사 1902','대사 1903'],
 [2027,8,7,'대사 1893','대사 1904'],
 [2027,8,14,'대사 1905','대사 1906'],
 [2027,8,27,'대사 1907','대사 1908'],
 [2027,9,14,'대사 1909','대사 1910'],
 [2027,9,25,'대사 1911','대사 1912'],
 [2027,10,9,'대사 1913','대사 1914'],
 [2027,10,23,'대사 1915','대사 1916'],
 [2027,11,7,'대사 355','지갑'],
 [2027,11,11,'1000일 💐','대사 1917'],
 [2027,11,20,'대사 1918','대사 1919'],
 [2027,12,4,'대사 1920','대사 1921'],
 [2027,12,17,'대사 1922','대사 1923'],
 [2027,12,24,'대사 1855','대사 1924'],
 [2027,12,31,'대사 1857','대사 1925'],
 [2028,1,14,'대사 1926','대사 1927'],
 [2028,1,22,'대사 1928','대사 1929'],
 [2028,1,25,'대사 1865','대사 1930'],
 [2028,1,30,'대사 1863','대사 1931'],
 [2028,2,15,'3주년 🎂','대사 1932'],
 [2028,2,19,'1100일','대사 1933'],
 [2028,2,26,'치과','대사 1934'],
 [2028,3,4,'대사 1935','대사 1936'],
 [2028,3,11,'대사 1937','대사 1938'],
 [2028,3,18,'대사 1939','대사 1940'],
 [2028,3,31,'대사 1941','대사 1942'],
 [2028,4,12,'이사 📦','대사 1943'],
 [2028,4,15,'대사 1944','대사 1945'],
 [2028,4,29,'대사 1946','대사 1947'],
 [2028,5,8,'대사 1885','대사 1948'],
 [2028,5,15,'컴백 🎤','대사 1949'],
 [2028,5,29,'1200일','대사 1950'],
 [2028,5,31,'대사 1889','대사 1951'],
 [2028,6,17,'대사 1952','대사 1953'],
 [2028,6,24,'대사 1954','대사 1955'],
 [2028,7,3,'대사 1899','대사 1956'],
 [2028,7,14,'대사 1957','대사 1958'],
 [2028,7,22,'대사 1893','대사 1959'],
 [2028,8,15,'대사 1960','대사 1961'],
 [2028,9,6,'1300일','대사 1962'],
 [2028,9,7,'대사 1963','대사 1964'],
 [2028,9,8,'카페','대사 1965'],
 [2028,9,22,'대사 1966','대사 1967'],
 [2028,9,29,'대사 1968','대사 1969'],
 [2028,10,2,'대사 1909','~10/5'],
 [2028,10,14,'대사 1970','대사 1971'],
 [2028,10,24,'대사 1972','대사 1973'],
 [2028,11,3,'연차 🌿','대사 1974'],
 [2028,11,6,'케이크 찾기','대사 1975'],
 [2028,11,7,'대사 355','대사 1976'],
 [2028,11,10,'대사 1977','대사 1978'],
 [2028,11,18,'대사 1979','대사 1980'],
 [2028,11,25,'대사 1981','대사 1982'],
 [2028,12,2,'네일 💅','대사 1983'],
 [2028,12,15,'1400일','대사 1984'],
 [2028,12,22,'대사 1922','오후 6:30'],
 [2028,12,24,'대사 1855','대사 1985'],
 [2028,12,31,'대사 1857','대사 1986']];

for(const [y,m,d,t] of [
 [2026,12,25,'대사 1987'],
 [2027,1,1,'신정'],[2027,2,7,'설날'],[2027,2,8,'대사 1988'],[2027,2,9,'대사 1989'],[2027,3,1,'대사 1990'],[2027,5,5,'대사 1991'],
 [2027,5,13,'대사 1992'],[2027,6,6,'대사 1993'],[2027,8,15,'대사 1994'],[2027,8,16,'대사 1995'],[2027,9,15,'추석'],[2027,9,16,'대사 1996'],
 [2027,10,3,'대사 1997'],[2027,10,4,'대사 1998'],[2027,10,11,'대사 1999'],[2027,12,25,'대사 1987'],[2027,12,27,'대사 2000'],
 [2028,1,1,'신정'],[2028,1,26,'설날'],[2028,1,27,'대사 1988'],[2028,3,1,'대사 1990'],[2028,5,2,'대사 1992'],[2028,5,5,'대사 1991'],[2028,6,6,'대사 1993'],
 [2028,10,3,'대사 2001'],[2028,10,4,'대사 1996'],[2028,10,5,'대사 2002'],[2028,10,9,'대사 2003'],[2028,12,25,'대사 1987']])
 if(!CAL2.some(e=>e[0]===y&&e[1]===m&&e[2]===d))CAL2.push([y,m,d,t,'대사 2004']);

for(let y=2027,m=4;y<2028||(y===2028&&m<=10);m===12?(y++,m=1):m++){const d=new Date(y,m-1,25);while(d.getDay()===0||d.getDay()===6)d.setDate(d.getDate()-1);
 if(!CAL2.some(e=>e[0]===y&&e[1]===m&&e[2]===d.getDate()))CAL2.push([y,m,d.getDate(),'대사 2005','']);}
ST_CAL.splice(0,ST_CAL.length,...cal1.filter(([off])=>!CAL2.some(e=>o(e[0],e[1],e[2])===off)),...CAL2.map(([y,m,d,t,c])=>[o(y,m,d),t,c]));

{const cb=stBuildCalendar;stBuildCalendar=function(){const r=cb.apply(this,arguments);if(state.birthday){const [m,d]=state.birthday.split('-').map(Number);
 for(const y of [2025,2026,2027,2028,2029]){const k=y+'-'+m+'-'+d,e=calendarEvents[k];if(!e||e[0]==='월급날 💸')calendarEvents[k]=['대사 2006',e?'대사 2007':''];}}return r;};}

for(const n of ST_NOTES)n[1]+=PS;
ST_NOTES_LATER.splice(0,ST_NOTES_LATER.length);

const N=(id,y,m,d,text)=>[id,o(y,m,d),text.split('\n')[0],text];
ST_NOTES.push(
 N('n-rules',2026,11,8,`대사 2008`),
 N('n-thesis',2026,11,19,`대사 2009`),
 N('n-cover',2026,12,3,`대사 2010`),
 N('n-iv',2026,12,16,`대사 2011`),
 N('n-pass',2027,1,8,`대사 2012`),
 N('n-office',2027,3,3,`대사 2013`),
 N('n-show',2027,5,20,`대사 2014`),
 N('n-jeju',2027,7,14,`대사 2015`),
 N('n-bday27',2027,11,1,`대사 2016`),
 N('n-1000',2027,11,10,`대사 2017`),
 N('n-2027',2027,12,30,`대사 2018`),
 N('n-house',2028,2,25,`대사 2019`),
 N('n-move',2028,4,14,`대사 2020`),
 N('n-home',2028,4,14,`대사 2021`),
 N('n-party',2028,4,18,`대사 2022`),
 N('n-tour',2028,8,12,`대사 2023`),
 N('n-busan',2028,7,13,`대사 2024`),
 N('n-saving',2028,10,1,`대사 2025`),
 N('n-gift',2028,10,24,`대사 2026`),
 N('n-letter',2028,10,26,`대사 2027`),
 N('n-work',2028,10,29,`대사 2028`),
 N('n-mom',2028,10,30,`대사 2029`),
 N('n-7',2028,11,1,`대사 2030`));

for(const f of ST_FILES)f.offset+=PS;
ST_FILES.push(
 {id:'file-1000',folder:'문서',name:'대사 2031',offset:o(2027,11,10),text:'대사 2032'},
 {id:'file-move',folder:'문서',name:'대사 2033',offset:o(2028,3,20),text:'대사 2034'},
 {id:'file-report',folder:'문서',name:'대사 2035',offset:o(2028,10,30),text:'대사 2036'},
 {id:'file-tour',folder:'다운로드',name:'대사 2037',offset:o(2028,8,12),text:'대사 2038'});

const OLD_PHOTO=/^(PHOTO-0(0[1-69]|1[0-3])|daily-\d\d)$/;
{const b=stBuildPhotos;stBuildPhotos=function(){const r=b.apply(this,arguments);for(const p of photoData)if(OLD_PHOTO.test(p.id)&&!p.s2Moved&&typeof p.offset==='number'){p.offset+=PS;p.date=stShort(p.offset);p.s2Moved=1;}photoData.sort((a,b)=>(b.offset??-9999)-(a.offset??-9999));return r;};}

if(typeof IG_STORY_POSTS!=='undefined')for(const p of IG_STORY_POSTS)if(typeof p.day==='number')p.day+=PS;

if(typeof IG_STORY_POSTS!=='undefined'){const P2='../../story2/';
 IG_STORY_POSTS.push({id:'B-S2-01',acct:'B',day:o(2027,12,18),caption:'대사 2039',captions:['대사 2039','대사 2040'],likes:2,comments:0,photo:P2+'s2ph-21.webp',album:[P2+'s2ph-21.webp',P2+'s2ph-22.webp'],proof:true});}
if(typeof igBindPosts==='function'){const bp=igBindPosts;igBindPosts=function(){const r=bp.apply(this,arguments);
 try{S.querySelectorAll('.ig-carousel').forEach(el=>{const post=el.closest('[data-ig-post]'),id=post?.dataset.igPost,p=IG_STORY_POSTS.find(x=>x.id===id);if(!p?.captions)return;
  const cap=post.querySelector('.ig-caption');if(!cap)return;const head=cap.querySelector('b')?.outerHTML||'';
  const show=()=>{const n=Math.round(el.scrollLeft/(el.clientWidth||1));const t=p.captions[Math.min(p.captions.length-1,Math.max(0,n))];cap.innerHTML=head+' '+esc(t);};
  el.addEventListener('scroll',show,{passive:true});show();});}catch(e){}return r;};}

for(const q of ST_SUM)q[1]+=PS;
const sq=(y,m,d,q,mine,his)=>{const off=o(y,m,d);return [935+off,off,q,mine,his];};
ST_SUM.push(
 sq(2026,11,6,'대사 2041','대사 2042','대사 2043'),
 sq(2026,12,24,'대사 2044','대사 2045','대사 2046'),
 sq(2027,2,15,'대사 2047','대사 1867','대사 2048'),
 sq(2027,3,2,'대사 2049','대사 2050','대사 2051'),
 sq(2027,5,22,'대사 2052','대사 2053','대사 2054'),
 sq(2027,7,16,'대사 2055','대사 2056','대사 2057'),
 sq(2027,11,11,'대사 2058','대사 2059','대사 2060'),
 sq(2028,2,15,'대사 2061','대사 2062','대사 2063'),
 sq(2028,4,12,'대사 2064','대사 2065','대사 2066'),
 sq(2028,8,14,'대사 2067','대사 2068','대사 2069'),
 sq(2028,9,8,'대사 2070','대사 2071','대사 2072'),
 sq(2028,10,14,'대사 2073','대사 2074','대사 2075'),
 sq(2028,10,31,'대사 2076','대사 2077','대사 2078'),
 sq(2028,11,2,'대사 2079','대사 2080','대사 2081'));
ST_SUM.sort((a,b)=>a[0]-b[0]);
SUM_QUESTIONS.splice(0,SUM_QUESTIONS.length,...ST_SUM);
if(window.SUM_QUEUE)window.SUM_QUEUE.splice(0,window.SUM_QUEUE.length,
 [935,'대사 2082'],[936,'대사 2083'],[937,'대사 2084'],
 [938,'대사 2085'],[939,'대사 2086'],[940,'대사 2087']);
Object.assign(ST_SUM_TODAY,{n:935,q:'대사 2082'});

{const qb=sumQuestions;sumQuestions=function(...a){const r=qb.apply(this,a);const c=S.querySelector('.sum-stats b');if(c){const today=ST_SUM_TODAY.n;c.textContent=(today-1+(state.sumAnswers?.[today]?1:0)).toLocaleString('ko-KR')+'개';}return r;};}

const K=(y,m,d,t,who,text)=>[o(y,m,d),t,who,text];
const keep0=c=>(STORY_PAST[c]||[]).filter(x=>x[0]>=0);
STORY_PAST.sy=[
 K(2028,8,13,'23:41','them','대사 2088'),K(2028,8,13,'23:41','them','대사 2089'),K(2028,8,13,'23:42','me','대사 2090'),K(2028,8,13,'23:42','them','대사 2091'),K(2028,8,13,'23:43','them','대사 2092'),K(2028,8,13,'23:43','me','하나'),K(2028,8,13,'23:43','me','대사 2093'),K(2028,8,13,'23:44','them','ㅇㅋ'),
 K(2028,8,21,'06:02','them','대사 2094'),K(2028,8,21,'06:02','them','대사 2095'),K(2028,8,21,'06:05','me','대사 2096'),K(2028,8,21,'06:05','me','대사 2097'),K(2028,8,21,'06:07','them','대사 2098'),K(2028,8,21,'06:07','them','대사 2099'),K(2028,8,21,'06:08','me','대사 2100'),K(2028,8,21,'06:08','them','대사 2101'),
 K(2028,9,7,'22:10','them','도착'),K(2028,9,7,'22:10','them','대사 2102'),K(2028,9,7,'22:14','me','대사 2103'),K(2028,9,7,'22:14','me','대사 2104'),K(2028,9,7,'22:15','them','대사 2105'),K(2028,9,7,'22:15','me','대사 2106'),
 K(2028,9,8,'13:30','them','대사 2107'),K(2028,9,8,'13:41','me','대사 2108'),K(2028,9,8,'13:41','them','대사 2109'),K(2028,9,8,'13:42','me','대사 2110'),K(2028,9,8,'13:42','them','대사 2111'),K(2028,9,8,'13:42','me','알아 ㅋㅋ'),
 K(2028,10,14,'19:02','me','대사 2112'),K(2028,10,14,'19:20','them','11시?'),K(2028,10,14,'19:20','them','왜'),K(2028,10,14,'19:21','me','그냥'),K(2028,10,14,'19:21','them','대사 2113'),K(2028,10,14,'19:22','me','대사 2114'),
 K(2028,10,25,'01:12','them','자?'),K(2028,10,25,'01:15','me','아직'),K(2028,10,25,'01:15','them','대사 2115'),K(2028,10,25,'01:16','them','대사 2116'),K(2028,10,25,'01:16','me','알아'),K(2028,10,25,'01:17','me','대사 2117'),K(2028,10,25,'01:17','them','대사 2118'),
 K(2028,10,31,'20:40','them','대사 2119'),K(2028,10,31,'20:40','them','대사 2120'),K(2028,10,31,'20:41','them','대사 2121'),K(2028,10,31,'20:43','me','대사 2122'),K(2028,10,31,'20:43','them','대사 2123'),K(2028,10,31,'20:44','me','대사 2124'),
 ...keep0('sy')];
STORY_PAST.sb=[
 K(2028,9,19,'12:31','them','대사 2125'),K(2028,9,19,'12:40','me','아니'),K(2028,9,19,'12:40','them','대사 2126'),K(2028,9,19,'12:41','me','ㅇㅋ 7시 반'),
 K(2028,10,17,'21:05','them','대사 2127'),K(2028,10,17,'21:09','me','아직'),K(2028,10,17,'21:09','them','대사 2128'),K(2028,10,17,'21:10','me','지갑'),K(2028,10,17,'21:10','them','대사 2129'),K(2028,10,17,'21:10','them','대사 2130'),K(2028,10,17,'21:11','me','대사 2131'),K(2028,10,17,'21:11','them','ㅋㅋㅋㅋ'),
 K(2028,10,24,'18:22','me','대사 2132'),K(2028,10,24,'18:22','me','대사 2133'),K(2028,10,24,'18:25','them','대사 2134'),K(2028,10,24,'18:25','them','대사 2135'),K(2028,10,24,'18:26','me','대사 2136'),K(2028,10,24,'18:26','them','대사 2137'),
 K(2028,11,1,'22:47','them','대사 2138'),K(2028,11,1,'22:47','them','대사 2139'),K(2028,11,1,'22:50','me','대사 2140'),K(2028,11,1,'22:50','them','대사 2141'),
 ...keep0('sb')];
STORY_PAST.dh=[
 K(2028,9,29,'17:44','them','야'),K(2028,9,29,'17:44','them','대사 2142'),K(2028,9,29,'17:45','them','너지?'),K(2028,9,29,'17:52','me','몰라 ㅋㅋ'),K(2028,9,29,'17:52','them','대사 2143'),
 K(2028,10,20,'19:15','them','대사 2144'),K(2028,10,20,'19:31','me','대사 2145'),K(2028,10,20,'19:31','them','대사 2146'),K(2028,10,20,'19:32','me','대사 2147'),K(2028,10,20,'19:32','them','대사 2148'),
 ...keep0('dh')];
STORY_PAST.yj=[
 K(2028,8,30,'15:10','them','대사 2149'),K(2028,8,30,'15:22','me','어디'),K(2028,8,30,'15:22','them','대사 2150'),K(2028,8,30,'15:23','me','대사 2151'),
 K(2028,10,9,'23:02','them','대사 2152'),K(2028,10,9,'23:03','them','대사 2153'),K(2028,10,9,'23:10','me','대사 2154'),K(2028,10,9,'23:10','them','대사 930'),
 ...keep0('yj')];
const css=document.createElement('style');css.textContent=`
#chat-scroll{overflow-x:hidden}
.kk-older{--c:rgba(56,78,104,.17);position:relative;margin:2px 0 18px;height:28px;display:flex;align-items:center;justify-content:center;background:var(--c);color:rgba(0,0,0,.62);font-size:12.5px;letter-spacing:-.1px}
.kk-older::before,.kk-older::after{content:"";position:absolute;left:0;right:0;height:5px;background:radial-gradient(circle at 50% 0,var(--c) 3.6px,transparent 4px) 0 0/9px 5px repeat-x}
.kk-older::before{top:-5px;transform:scaleY(-1)}.kk-older::after{bottom:-5px}`;
document.head.append(css);
{const base=stChatBody;stChatBody=function(conv){const h=base.apply(this,arguments);return (STORY_PAST[conv]?.length?'<div class="kk-older">지난 대화 보기</div>':'')+h;};}

if(typeof ST_OLD_CALLS!=='undefined'){const old=ST_OLD_CALLS.map(c=>({...c,day:c.day+PS}));
 ST_OLD_CALLS.splice(0,ST_OLD_CALLS.length,
  {who:'sy',day:-1,time:'오후 11:48',out:false,dur:2140},{who:'mom',day:-1,time:'오후 9:58',out:true,dur:310},{who:'sy',day:-3,time:'오전 1:20',missed:true},
  {who:'sb',day:-4,time:'오후 10:02',out:false,dur:1260},{who:'sy',day:-6,time:'오후 11:31',out:true,dur:880},{who:'mom',day:-8,time:'오후 7:15',out:false,dur:420},
  {who:'yj',day:-10,time:'오후 4:40',out:true,dur:95},...old);
 const nOld=old.length,ph=phone;phone=function(mode){const r=ph.apply(this,arguments);if(mode==='recent'){const rows=[...S.querySelectorAll('.detail-calls .detail-call-row time')].slice(-nOld);
   old.slice().sort((a,b)=>(b.day*1440)-(a.day*1440)).forEach((c,i)=>{const d=stDayDate(c.day);if(rows[i])rows[i].textContent=`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.`;});}return r;};
 extraActions.phone=phone;extraRoutes.phone=phone;extraActions['phone-tab']=phone;extraActions['detail-phone-tab']=phone;}

const MOM_SMS_OLD='대사 82',MOM_SMS=[[o(2028,10,30),'오후 6:20','대사 2155'],[o(2028,10,30),'오후 6:21','대사 2156']];
const MOM_KK=[[o(2028,10,28),'10:05','them','대사 2157'],[o(2028,10,28),'10:06','them','대사 2158'],[o(2028,10,28),'10:21','me','대사 2159'],[o(2028,10,28),'10:21','me','대사 2160'],
 [o(2028,11,2),'21:53','them','대사 2161']];
const mmdd=off=>{const d=stDayDate(off);return `${d.getMonth()+1}. ${d.getDate()}.`;};
{const ms=messages;messages=function(){const r=ms.apply(this,arguments);const row=S.querySelector('.detail-message-row[data-id="mom"]')||[...S.querySelectorAll('[data-a="sms"]')].find(b=>b.dataset.id==='mom');
  if(row){const p=row.querySelector('p'),t=row.querySelector('time');const mine=state.smsLog?.mom||[];if(p&&!mine.length)p.textContent=MOM_SMS.at(-1)[2];if(t)t.textContent=(ST().day||0)-MOM_SMS.at(-1)[0]===1?'어제　›':mmdd(MOM_SMS.at(-1)[0])+'　›';}return r;};
 extraRoutes.messages=messages;extraActions.messages=messages;}
{const sm=extraActions.sms;extraActions.sms=function(id){const r=sm.apply(this,arguments);if(id!=='mom')return r;const c=S.querySelector('#sms-content');if(!c)return r;
  const div=c.querySelector('.date-divider-native'),b=[...c.querySelectorAll('.sms-balloon:not(.mine)')].find(x=>x.textContent===MOM_SMS_OLD);
  if(div)div.textContent=stDatePill(-2+PS);
  const html=`<div class="date-divider-native">${stDatePill(MOM_SMS[0][0])} ${MOM_SMS[0][1]}</div>`+MOM_SMS.map(m=>`<div class="sms-balloon">${esc(m[2])}</div>`).join('');
  (b||div)?.insertAdjacentHTML('afterend',html);return r;};}
{const mc=extraActions['mom-chat'];extraActions['mom-chat']=function(){const r=mc.apply(this,arguments);const sc=S.querySelector('.chat-scroll');if(!sc)return r;
  const pill=sc.querySelector('.date-pill');if(pill)pill.textContent=stDatePill(-2+PS);
  let last=null,html='';MOM_KK.forEach(([day,t,who,text],i)=>{if(day!==last){html+=`<div class="date-pill">${stDatePill(day)}</div>`;last=day;}
   const prev=MOM_KK[i-1],next=MOM_KK[i+1],first=!prev||prev[2]!==who||prev[1]!==t||prev[0]!==day,end=!next||next[2]!==who||next[1]!==t||next[0]!==day,[h,m]=t.split(':').map(Number);
   html+=who==='me'?`<div class="msg me"><div class="message-col"><div class="balloon-wrap"><div class="balloon">${esc(text)}</div><span class="msg-time">${end?stLabel(h*60+m):''}</span></div></div></div>`
    :`<div class="msg">${first?avatar('me','sm'):'<span style="width:35px;flex-shrink:0"></span>'}<div class="message-col">${first?'<p class="sender">엄마</p>':''}<div class="balloon-wrap"><div class="balloon">${esc(text)}</div><span class="msg-time">${end?stLabel(h*60+m):''}</span></div></div></div>`;});
  const firstAfter=sc.querySelectorAll('.msg')[3];(firstAfter||pill)?.insertAdjacentHTML('afterend',html);sc.scrollTop=sc.scrollHeight;return r;};}
{const cr=chatRows;chatRows=function(){const h=cr.apply(this,arguments);const L=MOM_KK.at(-1);
  return h.replace(/(<strong>엄마<\/strong><p>)[^<]*(<\/p><\/span><span class="chat-right">)[^<]*/,(m,a,b)=>a+esc(L[3])+b+esc(stTimeLabel({day:L[0],past:true})));};}

if(window.CE_ORDERS)window.CE_ORDERS.unshift(
 ['ddeok',o(2028,11,1),'오후 09:12','반반 치킨',[['반반 치킨 (후라이드+양념)',21000]],21000,'배달 완료',null],
 ['rose',o(2028,10,22),'오후 12:40','엽기떡볶이 1인',[['엽기떡볶이 (1인)',13000],['주먹김밥',3000]],16000,'배달 완료',null],
 ['salmon',o(2028,10,9),'오후 07:30','생연어 한판',[['생연어 한판',28000]],28000,'배달 완료',null]);

const thisYear=()=>stDayDate(ST().day||0).getFullYear();
{const s0=stShort;stShort=function(off){const d=stD(off);return d.getFullYear()<thisYear()?`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`:s0(off);};}
if(typeof igStoryDate==='function'){const g0=igStoryDate;igStoryDate=function(day){const d=stDayDate(day);return day<-6&&d.getFullYear()<thisYear()?`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`:g0(day);};}

if(typeof SMS_THREADS!=='undefined'){for(const t of SMS_THREADS)if(/^\d{1,2}\. \d{1,2}\.$/.test(t.list||''))t.list=(window.S1_YEAR||2026)+'. '+t.list;

 const WD='일월화수목금토',TY=window.S2_YEAR||2028;
 const tm=(y,m,d,t)=>['time',(y<TY?y+'년 ':'')+`${m}월 ${d}일 (${WD[new Date(y,m-1,d).getDay()]}) ${t}`];
 const th=(id,from,kind,[y,m,d],lines,x={})=>({id,from,kind,list:y<TY?`${y}. ${m}. ${d}.`:`${m}. ${d}.`,lines,...x});
 const W='[Web발신]\n';
 SMS_THREADS.unshift(
  th('s2-telecom','114','SMS',[2028,10,31],[tm(2028,10,31,'오전 10:00'),['m',W+'대사 2162']]),
  th('s2-parcel','+82 1588-1255','SMS',[2028,10,30],[tm(2028,10,29,'오후 7:44'),['m',W+'대사 2163'],tm(2028,10,30,'오후 2:37'),['m',W+'대사 2164','배송 완료']]),
  th('s2-bakery','+82 70-4233-0624','SMS',[2028,10,30],[tm(2028,10,30,'오후 12:41'),['m',W+'대사 2165']]),
  th('s2-bank','1588-5000','SMS',[2028,10,25],[tm(2028,9,25,'오전 9:01'),['m',W+'대사 2166'],tm(2028,10,25,'오전 9:00'),['m',W+'대사 2167'],tm(2028,10,25,'오전 9:02'),['m',W+'대사 2168']]),
  th('s2-card','신한카드','SMS',[2028,10,24],[tm(2028,10,7,'오후 8:44'),['m',W+'대사 2169'],tm(2028,10,24,'오후 6:10'),['m',W+'대사 2170']]),
  th('s2-dental','+82 2-512-2875','SMS',[2028,10,19],[tm(2028,10,19,'오전 10:30'),['m',W+'대사 2171']]),
  th('s2-shop','+82 1544-0790','SMS',[2028,10,12],[tm(2028,10,12,'오후 8:00'),['m',W+'대사 2172'],tm(2028,10,12,'오후 8:03'),['m',W+'대사 2173']]),
  th('s2-flower','+82 1661-3340','SMS',[2028,5,8],[tm(2028,5,8,'오전 11:26'),['m',W+'대사 2174','배송 완료']]),
  th('s2-net','+82 100','SMS',[2028,4,14],[tm(2028,4,13,'오후 4:15'),['m',W+'대사 2175'],tm(2028,4,14,'오후 2:48'),['m',W+'대사 2176']]),
  th('s2-gov','+82 1588-2188','SMS',[2028,4,13],[tm(2028,4,13,'오후 4:52'),['m',W+'대사 2177']]),
  th('s2-realty','+82 10-93X2-41X7','SMS',[2028,3,9],[tm(2028,2,25,'오후 6:20'),['m','대사 2178'],tm(2028,3,9,'오전 10:05'),['m','대사 2179']]),
  th('s2-table','+82 2-797-1111','SMS',[2027,11,11],[tm(2027,11,9,'오후 3:00'),['m',W+'대사 2180']]),
  th('s2-air','+82 1599-1500','SMS',[2027,7,18],[tm(2027,7,15,'오후 7:00'),['m',W+'대사 2181'],tm(2027,7,16,'오전 6:22'),['m',W+'대사 2182'],tm(2027,7,18,'오후 7:25'),['m',W+'대사 2183']]),
  th('s2-ticket','+82 1544-1555','SMS',[2027,5,21],[tm(2027,4,29,'오전 10:12'),['m',W+'대사 2184'],tm(2027,5,21,'오후 12:00'),['m',W+'대사 2185']]),
  th('s2-join','+82 2-6020-7000','SMS',[2027,3,2],[tm(2027,2,24,'오전 11:00'),['m',W+'대사 2186'],tm(2027,3,2,'오후 5:58'),['m',W+'대사 2187']]),
  th('s2-pass','+82 2-6020-7001','SMS',[2027,1,8],[tm(2027,1,8,'오후 4:03'),['m',W+'대사 2188']]),
  th('s2-cake','+82 70-7715-1224','SMS',[2026,12,24],[tm(2026,12,22,'오후 1:10'),['m',W+'대사 2189'],tm(2026,12,24,'오후 5:31'),['m',W+'대사 2190']]));}
try{stRebuildRecords(true);}catch(e){}
})();

(()=>{if(window.TUS_STORY!==2||typeof YT_VIDEOS==='undefined')return;
 const M={일:1/30,주:7/30,개월:1,년:12};
 for(const v of YT_VIDEOS){const m=String(v.ago||'').match(/^(\d+)\s*(일|주|개월|년) 전$/);if(!m)continue;
  const mo=+m[1]*M[m[2]]+24;v.ago=mo>=12?`${Math.floor(mo/12)}년 전`:`${Math.round(mo)}개월 전`;}})();
