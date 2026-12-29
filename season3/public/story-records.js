

function stD(off){return stDayDate(off);}
function stShort(off){const d=stD(off);return `${d.getMonth()+1}월 ${d.getDate()}일`;}

offsetDate=function(off=0){const d=stD((ST().day||0)+off-20);d.setHours(12);return d;};

Object.defineProperty(window,'ST_DAYS_TOGETHER',{configurable:true,get:()=>Math.round((stD(0)-new Date(2025,1,15))/864e5)+1 });

const ST_NOTES=[
 ['n-100',-480,'대사 6089',`대사 6090`],
 ['n-unsaid',-90,'대사 6091','대사 6092'],
 ['n-cafe',-250,'카페','대사 11492'],
 ['n-shop',-3,'대사 44','대사 6094'],
 ['n-wifi',-132,'대사 6095','대사 6096'],
 ['n-movie',-119,'대사 3562','대사 6097'],
 ['n-soup',-80,'대사 6098','대사 6099'],
 ['n-laundry',-8,'세탁','대사 6100'],
 ['n-money',-15,'대사 6101','대사 6102'],
 ['n-sb',-1,'대사 6103','대사 6104']
];
const ST_NOTES_LATER=[
 {id:'n-after',stage:2,off:0,text:'대사 6105'},
 {id:'n-list',stage:3,off:1,text:'대사 6106'}
];
function stBuildNotes(){const st=xStage();const list=[...ST_NOTES_LATER.filter(n=>st>=n.stage).map(n=>({id:n.id,offset:n.off,date:n.off===ST().day?'오늘':stShort(n.off),title:n.text.split('\n')[0],text:n.text})),...ST_NOTES.map(([id,off,title,text])=>({id,offset:off,date:stShort(off),title,text}))].sort((a,b)=>b.offset-a.offset);baseNotes.splice(0,baseNotes.length,...list);}

const ST_FILES=[
 {id:'file-4cut',folder:'문서',name:'our_4cut_original.jpg',offset:-250,image:'IMG-04',text:''},
 {id:'file-datenotes',folder:'문서',name:'old_date_notes.txt',offset:-250,text:'대사 6107'},
 {id:'file-ticket',folder:'문서',name:'대사 6108',offset:-233,text:'대사 11493'},
 {id:'file-class',folder:'문서',name:'대사 6110',offset:-43,text:'대사 6111'},
 {id:'file-rent',folder:'문서',name:'대사 6112',offset:-30,text:'대사 6113'},
 {id:'file-recipe',folder:'다운로드',name:'대사 6114',offset:-96,text:'대사 6115'},
 {id:'file-xcap',folder:'다운로드',name:'fan_post_capture.png',offset:0,image:'FILE-X-CAPTURE',text:'',stage:1,need:'TIP_SAVED'},
 {id:'file-notice',folder:'다운로드',name:'company_notice.png',offset:0,image:'FILE-W-001',text:'',stage:2,need:'VIEW_W_N001'}
];
function stBuildFiles(){const st=xStage(),s=ST().s;FILE_RECORDS.splice(0,FILE_RECORDS.length,...ST_FILES.filter(f=>(f.stage||0)<=st&&(!f.need||s[f.need])));}
const srBaseFileView=fileView;fileView=function(id){const f=ST_FILES.find(x=>x.id===id);if(!f?.image)return srBaseFileView(id);current='file';if(id==='file-4cut'&&!ST().s.PHOTO_4CUT_FOUND){ST().s.PHOTO_4CUT_FOUND=true;stApply({EVIDENCE:1});save();}
 render(`<div class="app-page detail-files detail-file-preview st-image-file">${detailHeader(esc(f.name),'files')}<div class="content st-file-image">${MEDIA.photos?.[f.image]?image(f.image):`<div class="st-file-slot ${id==='file-4cut'?'four':''}">${id==='file-4cut'?'<i></i><i></i><i></i><i></i>':''}</div>`}</div></div>`,'white');};extraActions.file=fileView;

