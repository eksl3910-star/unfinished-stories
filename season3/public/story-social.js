

const SS_DEF='assets/instagram/reference/avatar-default.webp';
function ssRand(i,salt){let h=(i+7)*2654435761^salt*40503;h=Math.imul(h^(h>>>15),2246822507);h^=h>>>13;return ((h>>>0)%100000)/100000;}
function ssPick(pool,i,salt){return pool[Math.floor(ssRand(i,salt)*pool.length)];}
const SS_NAMES=['대사 3891','대사 6155','대사 6156','대사 6157','대사 6158','대사 6159','대사 6160','대사 6161','대사 6162','대사 6163','대사 6164','대사 6165','대사 6166','대사 6167','대사 6168','대사 4376','대사 6169','대사 6170'];
SS_NAMES.forEach((n,i)=>{X_ACCOUNTS['ss'+i]={name:n,handle:['work_today','cat_butler_','fan_stamina','ramen_now','rainy_love','no_mintchoco','dawn_walker','drama_backlog','cafe_study_','hangang_run','cvs_new','tteok_judge','tudung_1y','playlist_maker','bus_thanks','wait_weekend','half_day_off','late_snack_fail'][i],tone:['#7a8aa0','#a08a6a','#6a8aa0','#a06a6a','#6a7aa0','#6aa08a','#8a6aa0','#a0906a','#6a9aa0','#7aa06a','#a06a8a','#a07a6a','#6f86b7','#8aa06a','#6a6aa0','#a0a06a','#906aa0','#a06a7a'][i]};});

const SS_DAILY=['대사 6171','대사 6172','대사 6173','대사 6174','대사 6175','대사 6176','대사 6177','대사 6178','대사 6179','대사 6180','대사 6181','대사 6182','대사 6183','대사 6184','대사 6185','대사 6186','대사 6187','대사 6188','대사 6189','대사 6190'];
const SS_ME_EARLY=['대사 6191','대사 6192','대사 6193','대사 6194','대사 6195','대사 6196'];
const SS_ME_LATE=['대사 6197','대사 6198','대사 6199','대사 6200','대사 6201','대사 6202','대사 6203','대사 6204','대사 6205','대사 6206','대사 6207','대사 6208'];
function ssAbsStage(k){return ST().stageAt?.[k];}
function ssRolling(){const now=stAbs(),out=[],s1=ssAbsStage(1),s2=ssAbsStage(2),s3=ssAbsStage(3);if(s1===undefined)return out;
 SS_DAILY.forEach((t,i)=>{const at=s1+6+i*37;if(at<=now)out.push({id:'ssd'+i,by:'ss'+(i%SS_NAMES.length),text:t,_at:at,stats:[Math.floor(ssRand(i,1)*20),Math.floor(ssRand(i,2)*40),Math.floor(ssRand(i,3)*300)+8,'0'],_views:Math.floor(ssRand(i,4)*9000)+300,daily:true});});
 if(s2!==undefined){const pool=[...SS_ME_EARLY,...(s3!==undefined?SS_ME_LATE:[])];pool.forEach((t,i)=>{const base=i<SS_ME_EARLY.length?s2+18+i*31:s3+20+(i-SS_ME_EARLY.length)*27;if(base<=now)out.push({id:'ssm'+i,by:'ss'+((i*5+3)%SS_NAMES.length),text:t,_at:base,stats:[Math.floor(ssRand(i,5)*80)+3,Math.floor(ssRand(i,6)*600)+10,Math.floor(ssRand(i,7)*2400)+30,'0'],_views:Math.floor(ssRand(i,8)*90000)+2000});});}
 for(const q of xs.quotes||[])if(q.at<=now)out.push({id:q.id,by:q.by,text:q.text,_at:q.at,quoteMine:q.mine,stats:q.stats,_views:q.views});
 return out.map(p=>{const age=now-p._at,f=Math.min(1,Math.pow((age+1.5)/120,.75));return {...p,ago:tmAgo(age),stats:[Math.round(p.stats[0]*f),Math.round(p.stats[1]*f),Math.round(p.stats[2]*f),xCount(Math.max(1,Math.round(p._views*f)))]};});}
