

const END_TITLES={'END-01':'대사 5120','END-02':'대사 5121','END-03':'대사 5122','END-04':'대사 5123','END-05':'대사 5124','END-06':'대사 5125','END-07':'대사 5126','END-08':'읽지 않은 메시지','END-19':'19분'};

const SHARED_ITEMS=[{id:'SH-01',day:-540,by:'신유'},{id:'SH-02',day:-480,by:'나'},{id:'SH-03',day:-250,by:'신유'},{id:'SH-04',day:-100,by:'나'},{id:'SH-05',day:-15,by:'신유'}];

function sdHidden19(){if(window.TUS_STORY===2)return;const s=ST().s;if(s.SHARED_19_AT)return;s.SHARED_19_AT=Date.now();save();}
function shItems(){const list=[...SHARED_ITEMS];if(ST().s.SHARED_19_AT&&window.TUS_STORY!==2)list.push({id:'SH-19',day:3,by:'신유',time:'오전 3:12'});return list.reverse();}
const seBaseCollections=detailPhotoCollections;detailPhotoCollections=function(){seBaseCollections();const albums=S.querySelector('.detail-album-cards');if(!albums)return;const first=shItems()[0];albums.insertAdjacentHTML('afterend',`<h2>공유 앨범 ›</h2><div class="detail-album-cards">${B('st-shared',`<span class="st-shared-cover ${first.id==='SH-19'?'memo':''}"></span><strong>우리</strong><small>${shItems().length}</small>`,'class="st-shared-card"')}</div>`);};
function shThumb(it){return it.id==='SH-19'?`<span class="st-memo-thumb"><i></i><i></i><i></i></span>`:'<span class="st-gray-thumb"></span>';}
extraActions['st-shared']=()=>{current='photos';render(`<div class="app-page detail-photos">${detailHeader('우리','photo-albums')}<div class="content"><p class="st-shared-meta">신유, ${esc(state.name)}</p><div class="photo-grid detail-photo-grid">${shItems().map(it=>B('st-shared-open',shThumb(it),`class="photo-thumb" data-id="${it.id}"`)).join('')}</div></div></div>`,'white');};
function shMemoShot(){return `<div class="st-memo-shot"><div class="st-memo-status"><b>20:31</b><span>▮▮▮ ◔</span></div><div class="st-memo-top"><span>‹ 메모</span><span>완료</span></div><h3>입장</h3><p>대사 416</p><p>대사 417</p><p>대사 418</p><p>대사 419</p><p class="st-memo-sign">신유</p></div>`;}
extraActions['st-shared-open']=id=>{const it=shItems().find(x=>x.id===id);if(!it)return;current='photo';const d=stDayDate(it.day);if(id==='SH-19'){ST().s.SAW_19=true;save();}
 render(`<div class="app-page photo-view detail-photo-view">${detailHeader(`${d.getMonth()+1}월 ${d.getDate()}일<small>${esc(it.by)}</small>`,'st-shared')}<div class="photo-stage st-shared-stage">${id==='SH-19'?shMemoShot():'<div class="st-gray-photo"></div>'}</div><div class="photo-actions">${B('st-shared-share',icon('share'),`data-id="${id}" aria-label="공유"`)}${B('favorite',icon('heart'),'aria-label="좋아요"')}${B('st-noop',icon('chat'),'aria-label="댓글"')}</div></div>`,'white');};
extraActions['st-noop']=()=>{};
extraActions['st-shared-share']=id=>{sheet(`<h2>공유</h2><p class="st-share-app">${appIcon('kakao')}카카오톡</p>${['sy','dh','yj','sb'].map(c=>B('st-share-to',avatar(c,'sm')+STORY_CONVS[c],`class="row" data-id="${c}" data-photo="${id}"`)).join('')}${B('dismiss','취소','class="cancel"')}`);};
extraActions['st-share-to']=(conv,el)=>{const photo=el.dataset.photo,s=ST();closeOverlay();stPush(conv,'me','사진',Date.now());s.log[conv].at(-1).photo=photo;if(photo==='SH-19'&&conv==='sy'&&!s.nodes['SY-19']){s.s.HIDDEN_19=true;s.next.push({node:'SY-19',at:Date.now()+9000});}save();showApp('kakao');setTimeout(()=>chat(conv),350);};

