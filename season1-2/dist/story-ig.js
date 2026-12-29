

ig.acct=ig.acct==='B'?'B':'A';ig.bPrivate=ig.bPrivate!==false;ig.archived=Array.isArray(ig.archived)?ig.archived:[];ig.bExposed=ig.bExposed?(typeof ig.bExposed==='number'?ig.bExposed:(ST().s?.B_EXPOSED_AT||Date.now())):0;

if(ST().s?.PRIVATE_PUBLIC)ig.bPrivate=false;if(ST().s?.B_EXPOSED_AT&&!ig.bExposed)ig.bExposed=ST().s.B_EXPOSED_AT;
try{if(ig.profile.handle&&ig.profile.handle===igHandleB())delete ig.profile.handle;if(ig.profile.bio==='우리만 아는 일상 ☁️')delete ig.profile.bio;}catch(e){}
const igHandleOfB=()=>ig.profileB?.handle||igHandleB();
function igHandleB(){const base=playerId().replace(/\d+$/,'');const mm=String(state.birthday||'00-00').slice(0,2);return `${base}.${mm}__`;}
const IG_STORY_POSTS=[
 {id:'A-P01',acct:'A',day:-42,caption:'대사 5397',likes:31,comments:2,slot:'IMG-02-1'},
 {id:'A-P02',acct:'A',day:-30,caption:'대사 4595',likes:27,comments:1,slot:'IMG-02-2'},
 {id:'A-P03',acct:'A',day:-21,caption:'대사 4596',likes:35,comments:3,slot:'IMG-02-3'},
 {id:'A-P04',acct:'A',day:-7,caption:'대사 930',likes:44,comments:5,slot:'IMG-02-4'},
 {id:'A-P05',acct:'A',day:-1,caption:'대사 5398',likes:22,comments:1,slot:'IMG-02-5'},
 {id:'B-P01',acct:'B',day:-600,caption:'처음 🌙',likes:2,comments:1,slot:'IMG-03-1',proof:true},
 {id:'B-P02',acct:'B',day:-480,caption:'대사 1835',likes:2,comments:1,slot:'IMG-03-2',proof:true},
 {id:'B-P03',acct:'B',day:-250,caption:'대사 4599',likes:2,comments:2,slot:'IMG-03-3',proof:true},
 {id:'B-P04',acct:'B',day:-100,caption:'대사 1837',likes:2,comments:0,slot:'IMG-03-4',proof:true},
 {id:'B-P05',acct:'B',day:-15,caption:'요즘',likes:2,comments:1,slot:'IMG-03-5',proof:true},
 {id:'B-P06',acct:'B',day:-1,caption:'대사 5399',likes:1,comments:0,slot:'IMG-03-6',proof:false}
];
function igStoryDate(day){const d=stDayDate(day);return day>=-6?`${-day}일 전`:`${d.getMonth()+1}월 ${d.getDate()}일`;}

const sigBaseAccount=igAccount;igAccount=function(id){if(id==='me'){const a=sigBaseAccount('me');return ig.acct==='B'?{...a,name:ig.profileB?.name||a.name,handle:igHandleOfB(),bio:ig.profileB?.bio??'대사 5400'}:{...a,handle:a.handle,bio:a.bio||''};}return sigBaseAccount(id);};

const IG_B_LIKE_SHARE={'B-P01':.24,'B-P02':.31,'B-P03':.46,'B-P04':.22,'B-P05':.27,'B-P06':.12,'B-P07':.1};
function igBLikes(p){if(!ig.bExposed)return p.likes;const sec=Math.max(0,((ig.bPrivate?ig.bHiddenAt||ig.bExposed:Date.now())-ig.bExposed)/1000);return p.likes+Math.floor(48000*(IG_B_LIKE_SHARE[p.id]||0)*(1-Math.exp(-sec/900)));}

const IG_A_LIKE_SHARE={'A-P01':.2,'A-P02':.16,'A-P03':.28,'A-P04':.45,'A-P05':.22};
function igALikes(p){return p.likes+Math.floor((typeof privFollowers==='function'?privFollowers('ig'):0)*(IG_A_LIKE_SHARE[p.id]||.2));}
const sigBaseAll=igAllPosts;igAllPosts=function(){const base=sigBaseAll().filter(p=>p.author!=='me'||(p.acct||'A')===ig.acct);const story=IG_STORY_POSTS.filter(p=>p.acct===ig.acct&&!ig.archived.includes(p.id)).map(p=>({...p,likes:p.acct==='B'?igBLikes(p):igALikes(p),author:'me',date:igStoryDate(p.day)}));return [...base,...story];};

const sigBaseCreatePhoto=igCreatePhoto;igCreatePhoto=function(id){sigBaseCreatePhoto(id);const f=$('#ig-publish-form');if(!f)return;f.addEventListener('submit',()=>{setTimeout(()=>{const p=ig.posts[0];if(p&&!p.acct){p.acct=ig.acct;saveIG();}},0);});};
const sigBaseMedia=igMedia;igMedia=function(p,cls=''){if(p.slot)return MEDIA.photos?.[p.slot]?`<div class="ig-local-photo ${cls}">${image(p.slot)}</div>`:`<div class="ig-slot ${cls}" data-asset="${p.slot}"></div>`;return sigBaseMedia(p,cls);};