const ssBaseXPosts=xPosts;xPosts=function(){const base=ssBaseXPosts();if(xStage()<1)return base;const mine=base.filter(p=>p.by==='me'),react=base.filter(p=>p.react),rest=base.filter(p=>p.by!=='me'&&!p.react);const roll=ssRolling();const timed=[...rest.filter(p=>p._at!==undefined),...roll].sort((a,b)=>b._at-a._at);return [...mine,...react,...timed,...rest.filter(p=>p._at===undefined)];};

const ssBaseMedia=xMedia;xMedia=function(p){let h='';if(p.img)h+=`<div class="x-media x-photo"><img src="${esc(p.img)}" alt=""></div>`;if(p.quoteMine){const m=xs.mine.find(x=>x.id===p.quoteMine);if(m)h+=`<div class="x-quote x-quote-mine"><span class="x-quote-head">${xAvatar('me','sm')}<b>${esc(state.name||'나')}</b><small>@${esc(playerId())}</small></span><span class="x-quote-title">${esc(String(m.text).replace(/​/g,''))}</span>${m.img?`<img class="x-quote-img" src="${esc(m.img)}" alt="">`:''}</div>`;}return h+ssBaseMedia(p);};

const SS_REPLY_STORY=['대사 6209','대사 1771','222','대사 6210','대사 6211','대사 6212','대사 1759','대사 6213','대사 6214','대사 6215','ㄹㅇ…','대사 6216','대사 6217','대사 6218','대사 6219'];
const SS_REPLY_DAILY=['ㅋㅋㅋㅋ 공감','대사 3038','대사 5187','대사 3821','대사 6220','대사 3344','ㅠㅠ','최고','ㅋㅋㅋㅋㅋㅋ','대사 4025'];
const SS_REPLY_ME=['대사 3847','대사 3843','대사 3844','대사 6221','대사 3846','대사 3839','대사 3845','대사 3836','대사 3837','대사 3838','대사 3840','대사 3841'];
function ssReplies(p){if(!p||p.by==='me'&&!xs.mine.some(m=>m.id===p.id))return [];const story=!!p.stage||String(p.id).startsWith('ssm'),mineP=p.by==='me';const pool=mineP?SS_REPLY_ME:story?SS_REPLY_STORY:SS_REPLY_DAILY;const n=mineP?Math.min(12,2+Math.floor((Date.now()-Number(String(p.id).replace(/\D/g,'')||Date.now()))/20000)):3+Math.floor(ssRand(String(p.id).length,9)*4);const out=[];for(let i=0;i<n;i++){const h=floodHandle(i+String(p.id).length*13,51);out.push({h,text:ssPick(pool,i+String(p.id).charCodeAt(0),53),ago:mineP?tmAgo(i*2):`${1+i*3}분`});}return out;}
const ssBaseDetail=xDetail;xDetail=function(id){ssBaseDetail(id);const p=xFind(id);const box=S.querySelector('.x-detail');if(!p||!box)return;const a=xAccount(p.by);const rows=ssReplies(p).map(r=>`<article class="x-post x-reply-row"><span class="x-avatar x-default" style="--x-tone:#8899a6"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="15" r="7"/><path d="M6 36c1.5-8 7-12 14-12s12.5 4 14 12"/></svg></span><div class="x-body"><span class="x-meta"><b class="x-name">${esc(r.h)}</b><span class="x-handle">@${esc(r.h)} · ${esc(r.ago)}</span></span><span class="x-reply-to">@${esc(p.by==='me'?playerId():a.handle)} 대사 1587</span><span class="x-text">${esc(r.text)}</span></div></article>`).join('');box.insertAdjacentHTML('afterend',rows);};

const SS_Q={
 'X-OWN-01':['대사 3977','대사 3978','대사 3979','대사 3980'],
 'X-OWN-02':['대사 3983','대사 3984','대사 3985','대사 3986'],
 'X-OWN-03':['대사 3989','대사 3990','대사 3991','대사 3992'],
 'X-OWN-04':['대사 3995','대사 3996','대사 3997'],
 photo:['대사 6222','대사 6223','대사 6224','대사 6225'],
 daily:['대사 4039','대사 6226','대사 6227']};