const seBaseMsg=stMsg;stMsg=function(l,conv,first,showTime){if(!l.photo)return seBaseMsg(l,conv,first,showTime);return seBaseMsg({...l,text:'⁣'},conv,first,showTime).replace(/<div class="balloon">[^<]*<\/div>/,`<div class="balloon st-photo-balloon">${l.photo==='SH-19'?'<span class="st-memo-thumb big"><i></i><i></i><i></i></span>':'<span class="st-gray-thumb big"></span>'}</div>`);};

function seChooseEnding(){const s=SV(),n=k=>Number(s[k])||0,exposed=!!s.B_EXPOSED_AT;
 if(s.HIDDEN_19_TALK)return 'END-19';

 if(s.COMPANY_CORRECTED&&s.RECONCILE_INTENT&&!s.BREAKUP_CONFIRMED)return s.SY_ADMIT?'END-01':'END-02';
 if(s.SY_ADMIT&&s.COMPANY_CORRECTED&&s.RECONCILE_INTENT&&!s.BREAKUP_CONFIRMED&&n('SY_TRUST')>=55)return 'END-01';
 if(s.COMPANY_CORRECTED&&!s.SY_ADMIT&&!exposed&&s.RECONCILE_INTENT&&!s.BREAKUP_CONFIRMED&&n('SY_TRUST')>=55)return 'END-02';
 if(s.BREAKUP_CONFIRMED&&s.DOHUN_DATE_ACCEPTED)return 'END-03';
 if(s.BREAKUP_CONFIRMED&&s.YOUNGJAE_DATE_ACCEPTED)return 'END-05';
 if(s.BREAKUP_CONFIRMED&&n('DH_BOND')>=30&&s.DOHUN_MISSED)return 'END-04';
 if(s.BREAKUP_CONFIRMED&&n('YJ_BOND')>=30&&(s.YOUNGJAE_MISSED||s.YJ_FRIEND_ONLY))return 'END-06';
 if((s.X_PUBLIC_REPLY==='correction'||s.X_PUBLIC_REPLY==='evidence'||s.PLAYER_SELF_ACTION||s.REQUEST_CORRECTION)&&(n('EVIDENCE')>=3||s.COMPANY_CORRECTED)&&!s.RECONCILE_INTENT)return 'END-07';
 if(s.COMPANY_CORRECTED&&!s.RECONCILE_INTENT)return 'END-07';
 return 'END-08';}