const ST_CAL=[[-624,'대사 1833',''],[-600,'대사 1834','대사 6116'],[-480,'대사 1835','대사 6117'],[-250,'대사 1836','대사 6118'],[-100,'대사 1837','대사 6119'],[-30,'대사 139',''],[-7,'대사 1838','대사 6120'],[-3,'대사 1839',''],[-1,'대사 1840','대사 6121'],[0,'대사 1841','대사 6122'],[4,'대사 1842','오후 2:00']];
function stBuildCalendar(){Object.keys(calendarEvents).forEach(k=>delete calendarEvents[k]);const key=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
 if(state.birthday){const [m,dd]=state.birthday.split('-').map(Number),y0=stD(0).getFullYear();for(const y of [y0-1,y0,y0+1])calendarEvents[key(new Date(y,m-1,dd))]=['대사 2006',''];}
 for(const [off,t,c] of ST_CAL)calendarEvents[key(stD(off))]=[t,c];if(xStage()>=3&&ST().s.REQUEST_CORRECTION!==false)calendarEvents[key(stD(2))]=['대사 6123','대사 6124'];
 const today=stD(ST().day||0);calYear=today.getFullYear();month=today.getMonth()+1;day=today.getDate();}
function stWidgetPaint(){const ev=calendarEvents[(()=>{const d=stD(ST().day||0);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();})()];document.querySelectorAll('.cal-widget p').forEach(p=>{const html=ev?`${esc(ev[0])}<br>${esc((ev[1]||'').split(' · ')[0]||'대사 2301')}`:'대사 6125';if(p.innerHTML!==html)p.innerHTML=html;});document.querySelectorAll('.cal-widget,.app-icon.calendar,.native-calendar-date').forEach(w=>{const d=stD(ST().day||0),b=w.querySelector('b'),sm=w.querySelector('small');if(b&&b.textContent!==String(d.getDate()))b.textContent=d.getDate();const wd=d.toLocaleDateString('ko-KR',{weekday:'long'});if(sm&&sm.textContent!==wd)sm.textContent=wd;});}

const ST_COUPLE=[['PHOTO-001',-600,'오후 10:12','손'],['PHOTO-002',-480,'오후 9:40','대사 6126'],['PHOTO-003',-250,'오후 8:31','대사 2059'],['PHOTO-004',-100,'오후 3:05','대사 6127'],['PHOTO-005',-15,'오후 11:20',''],['PHOTO-006',-1,'오후 9:34','산책']];
const ST_DAILY=['커피','대사 116','대사 117','대사 118','책방','산책','대사 119','구름','전시','노을','대사 120','아침','대사 122','대사 124','빵','골목','한강','대사 125','수프','대사 126','우산','꽃집','횡단보도','대사 127','대사 128','공원','세탁','필름'];
function stBuildPhotos(){const st=xStage(),list=[...ST_COUPLE.map(([id,off,time,caption])=>({id,offset:off,date:stShort(off),time,caption})),...ST_DAILY.map((caption,i)=>({id:'daily-'+String(i+1).padStart(2,'0'),offset:-2-i*6,date:stShort(-2-i*6),time:`오후 ${i%10+1}:${String(i*7%60).padStart(2,'0')}`,caption,offset2:i}))];
 if(st>=1&&ST().s.TIP_SAVED)list.push({id:'PHOTO-007',offset:ST().s.TIP_SAVED_DAY||0,date:stShort(ST().s.TIP_SAVED_DAY||0),time:ST().s.TIP_SAVED_TIME||'오후 8:16',caption:''});if(st>=2&&ST().s.VIEW_W_N001)list.push({id:'PHOTO-008',offset:0,date:stShort(0),time:'오후 8:52',caption:''});
 list.sort((a,b)=>b.offset-a.offset);photoData.splice(0,photoData.length,...list);prefs.photoHidden=[...new Set([...(prefs.photoHidden||[]).filter(id=>!/^(birthday|sy|dh|yj|cafe|rain|street|station|sky|sea)/.test(id)),...ST_COUPLE.map(c=>c[0])])];savePrefs();}