function ssScheduleQuotes(m,kind){xs.quotes=xs.quotes||[];const now=stAbs(),pool=SS_Q[kind]||SS_Q.daily;let gap=0;pool.forEach((t,i)=>{const id='q'+m.id+'-'+i;gap+=1+Math.floor(Math.random()*(i<2?4:14));if(xs.quotes.some(q=>q.id===id))return;const big=kind==='X-OWN-03'||kind==='photo'||kind==='X-OWN-02';xs.quotes.push({id,mine:m.id,by:'ss'+((i*7+String(m.id).length)%SS_NAMES.length),text:t,at:Math.floor(now)+gap,stats:[Math.floor(Math.random()*90)+5,Math.floor(Math.random()*(big?3000:600))+20,Math.floor(Math.random()*(big?9000:1500))+40,'0'],views:Math.floor(Math.random()*(big?400000:60000))+5000});});xSave();}

X_NOTIFICATIONS.unshift({kind:'quote-mine',stage:0,get id(){return 'qn-'+(xs.quotes||[]).filter(q=>q.at<=stAbs()).length;},get by(){const q=(xs.quotes||[]).filter(q=>q.at<=stAbs()).at(-1);return q?.by||'ss0';},get text(){const n=(xs.quotes||[]).filter(q=>q.at<=stAbs()).length;return (n>1?`님 외 ${n-1}명이 `:'님이 ')+'대사 6228';},ago:'방금'});
const ssBaseLive=xLive;xLive=function(list){return ssBaseLive(list).filter(n=>n.kind!=='quote-mine'||(xs.quotes||[]).some(q=>q.at<=stAbs()));};

let ssAttach=null,ssHiddenOk=false;
const ssBaseComposer=xComposer;xComposer=function(mode='post',id=''){ssAttach=null;ssBaseComposer(mode,id);const tools=O.querySelector('.x-compose-tools');const imgBtn=tools?.querySelector('[aria-label="image"]');if(imgBtn){imgBtn.dataset.a='ss-attach';}tools?.insertAdjacentHTML('beforebegin','<div class="ss-attach-preview" id="ss-attach-preview"></div>');};
function ssPreview(){const box=$('#ss-attach-preview');if(!box)return;box.innerHTML=ssAttach?`<div class="ss-thumb"><img src="${esc(ssAttach.src)}" alt="">${B('ss-attach-clear','×','aria-label="사진 삭제"')}</div>`:'';const pub=$('#x-publish');if(pub)pub.disabled=!ssAttach&&!$('#x-compose-text')?.value.trim();}
extraActions['ss-attach-clear']=()=>{ssAttach=null;ssPreview();};
extraActions['ss-attach']=()=>{const box=O.querySelector('.x-compose-sheet');if(!box)return;let p=box.querySelector('.ss-picker');if(p){p.remove();return;}const lib=photoData.filter(x=>!state.deleted.includes(x.id)&&MEDIA.photos?.[x.id]);const hidden=new Set(prefs.photoHidden||[]);
 box.insertAdjacentHTML('beforeend',`<div class="ss-picker"><div class="ss-picker-head"><b>최근 항목</b>${B('ss-camera',xi('image')+'카메라','class="ss-cam"')}</div><div class="ss-grid">${lib.map(x=>B('ss-pick',`<img src="${esc(MEDIA.photos[x.id])}" alt="">${hidden.has(x.id)&&!ssHiddenOk?'<i class="ss-lock"></i>':''}`,`data-id="${x.id}"`)).join('')}</div></div>`);};