const END_SCENES={
 'END-01':{conv:'sy',lines:['대사 5127','대사 5128','대사 5129']},
 'END-02':{conv:'sy',lines:['대사 5130','대사 668','대사 3002']},
 'END-03':{conv:'dh',lines:['대사 1309','대사 1310']},
 'END-04':{conv:'dh',lines:['대사 5131','대사 5132']},
 'END-05':{conv:'yj',lines:['대사 1309','대사 5133']},
 'END-06':{conv:'yj',lines:['대사 5134','대사 5135']},
 'END-07':{conv:'sb',lines:()=>SV().COMPANY_CORRECTED?['대사 5136','대사 5137','대사 5138']:['대사 1306','대사 5139','대사 5140']},
 'END-08':{conv:'sb',lines:['야','대사 901','대사 5141']},
 'END-19':{conv:'sy',lines:()=>SV().BREAKUP_CONFIRMED||SV().BREAKUP_STATED?['대사 5142','대사 5143','대사 5144']:['대사 5142','대사 5145','대사 5146']}
};
function seEndingCheck(){const s=ST(),sv=SV();if(s.ending)return;const ans=id=>s.nodes[id]?.answeredAt;
 if(sv.HIDDEN_19_TALK&&!s.endingAt){s.endingAt=Date.now()+20000;s.endingId='END-19';save();return;}if(s.day!==4)return;
 const sy110=ans('SY-110A')||ans('SY-110B');if(!sy110)return;
 if(ans('SY-110B')&&sv.LAST_CHANCE&&!sv.LAST_CHANCE_DONE){sv.LAST_CHANCE_DONE=true;save();sdDecide(true);return;}if(ans('SY-110B')&&sv.LAST_CHANCE&&sv.COMPANY_CORRECTED&&!ans('SY-110A'))return;
 if(sv.BREAKUP_CONFIRMED&&!s.nodes['DH-107']&&sv.DH_FUTURE_OPEN&&Number(sv.DH_BOND)>=30){stDeliver('DH-107');return;}
 if(sv.BREAKUP_CONFIRMED&&!s.nodes['YJ-107']&&sv.YJ_FUTURE_OPEN&&Number(sv.YJ_BOND)>=30){if(!s.nodes['DH-107']||ans('DH-107')){stDeliver('YJ-107');return;}}
 if(sv.DOHUN_DATE_ACCEPTED&&sv.YOUNGJAE_DATE_ACCEPTED&&!sv.DOUBLE_DATE_FIXED){sv.DOUBLE_DATE_FIXED=true;const yjLater=(ans('YJ-107')||0)>(ans('DH-107')||0);sv.YOUNGJAE_DATE_ACCEPTED=yjLater;sv.DOHUN_DATE_ACCEPTED=!yjLater;save();}
 const pending=['DH-107','YJ-107'].some(id=>s.nodes[id]&&!ans(id));if(pending)return;
 if(!s.endingAt){s.endingAt=Date.now()+25000;s.endingId=seChooseEnding();save();}}
function seRunEnding(){const s=ST();if(s.ending||!s.endingAt||Date.now()<s.endingAt)return;s.ending=s.endingId;const sc=END_SCENES[s.ending];if(s.ending==='END-19'){SV().SY_WEVERSE_POST=Date.now();if(!floodDnd())floodBanner('weverse','신유','대사 416');}
 if(sc){const t0=Date.now()+2500;stResolve(sc.lines).forEach((text,i)=>stPush(sc.conv,'them',text,t0+i*1800));}save();s.titleAt=Date.now()+(sc?2500+stResolve(sc.lines).length*1800+9000:4000);save();}

const END_META={
 'END-01':['재회','대사 5147','대사 5148','#d98aa4'],
 'END-02':['재회','대사 5149','대사 3006','#c99ad6'],
 'END-03':['이별','대사 1287','대사 5150','#7fb2e6'],
 'END-04':['이별','대사 5151','대사 5152','#8a9bb5'],
 'END-05':['이별','대사 1289','대사 1290','#e3b06b'],
 'END-06':['이별','대사 5153','대사 5154','#b5a58a'],
 'END-07':['이별','대사 5155','대사 5156','#86c29b'],
 'END-08':['새드','대사 5157','대사 5158','#8d8d93'],
 'END-19':['히든','대사 5159','대사 5160','#f0c35a']};