const sigBaseProfile=igProfile;igProfile=function(id='me',section){sigBaseProfile(id,section);if(id!=='me')return;const h=S.querySelector('.ig-profile-header h1');if(!h)return;const priv=ig.acct==='B'?ig.bPrivate:ig.profile.private;h.innerHTML=`${priv?'<i class="ig-lock" aria-hidden="true"></i>':''}${esc(igAccount('me').handle)}<span>⌄</span>`;h.setAttribute('role','button');h.dataset.a='ig-switch';h.tabIndex=0;};

extraActions['ig-switch']=()=>{const CHECK='<svg class="ig-sw-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#0a66e8"/><path d="m7.2 12.3 3.2 3.2 6.4-6.6" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';const row=(k,handle)=>B('ig-switch-to',`${igAvatar('me')}<span>${esc(handle)}</span>${ig.acct===k?CHECK:''}`,`data-id="${k}" class="ig-switch-row"`);igOverlay(`<div class="ig-switch-sheet"><i class="ig-sw-grab"></i><div class="ig-sw-card">${row('A',sigBaseAccount('me').handle)}${row('B',igHandleOfB())}${B('dismiss','<span class="ig-plus"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span>Instagram 계정 추가</span>','class="ig-switch-row"')}</div></div>`);};
extraActions['ig-switch-to']=k=>{if(ig.acct===k){closeOverlay();S.inert=false;return;}ig.acct=k;saveIG();closeOverlay();S.inert=false;igProfile('me');};

const sigBaseSettings=igSettings;igSettings=function(){sigBaseSettings();if(ig.acct!=='B')return;const b=S.querySelector('[data-a="ig-private"]');if(b){b.dataset.a='ig-b-private';b.querySelector('span').textContent=ig.bPrivate?'비공개':'공개';}};
extraActions['ig-b-private']=()=>{if(ig.bPrivate){igOverlay(`<header><h2>대사 5401</h2></header><ul class="priv-points"><li>대사 5402</li><li>대사 5403</li></ul>${B('ig-b-public-confirm','공개하기','class="ig-primary-button"')}${B('dismiss','취소','class="priv-cancel"')}`);}else{igOverlay(`<header><h2>대사 3744</h2></header><ul class="priv-points"><li>대사 3745</li><li>대사 5404</li></ul>${B('ig-b-private-confirm','비공개로 전환','class="ig-primary-button"')}${B('dismiss','취소','class="priv-cancel"')}`);}};
extraActions['ig-b-public-confirm']=()=>{ig.bPrivate=false;delete ig.bHiddenAt;const s=ST().s;const visible=IG_STORY_POSTS.filter(p=>p.acct==='B'&&!ig.archived.includes(p.id));s.B_VISIBLE_PROOF_COUNT=Math.max(s.B_VISIBLE_PROOF_COUNT||0,visible.filter(p=>p.proof).length);s.PRIVATE_PUBLIC=true;if(!ig.bExposed){ig.bExposed=Date.now();s.B_EXPOSED_AT=ig.bExposed;s.B_EXPOSED_IDS=visible.map(p=>p.id);stApply({PUBLIC_HEAT:20,COMPANY_PRESSURE:10,EVIDENCE:visible.some(p=>p.proof)?4:0});igBWave();}saveIG();save();closeOverlay();S.inert=false;igSettings();};
extraActions['ig-b-private-confirm']=()=>{ig.bPrivate=true;ig.bHiddenAt=Date.now();ST().s.PRIVATE_PUBLIC=false;saveIG();save();closeOverlay();S.inert=false;igSettings();};

const sigBaseMenu=igMenu;igMenu=function(id){const story=IG_STORY_POSTS.find(p=>p.id===id);if(!story)return sigBaseMenu(id);igOverlay(`<div class="ig-menu-actions">${B('ig-archive',igGlyph('bookmark')+'보관',`data-id="${id}"`)}${B('ig-share',igGlyph('send')+'공유',`data-id="${id}"`)}${B('dismiss','취소')}</div>`);};extraActions['ig-post-menu']=igMenu;
extraActions['ig-archive']=id=>{if(!ig.archived.includes(id))ig.archived.push(id);saveIG();closeOverlay();S.inert=false;igProfile('me');};
extraActions['ig-archive-list']=()=>{const list=IG_STORY_POSTS.filter(p=>ig.archived.includes(p.id)&&p.acct===ig.acct);igOverlay(`<header><h2>보관</h2></header>${list.length?`<div class="ig-profile-grid">${list.map(p=>B('ig-unarchive',igMedia(p),`data-id="${p.id}"`)).join('')}</div><p class="ig-empty">대사 5405</p>`:'<p class="ig-empty">대사 5406</p>'}`);};
extraActions['ig-unarchive']=id=>{ig.archived=ig.archived.filter(x=>x!==id);saveIG();closeOverlay();S.inert=false;igProfile('me');};
const sigBaseSettings2=igSettings;igSettings=function(){sigBaseSettings2();const first=S.querySelector('.ig-settings-list [data-a="ig-saved"]');first?.insertAdjacentHTML('afterend',B('ig-archive-list',igGlyph('clock')+'보관<span>›</span>'));};