extraActions['ss-pick']=id=>{const hidden=(prefs.photoHidden||[]).includes(id);if(hidden&&!ssHiddenOk){const pk=O.querySelector('.ss-picker');if(!pk||pk.querySelector('.ss-pin'))return;pk.insertAdjacentHTML('afterbegin',`<form class="ss-pin"><span>가려진 항목</span><input type="password" inputmode="numeric" maxlength="4" placeholder="암호" aria-label="암호" autocomplete="off"></form>`);const f=pk.querySelector('.ss-pin'),inp=f.querySelector('input');inp.focus();inp.addEventListener('input',()=>{if(inp.value.length<4)return;if(inp.value===String(state.birthday||'').replace('-','')){ssHiddenOk=true;f.remove();pk.querySelectorAll('.ss-lock').forEach(l=>l.remove());}else{f.classList.add('wrong');inp.value='';setTimeout(()=>f.classList.remove('wrong'),400);}});f.addEventListener('submit',e=>e.preventDefault());return;}ssAttach={src:MEDIA.photos[id],photo:id,hidden};O.querySelector('.ss-picker')?.remove();ssPreview();};
extraActions['ss-camera']=()=>{const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.capture='environment';inp.onchange=()=>{const f=inp.files?.[0];if(!f)return;const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,900/Math.max(img.width,img.height));c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);ssAttach={src:c.toDataURL('image/jpeg',.8),camera:true};URL.revokeObjectURL(img.src);O.querySelector('.ss-picker')?.remove();ssPreview();};img.src=URL.createObjectURL(f);};inp.click();};
document.addEventListener('input',e=>{if(e.target?.id==='x-compose-text')ssPreview();});
const ssBasePublish=extraActions['x-publish'];extraActions['x-publish']=(...a)=>{const ta=$('#x-compose-text');if(!ta)return ssBasePublish(...a);const text=ta.value.trim(),att=ssAttach,mode=O.dataset.xMode;if(!text&&att)ta.value='​';const own=X_OWN.find(o=>o[1]===text);const before=xs.mine[0]?.id;ssBasePublish(...a);const m=xs.mine[0];if(!m||m.id===before||mode!=='post')return;if(att){m.img=att.src;m.photo=att.photo||'';xSave();}
 const couple=att&&(att.hidden||/PHOTO-00[1-6]|PHOTO-009|fourcut/i.test(att.photo||''));if(couple&&!SV().DONE_PHOTO_POST){SV().DONE_PHOTO_POST=true;stApply({X_PUBLIC_REPLY:'evidence',PHOTO_SHARED:true,PUBLIC_HEAT:15,COMPANY_PRESSURE:7,EVIDENCE:2});save();}
 if(own)ssScheduleQuotes(m,own[0]);else if(att&&!att.camera)ssScheduleQuotes(m,couple?'photo':'daily');xHome();};

const SS_IG_FAN=['대사 6229','대사 6230','대사 6231','대사 6232','대사 6233','대사 6234','대사 6235','🧡🧡🧡','대사 6236','대사 6237'];
const SS_IG_SCANDAL=['대사 901','대사 6238','대사 6239','대사 6240','대사 6241','대사 6242','대사 6243'];
const SS_IG_A=['대사 3864','대사 4040','대사 6244','대사 3865','대사 3709','대사 3866','대사 3867','대사 3859'];
const SS_IG_B=['대사 3883','대사 3884','대사 3538','대사 3885','대사 3886','대사 3887'];

const SY_POST_COMMENTS={
 'SY-IG1':['대사 6245','대사 6246','대사 6247','대사 6248','대사 6249','대사 6250','대사 6251','대사 6252','대사 6253','대사 6254'],
 'SY-IG2':['대사 6255','대사 6256','대사 6257','대사 6258','대사 6259','대사 6260','대사 6261','대사 6262','대사 6263','대사 6264'],
 'SY-IG3':['대사 6265','대사 6266','대사 6267','대사 6268','대사 6269','대사 6270','대사 6271','대사 6272','대사 6273','🍂🍂🍂'],
 'SY-IG4':['대사 6274','대사 6275','대사 6276','대사 6277','대사 6278','대사 6279','대사 6280','대사 6281','대사 6282','대사 6283'],
 'SY-IG5':['대사 6284','대사 6285','대사 6286','대사 6287','대사 6288','대사 6289','대사 6290','대사 6291','HAPPY SHINYU DAY 🤍','대사 6292']};
function ssIgRows(p){if(p.author==='sy'&&SY_POST_COMMENTS[p.id]){const own=SY_POST_COMMENTS[p.id],k=Number(String(p.id).slice(-1))||1,st=xStage();
  const texts=st>=1&&p.day===-8?own.flatMap((t,i)=>i<SS_IG_SCANDAL.length?[SS_IG_SCANDAL[i],t]:[t]):own;
  return texts.map((text,i)=>({alias:floodHandle(i*3+k*41,61+k),avatar:SS_DEF,age:`${1+i}일`,text,likes:String(Math.floor(ssRand(i+k*13,61)*9000))}));}
 return ssIgRowsBase(p);}