const GAME_TITLE='대사 3004';
const seGameTitle=()=>window.S2_GAME_TITLE||GAME_TITLE;
const seShareTag=()=>'#'+seGameTitle().replaceAll(' ','');
const seenEndings=()=>{try{return JSON.parse(localStorage.getItem('tus-endings')||'[]');}catch(e){return [];}};
function seCard(id){const m=END_META[id]||['','','','#999999'],seen=seenEndings();if(!seen.includes(id)){seen.push(id);try{localStorage.setItem('tus-endings',JSON.stringify(seen));}catch(e){}}
 $('.st-end-card')?.remove();const el=document.createElement('div');el.className='st-end-card';el.style.setProperty('--end',m[3]);
 el.innerHTML=`<div class="st-end-inner"><p class="st-end-game">${esc(seGameTitle())}</p><p class="st-end-kind"><b>${esc(m[0])}</b>${esc(m[1])}</p><h2>《${esc(END_TITLES[id])}》</h2><p class="st-end-line">${esc(m[2])}</p><p class="st-end-count">엔딩 ${seen.length} / ${Object.keys(END_META).length}</p>
  <div class="st-end-actions">${B('end-share-x','<svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" fill="currentColor"/></svg>X에 결과 공유하기',`data-id="${id}" class="st-end-primary"`)}${B('end-save-img','이미지로 저장',`data-id="${id}"`)}${B('endings-open','엔딩 모음')}${B('support-open','개발자의 서버비 1/N 해주기')}</div>${B('end-close','닫기','class="st-end-close"')}</div>`;
 $('.glass').append(el);requestAnimationFrame(()=>el.classList.add('on'));}
function seTitle(){const s=ST();if(!s.ending||!s.titleAt||Date.now()<s.titleAt)return;if(!s.titleShown){s.titleShown=Date.now();save();}if(!s.endCardClosed&&!$('.st-end-card'))seCard(s.ending);}
extraActions['end-close']=()=>{const s=ST(),el=$('.st-end-card');s.endCardClosed=Date.now();save();el?.classList.remove('on');setTimeout(()=>{el?.remove();if(s.ending==='END-19'){lock();setTimeout(()=>{const list=S.querySelector('.notifications');list?.insertAdjacentHTML('afterbegin',`<div class="notification"><span class="notification-app-icon">${appIcon('photos')}</span><span class="notif-body"><strong>공유 앨범</strong><small>지금</small><br>대사 5161</span></div>`);},400);}},500);};
extraActions['end-share-x']=id=>{const m=END_META[id]||[];const text=`${seGameTitle()}\n결말 [${m[0]} · ${m[1]}]\n《${END_TITLES[id]}》\n\n${seShareTag()}`;
 window.open(`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(location.origin+S3_BASE+'/')}`,'_blank','noopener');};

function seCardImage(id){const m=END_META[id]||['','','','#999999'],W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#141416');bg.addColorStop(1,'#050506');g.fillStyle=bg;g.fillRect(0,0,W,H);
 const glow=g.createRadialGradient(W/2,H*.38,40,W/2,H*.38,620);glow.addColorStop(0,m[3]+'55');glow.addColorStop(1,m[3]+'00');g.fillStyle=glow;g.fillRect(0,0,W,H);
 const F='-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';g.textAlign='center';g.textBaseline='middle';
 const localized=window.TUS_STORY===2&&I18N.locale!=='ko';
 const t=text=>localized?I18N.t(text):text;
 const cjk=localized&&['ja','zh-CN'].includes(I18N.locale);
 const wrap=(text,y,size,weight,color,maxW,lh)=>{
  g.font=`${weight} ${size}px ${F}`;g.fillStyle=color;
  const parts=cjk?Array.from(text):text.split(' '),joiner=cjk?'':' ';
  let line='';const lines=[];
  for(const part of parts){
   const candidate=line?line+joiner+part:part;
   if(line&&g.measureText(candidate).width>maxW){lines.push(line);line=part;}else line=candidate;
  }
  lines.push(line);lines.forEach((l,i)=>g.fillText(l,W/2,y+i*lh));return y+lines.length*lh;
 };
 wrap(t(seGameTitle()),210,40,500,'#9a9aa0',900,52);
 g.font=`700 44px ${F}`;const kind=`${t(m[0])}  ·  ${t(m[1])}`,kw=g.measureText(kind).width+88;g.fillStyle=m[3]+'33';g.beginPath();(g.roundRect?g.roundRect((W-kw)/2,380,kw,92,46):g.rect((W-kw)/2,380,kw,92));g.fill();g.fillStyle=m[3];g.fillText(kind,W/2,428);
 let y=wrap(`《${t(END_TITLES[id])}》`,600,84,700,'#ffffff',900,108);
 y=wrap(t(m[2]),y+70,42,400,'#d4d4d8',820,64);
 g.font=`500 38px ${F}`;g.fillStyle='#8e8e93';g.fillText(`엔딩 ${seenEndings().length} / ${Object.keys(END_META).length}`,W/2,H-210);
 g.font=`400 32px ${F}`;g.fillStyle='#636366';g.fillText(location.host,W/2,H-140);
 return new Promise(res=>c.toBlob(res,'image/png'));}