const B_WAVE_ACC={bw1:['대사 5407','bigye_live','#7a4a5a'],bw2:['대사 3719','summary_king_','#5a5a7a'],bw3:['대사 5408','tudung_3y','#6f86b7'],bw4:['대사 5409','facts_pls','#4d6b8a'],bw5:['대사 5410','no_crossing','#8d5a6e']};
Object.entries(B_WAVE_ACC).forEach(([id,[name,handle,tone]])=>{if(!X_ACCOUNTS[id])X_ACCOUNTS[id]={name,handle,tone};});
function igBWaveInstall(){const s=ST().s;if(!s.B_EXPOSED_AT||X_POSTS.some(p=>p.id==='bw-1'))return;const proof=(s.B_VISIBLE_PROOF_COUNT||0)>0;
 const posts=proof?[
  {id:'bw-1',by:'bw1',ago:'방금',text:'대사 5411',media:'A-COMPARE',stats:[2210,15020,9930,'410만']},
  {id:'bw-2',by:'bw2',ago:'2분',text:'대사 5412',stats:[1530,11240,20110,'280만']},
  {id:'bw-3',by:'bw3',ago:'3분',text:'대사 5413',stats:[402,6620,15540,'120만']},
  {id:'bw-4',by:'bw5',ago:'5분',text:'대사 5414',stats:[310,8840,22010,'190만']},
  {id:'bw-5',by:'bw4',ago:'7분',text:'대사 5415',stats:[220,3310,8840,'66만']}]
 :[
  {id:'bw-1',by:'bw1',ago:'방금',text:'대사 5416',stats:[402,1220,2210,'31만']},
  {id:'bw-2',by:'bw4',ago:'3분',text:'대사 5417',stats:[180,2020,6630,'44만']}];
 posts.forEach(p=>X_POSTS.push({...p,stage:2,react:'bw'}));if(flood.priv)flood.priv.bw=flood.priv.bw||{reacted:s.B_EXPOSED_AT};
 X_TRENDS.push({topic:proof?'대사 5418':'대사 5419',meta:'대사 1634',stage:2,rank:-3,posts:proof?'31.2만':'2.1만'});
 STORY_NEWS.push(proof?{id:'N-004P',stage:2,outlet:'대사 1810',reporter:'대사 1811',time:stLabel(stMinutes()??0,false),day:ST().day,title:'대사 5420',body:['대사 5421','대사 5422','대사 5423'],comments:[['대사 5424','5.2천'],['대사 5425','4.1천'],['대사 5426','3.3천']]}
  :{id:'N-004N',stage:2,outlet:'대사 1816',reporter:'대사 1817',time:stLabel(stMinutes()??0,false),day:ST().day,title:'대사 5427',body:['대사 5428','대사 5429'],comments:[['대사 5430','880'],['대사 5431','1.2천']]});}
function igBWave(){igBWaveInstall();const proof=(ST().s.B_VISIBLE_PROOF_COUNT||0)>0;['bigye_live','summary_king_'].forEach((h,i)=>floodQueue.push({app:'x',kind:'mention',pri:true,title:B_WAVE_ACC['bw'+(i+1)][0],text:proof?(i?'대사 5432':'대사 5433'+'@'+playerId()):'대사 5434'+playerId()}));['대사 4406','대사 4407','대사 3538','대사 4408'].forEach((t,i)=>floodQueue.push({app:'instagram',kind:'dm',pri:true,title:floodHandle(i,41),text:t}));if(!floodTimer)floodTimer=setTimeout(floodPump,400);}
igBWaveInstall();
const sigBaseFollowerPaint=floodFollowerPaint;floodFollowerPaint=function(){sigBaseFollowerPaint();if(ig.acct==='B'){S.querySelectorAll('[data-a="ig-followers"][data-id="me"]>b').forEach(el=>el.textContent=(window.igBFollowers?window.igBFollowers():2).toLocaleString('ko-KR'));S.querySelectorAll('[data-a="ig-following"][data-id="me"]>b').forEach(el=>el.textContent='2');}};

{const PRIV_COUNTS={hwan:['0','1','1'],sb:['0','213','198']};const p0=igProfile;igProfile=function(id,...a){const r=p0.call(this,id,...a);const c=PRIV_COUNTS[id];if(!c)return r;
 const set=(k,v)=>S.querySelectorAll(`[data-a="${k}"][data-id="${id}"] b`).forEach(b=>b.textContent=v);set('ig-followers',c[1]);set('ig-following',c[2]);
 const posts=[...S.querySelectorAll('.ig-profile-summary b,.ig-stats b')].find(b=>/게시물/.test(b.parentElement?.textContent||''));if(posts)posts.textContent=c[0];
 const f=S.querySelector(`[data-a="ig-follow"][data-id="${id}"]`);if(f&&ig.acct==='B'){f.textContent='팔로잉';f.dataset.a='ss-noop';f.classList.add('gray');}return r;};}