function ssIgRowsBase(p){const st=xStage();let pool=[],n=0,salt=61;if(p.author==='sy'){pool=SS_IG_FAN;n=8;if(st>=1&&p.day===-8){pool=[...SS_IG_SCANDAL,...SS_IG_FAN];n=12;salt=63;}}else if(p.author==='me'&&String(p.id).startsWith('A-')&&st>=3){pool=SS_IG_A;n=6+Math.min(10,Math.floor(((privOn('ig')&&flood.priv.ig.sinceAbs?Math.min(stAbs(),flood.priv.ig.sinceAbs):stAbs())-(ST().stageAt?.[3]||0))/15));salt=65;pool=pool.filter(t=>privLineOk(t,false));}else if(p.author==='me'&&String(p.id).startsWith('B-')&&ig.bExposed){pool=SS_IG_B;n=8;salt=67;}if(!n)return null;
 return Array.from({length:n},(_,i)=>({alias:floodHandle(i+String(p.id).length*7,salt),avatar:SS_DEF,age:p.author==='me'?tmAgo(i*3+1)+'':`${1+i}일`,text:ssPick(pool,i+String(p.id).charCodeAt(2),salt+1),likes:String(Math.floor(ssRand(i,salt)*(p.author==='sy'?9000:40)))}));}
const ssBaseAll=igAllPosts;igAllPosts=function(){return ssBaseAll().map(p=>{const rows=ssIgRows(p);return rows?{...p,commentRows:rows,comments:Math.max(p.comments||0,rows.length)}:p;});};

const SS_NICK=['민지','하늘','유진','서연','지우','예린','소희','다은','채원','윤아','수아','하린','지민','은서','나연','','','',''];
function ssFollowerHandles(id,n){if(id==='me'){const p=flood.priv?.ig;const arrivals=privArrivals('ig');const accepted=p?.on?p.acc.slice().reverse():[];const fresh=p?.on?accepted:Array.from({length:Math.max(0,arrivals-(p?.decTotal||0))},(_,i)=>arrivals-1-i);const list=fresh.slice(0,n).map(i=>floodHandle(i,9));for(let i=0;list.length<n&&i<128;i++)list.push(floodHandle(i,71));return list;}return Array.from({length:n},(_,i)=>floodHandle(i,id.charCodeAt(0)+80));}
const ssBaseList=igListAccounts;igListAccounts=function(id,which){if(which!=='followers'||!(id==='me'||['sy','dh','yj'].includes(id)))return ssBaseList(id,which);igRemember();const total=id==='me'?(ig.acct==='B'?2:floodFollowers().ig):Infinity;let shown=0;const page=60;
 const row=(h,i)=>`<div class="ig-account-row ss-follower">${igAvatar('unknown')}<span><strong>${esc(h)}</strong><small>${esc(ssPick(SS_NICK,i,77))}</small></span>${id==='me'?B('ss-noop','삭제','class="ss-remove"'):''}</div>`;
 const more=()=>{const n=Math.min(total,shown+page);const hs=id==='me'&&ig.acct==='B'?['hwan.n0','soobin_bin'].slice(0,n):ssFollowerHandles(id,n);const box=$('#ig-account-list');if(!box)return;box.insertAdjacentHTML('beforeend',hs.slice(shown).map((h,i)=>row(h,shown+i)).join(''));shown=n;};
 igRender(`<nav class="ig-follow-tabs"><b>팔로워</b></nav><div class="ig-list-search">${igGlyph('search')}<input id="ig-list-query" aria-label="팔로워 검색" placeholder="검색"></div><div class="content ig-main-scroll" id="ig-account-list"></div>`,{route:'ig-follow-list',header:igTop(igAccount(id).handle,'back')});more();const box=$('#ig-account-list');box?.addEventListener('scroll',()=>{if(box.scrollTop+box.clientHeight>box.scrollHeight-400&&shown<total)more();});
 $('#ig-list-query')?.addEventListener('input',e=>{const q=e.target.value.trim();box.querySelectorAll('.ss-follower').forEach(r=>r.hidden=!!q&&!r.textContent.includes(q));});};
extraActions['ig-followers']=id=>igListAccounts(id,'followers');extraActions['ss-noop']=()=>{};