extraActions['end-save-img']=async id=>{const blob=await seCardImage(id);if(!blob)return;const file=new File([blob],`ending-${id}.png`,{type:'image/png'});
 if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return;}catch(e){if(e?.name==='AbortError')return;}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000);};
sdEndingCheck=function(){seEndingCheck();seRunEnding();seTitle();};

const seBaseArtist=wvArtistPosts;wvArtistPosts=function(){const base=seBaseArtist();if(!SV().SY_WEVERSE_POST)return base;return [{id:'artist-shinyu-19',name:'신유',date:'방금',text:'대사 5162',avatar:'html-member-shinyu',artist:true,member:'shinyu'},...base];};

const seBaseWvHome=wvHome;wvHome=function(){const html=seBaseWvHome();if(!SV().SY_WEVERSE_POST)return html;const p=wvFindPost('artist-shinyu-19');return p?html.replace('<h2>From TWS</h2>','<h2>From TWS</h2>'+wvPostCard(p)):html;};
let seOpenPost='';const seBaseBanner=floodBanner;floodBanner=function(app,title,text){seBaseBanner.apply(this,arguments);const el=document.getElementById('flood-banner');if(el){if(app==='weverse'&&title==='신유'&&SV().SY_WEVERSE_POST)el.dataset.wvpost='artist-shinyu-19';else delete el.dataset.wvpost;if(!el.dataset.seHook){el.dataset.seHook='1';el.addEventListener('click',()=>{seOpenPost=el.dataset.wvpost||'';},true);}}};
const seBaseWvRoute=extraRoutes.weverse;extraRoutes.weverse=function(){const r=seBaseWvRoute.apply(this,arguments);if(seOpenPost){const id=seOpenPost;seOpenPost='';closeOverlay?.();extraActions['wv-post'](id);}return r;};

STORY_NODES['SY-END02']={conv:'sy',lines:['대사 5130','대사 668','대사 3002'],choices:[
 {t:'응',r:['진짜?','대사 5163','대사 5164']},
 {t:'대사 5165',r:['대사 1139','대사 3003']}]};
{const run0=seRunEnding;seRunEnding=function(){const s=ST();if(s.ending||!s.endingAt||Date.now()<s.endingAt||s.endingId!=='END-02')return run0.apply(this,arguments);
  s.ending='END-02';s.titleAt=Number.MAX_SAFE_INTEGER;(s.next=s.next||[]).push({node:'SY-END02',at:Date.now()+2500});save();};
 setInterval(()=>{const s=typeof ST==='function'?ST():null;if(!s||s.ending!=='END-02'||s.titleAt!==Number.MAX_SAFE_INTEGER)return;const n=s.nodes?.['SY-END02'];
  if(!n){const q=(s.next||[]).find(x=>x.node==='SY-END02');if(!q){(s.next=s.next||[]).push({node:'SY-END02',at:Date.now()+1500});save();}else if(Date.now()>=q.at){s.next=s.next.filter(x=>x!==q);stDeliver('SY-END02');save();}return;}
  if(!n?.answeredAt)return;
  const last=Math.max(0,...(s.log?.sy||[]).map(l=>l.showAt||0));if(Date.now()>last+400){s.titleAt=Math.max(Date.now(),last)+6000;save();}},1000);}