state.sumInstalled=true;
const ST_SUM=[[1,-570,'대사 6128','대사 6129','대사 6130'],[14,-500,'대사 6131','대사 6132','대사 6133'],[38,-420,'대사 6134','대사 6135','대사 6136'],[77,-300,'대사 6137','대사 6138','비밀 ㅋㅋ'],[121,-160,'대사 6139','대사 6140','대사 6141'],[160,-90,'대사 6142','대사 6143','대사 6144'],[183,-30,'대사 6145','대사 6146','대사 6147'],[201,-1,'대사 6148','대사 6149','대사 6150']];
const ST_SUM_TODAY={n:202,q:'대사 4411'};
SUM_QUESTIONS.splice(0,SUM_QUESTIONS.length,...ST_SUM);
sumone=function(){current='sumone';sumTab='home';render(`<div class="app-page sum-page"><div class="content sum-home"><header class="sum-top"><span>◉ 212　♡ 0</span>${B('sum-notification',icon('bell'),'aria-label="알림"')}</header><div class="sum-couple"><small>${esc(state.name)} <span>♥</span> 정환</small><h2>사랑한 지 <b>${ST_DAYS_TOGETHER+(ST().day||0)}</b>일째</h2></div><div class="sum-mascot-zone">${B('sum-pet','<span class="pet-bubble">◉</span><span class="pet-heart"><i></i><b>ᴗ</b></span>','class="sum-mascot" aria-label="반려몽"')}</div><p class="sum-greeting">대사 6151</p></div>${sumTabs()}</div>`);};
extraRoutes.sumone=()=>{sumone();};
sumQuestions=function(){current='sum-questions';sumTab='questions';const mine=state.sumAnswers?.[ST_SUM_TODAY.n];render(`<div class="app-page sum-page">${toolbar('대사 206','sumone')}<div class="content"><div class="sum-stats">${B('sum-list',`작성한 질문<br><b>${ST_SUM.length+(mine?1:0)}개</b>`)}${B('sum-pack','선택한 질문팩<br><b>0개</b>')}</div><div class="sum-card">${sumHeart(!!mine)}<small>${ST_SUM_TODAY.n}번째 질문</small><h3>${esc(ST_SUM_TODAY.q)}</h3>${B('sum-answer',mine?'대사 6152':'대사 6153',`class="sum-card-action" data-id="${ST_SUM_TODAY.n}"`)}</div></div>${sumTabs()}</div>`);};
sumList=function(){current='sum-list';const rows=[[ST_SUM_TODAY.n,0,ST_SUM_TODAY.q],...[...ST_SUM].reverse()];render(`<div class="app-page sum-page">${toolbar('대사 210','sum-questions',B('sum-bookmarks',icon('bookmark'),'aria-label="책갈피"'))}<div class="content">${rows.map(([n,off,q])=>B('sum-answer',`<span>#${String(n).padStart(2,'0')}</span><p>${esc(q)}</p>`,`class="sum-question-row" data-id="${n}"`)).join('')}</div></div>`);};
sumAnswer=function(n){n=Number(n);if(n===ST_SUM_TODAY.n){sumQuestion=n;current='sum-answer';const mine=state.sumAnswers?.[n];render(`<div class="app-page sum-page">${toolbar('<span class="sum-wordmark">SumOne</span>','sum-list',B('sum-edit',icon('edit'),'aria-label="답변 수정"'))}<div class="content sum-answer-content"><div class="sum-answer-heading"><p>우리의 하루 일기</p>${sumHeart(!!mine)}</div><h2>${esc(ST_SUM_TODAY.q)}</h2><small>#${n}번째 질문 - ${stDatePill(ST().day||0).replace(/ \S+요일$/,'')}</small><div class="sum-answer-text"><strong>${esc(state.name)}</strong><p>${mine?esc(mine).replaceAll('\n','<br>'):B('sum-edit','아직 답하지 않았어요','class="sum-empty sum-empty-btn"')}</p></div><div class="sum-answer-text"><strong>정환</strong><p class="sum-empty">대사 4421</p></div></div><nav class="sum-answer-tools">${B('sum-bookmark',icon('bookmark'),'aria-label="책갈피"')}</nav></div>`);return;}
 const q=ST_SUM.find(x=>x[0]===n);if(!q)return;sumQuestion=n;current='sum-answer';render(`<div class="app-page sum-page">${toolbar('<span class="sum-wordmark">SumOne</span>','sum-list')}<div class="content sum-answer-content"><div class="sum-answer-heading"><p>우리의 하루 일기</p>${sumHeart(true)}</div><h2>${esc(q[2])}</h2><small>#${q[0]}번째 질문 - ${stDatePill(q[1]).replace(/ \S+요일$/,'')}</small><div class="sum-answer-text"><strong>${esc(state.name)}</strong><p>${esc(q[3])}</p></div><div class="sum-answer-text"><strong>정환</strong><p>${esc(q[4])}</p></div></div></div>`);};
Object.assign(extraActions,{'sum-questions':sumQuestions,'sum-list':sumList,'sum-answer':sumAnswer,
 'sum-edit':()=>{if(sumQuestion!==ST_SUM_TODAY.n)return;sheet(`<h2>답변 작성</h2><textarea id="sum-edit-text" rows="6" maxlength="500" class="native-textarea" placeholder="자유롭게 적어 주세요">${esc(state.sumAnswers?.[sumQuestion]||'')}</textarea>${B('sum-save-answer','저장','class="cancel"')}`);},
 'sum-save-answer':()=>{state.sumAnswers=state.sumAnswers||{};const v=$('#sum-edit-text').value.trim();if(v)state.sumAnswers[sumQuestion]=v;else delete state.sumAnswers[sumQuestion];save();closeOverlay();sumAnswer(sumQuestion);},
 'sum-unanswered':()=>{},'sum-notification':()=>sheet(`<h2>알림</h2><p>대사 6154</p>${B('dismiss','확인','class="cancel"')}`)});
const srBaseSumTab=extraActions['sum-tab'];extraActions['sum-tab']=id=>{if(id==='questions')return sumQuestions();if(id==='home')return sumone();if(id==='couple'){sumTab=id;current='sum-couple';render(`<div class="app-page sum-page">${toolbar('커플','sumone')}<div class="content sum-couple-details">${avatar('me','circle')}<h2>${esc(state.name)} ♥ 정환</h2><p>함께한 시간　${ST_DAYS_TOGETHER+(ST().day||0)}일</p><p>${stShort(-ST_DAYS_TOGETHER)} —</p></div>${sumTabs()}</div>`);return;}if(id==='diary'){sumTab=id;current='sum-diary';render(`<div class="app-page sum-page">${toolbar('대사 212','sumone')}<div class="content">${[...ST_SUM].reverse().slice(0,6).map(q=>B('sum-answer',`${stShort(q[1])}<br><strong>${esc(q[2])}</strong>`,`class="sum-diary-row" data-id="${q[0]}"`)).join('')}</div>${sumTabs()}</div>`);return;}return srBaseSumTab(id);};

{const t=extraActions['sum-tab'];extraActions['sum-tab']=id=>{if(['diary','shop','couple'].includes(id))return;return t(id);};}

let srSig='';
function stRebuildRecords(force){const sig=[xStage(),ST().day,JSON.stringify(ST().s),state.birthday,ST().startDate].join('|');if(!force&&sig===srSig)return;srSig=sig;stBuildNotes();stBuildFiles();stBuildCalendar();stBuildPhotos();}
const srBaseRebuild=rebuildRecords;rebuildRecords=function(){srBaseRebuild();srSig='';stRebuildRecords(true);};
stRebuildRecords(true);setInterval(()=>{stRebuildRecords(false);stWidgetPaint();},1500);