(()=>{const lang=()=>{try{return localStorage.getItem('unfinished-language-v1')||'ko';}catch(e){return 'ko';}},ja=()=>lang()==='ja';
 const L=()=>lang()==='en'?{again:'Start over',warn:'대사 5166',go:'Start over',no:'Cancel'}:lang()==='zh-CN'?{again:'대사 5167',warn:'대사 5168',go:'대사 5169',no:'取消'}:ja()?{again:'대사 5170',warn:'대사 5171',go:'대사 5172',no:'대사 5173'}:{again:'처음부터 다시 하기',warn:'대사 5174',go:'다시 하기',no:'취소'};
 const ended=()=>{try{const s=ST();return !!(s?.ending&&s.titleShown);}catch(e){return false;}};
 const card0=seCard;seCard=function(id){const r=card0.apply(this,arguments);const box=$('.st-end-card .st-end-actions');if(box&&!box.querySelector('[data-a="end-again"]'))box.insertAdjacentHTML('beforeend',B('end-again',L().again));return r;};
 extraActions['end-again']=()=>{const box=$('.st-end-card .st-end-actions');if(!box)return;const t=L();box.innerHTML=`<p class="st-end-warn">${esc(t.warn)}</p>${B('reset',t.go,'class="st-end-primary"')}${B('end-again-cancel',t.no)}`;};
 extraActions['end-again-cancel']=()=>{const s=ST();$('.st-end-card')?.remove();seCard(s.ending);$('.st-end-card')?.classList.add('on');};
 const veil=()=>{const v=document.getElementById('pause-veil');if(!v||v.dataset.again||!ended())return;v.dataset.again='1';const t=L(),resume=v.querySelector('button');
  const col=document.createElement('div');col.style.cssText='display:flex;flex-direction:column;align-items:center;gap:12px;max-width:280px;text-align:center';resume.replaceWith(col);col.append(resume);
  const again=document.createElement('button');again.type='button';again.textContent=t.again;again.style.cssText='padding:10px 22px;border:0;border-radius:999px;background:rgba(255,255,255,.18);color:#fff;font:600 15px -apple-system,BlinkMacSystemFont,sans-serif;cursor:pointer';
  again.addEventListener('click',()=>{col.innerHTML='';const p=document.createElement('p');p.textContent=t.warn;p.style.cssText='margin:0 0 4px;color:#fff;font:500 14px/1.5 -apple-system,BlinkMacSystemFont,sans-serif';
   const go=document.createElement('button');go.type='button';go.textContent=t.go;go.style.cssText=resume.style.cssText;go.addEventListener('click',()=>extraActions.reset());
   const no=document.createElement('button');no.type='button';no.textContent=t.no;no.style.cssText='border:0;background:none;color:#d1d1d6;font:500 15px -apple-system,sans-serif;padding:6px 14px;cursor:pointer';no.addEventListener('click',()=>{col.innerHTML='';col.append(resume,again);});
   col.append(p,go,no);});
  col.append(again);};
 new MutationObserver(veil).observe(document.body,{childList:true});veil();})();

{const P={
 dh:{food:['대사 5175','대사 5176','대사 5177'],couple:['대사 5178','대사 5179'],other:['대사 5180','대사 5181']},
 sy:{food:['대사 5182','대사 5183'],couple:['대사 5184','대사 5185'],other:['대사 4890','대사 5186']},
 yj:{food:['대사 5187','대사 5188'],couple:['대사 5189','대사 5190'],other:['대사 5191','대사 5192']},
 sb:{food:['대사 5193','대사 5194'],couple:['대사 5195','대사 5196'],other:['대사 5197','대사 5198']}};
 const FOOD=['daily-01','daily-02','daily-04','daily-05','daily-10','daily-11'];
 const kind=p=>FOOD.includes(p)?'food':(/^PHOTO-00|^SH-/.test(p||'')||(prefs.photoHidden||[]).includes(p))?'couple':'other';
 const share=extraActions['st-share-to'];extraActions['st-share-to']=(conv,el)=>{const photo=el?.dataset?.photo,s=ST();const r=share(conv,el);
  try{if(!P[conv]||photo==='SH-19'||!s.startedAt||s.ending)return r;if(conv==='sy'&&(s.s.BREAKUP_STATED||s.s.BREAKUP_CONFIRMED))return r;
   s.s.PHOTO_REACT=s.s.PHOTO_REACT||{};if(Date.now()-(s.s.PHOTO_REACT[conv]||0)<120000)return r;s.s.PHOTO_REACT[conv]=Date.now();
   const lines=P[conv][kind(photo)],t=Date.now()+4000;lines.forEach((l,i)=>stPush(conv,'them',l,t+i*1400));save();}catch(e){}
  return r;};
 if(typeof I18N!=='undefined'){const T={'대사 5175':['대사 5199','대사 5200','대사 5201'],'대사 5176':['대사 5202','대사 5203','대사 5204'],
  '대사 5177':['대사 5205','대사 5206','대사 5207'],'대사 5178':['…why send this to me','대사 5208','대사 5209'],
  '대사 5179':['대사 5210','대사 5211','대사 5212'],'이건 뭐야 ㅋㅋ':['What’s this lol','대사 614','대사 615'],
  '대사 5181':['대사 5213','대사 5214','대사 5215'],'맛있어 보인다':['Looks good','대사 5216','대사 5217'],
  '대사 5183':['Don’t skip meals','대사 5218','대사 5219'],'예시 문장':['That’s from that day','대사 5220','대사 5221'],
  '대사 5185':['You still have it','대사 5222','대사 5223'],'사진 봤어':['Saw the photo','대사 5224','대사 5225'],'대사 5186':['…thanks for sending it','대사 5226','대사 5227'],
  '오 맛있겠다':['Oh, that looks good','대사 5228','대사 5229'],'대사 5188':['대사 5230','대사 5231','대사 5232'],
  '대사 5189':['대사 5233','대사 5234','대사 5235'],'대사 5190':['대사 5236','대사 5237','대사 5238'],
  '사진 잘 봤어':['Got the photo','대사 5224','대사 5239'],'대사 5192':['대사 5240','대사 5241','대사 5242'],
  '대사 5193':['대사 5243','대사 5244','대사 5245'],'대사 5194':['대사 5246','대사 5247','대사 5248'],
  '대사 5195':['대사 5249','대사 5250','대사 5251'],'대사 5196':['대사 5252','대사 5253','대사 5254'],
  '뭐야 이 사진 ㅋㅋ':['대사 5255','대사 5256','대사 5257'],'갑자기?':['Out of nowhere?','急に？','突然？']};
  const en={},ja={},zh={};for(const [k,[e,j,z]] of Object.entries(T)){en[k]=e;ja[k]=j;zh[k]=z;}I18N.register('en',en);I18N.register('ja',ja);I18N.register('zh-CN',zh);}}
if(typeof I18N!=='undefined'){const k='대사 5174';I18N.register('en',{[k]:'대사 5166'});I18N.register('ja',{[k]:'대사 5258'});I18N.register('zh-CN',{[k]:'대사 5168'});}

(()=>{if(window.TUS_STORY===2)return;const fix=()=>{try{const s=ST();if(s.ending!=='END-08'||s.reunionRedone)return;const sv=SV();
 if(!(sv.COMPANY_CORRECTED&&sv.RECONCILE_INTENT&&!sv.BREAKUP_CONFIRMED))return;const id=seChooseEnding();if(id==='END-08')return;
 s.reunionRedone=Date.now();s.ending=null;s.endingId=id;s.endingAt=Date.now()+4000;s.titleShown=false;delete s.titleAt;delete s.endCardClosed;
 document.querySelector('.st-end-card')?.remove();save();}catch(e){window.__reunionErr=String(e);}};let n=0;const iv=setInterval(()=>{fix();if(++n>=15)clearInterval(iv);},2000);})();
