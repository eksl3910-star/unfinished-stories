

(()=>{if(window.TUS_STORY!==2||typeof X_ACCOUNTS==='undefined'||!window.IG_DM?.threads['s2-her'])return;
const SVs=()=>ST().s,T=()=>SVs().S2_TRUTH||'family',TH=IG_DM.threads['s2-her'];

TH.after.when=()=>false;
delete IG_DM.threads['s2-her'];

{const n=STORY_NODES['S2-SY-06'];if(n)for(const c of n.choices)if(c.fx&&c.fx.S2_DM_HER){const d=Object.getOwnPropertyDescriptor(c,'hide');const own=()=>d?(d.get?d.get.call(c):d.value):false;
 Object.defineProperty(c,'hide',{configurable:true,enumerable:true,get(){return T()==='cheat'||!!own();},set(v){}});}}

const WHO={cheat:{name:'대사 682',handle:'hajung.kim_',tone:'#b07a8c'},family:{name:'대사 683',handle:'hayoon.shin',tone:'#7d8fb3'},crop:{name:'대사 684',handle:'minji.on.set',tone:'#8a9a6b'}};
Object.defineProperty(X_ACCOUNTS,'s2her',{configurable:true,enumerable:true,get(){return WHO[T()]||WHO.family;}});
Object.assign(X_ACCOUNTS,{s2fake1:{name:'유리',handle:'yuri_0927',tone:'#a08a6a'},s2fake2:{name:'ㅇㅇ',handle:'sy_gf_real',tone:'#555'},
 s2_sleuth:{name:'대사 3565',handle:'cant_wait_0414',tone:'#6b6b8a'},s2_gossip:{name:'대사 3566',handle:'ssul_moum',tone:'#7a5c5c'},s2_near:{name:'대사 3567',handle:'near_here_22',tone:'#5c7a6b'}});

Object.assign(X_ACCOUNTS,{s2fake3:{name:'다은',handle:'da_eun.s',tone:'#8a7a9a'},s2fake4:{name:'민서',handle:'minseo_ex',tone:'#b0708a'},s2fake5:{name:'서연',handle:'_s.yeon_',tone:'#6a8a8a'},
 s2_bag:{name:'대사 3568',handle:'detective_mode_',tone:'#5c5c7a'},s2_fan:{name:'대사 3569',handle:'only_sy_eyes',tone:'#9a6b7a'},s2_tmi:{name:'대사 3570',handle:'i_know_her_fr',tone:'#7a6b5c'}});

const ACCTS={s2her:{real:true},
 s2fake1:{reply:['?','대사 3571','대사 3572','대사 3573']},
 s2fake2:{reply:['ㅋㅋㅋㅋㅋ','대사 3574','대사 3575']},
 s2fake3:{reply:['네?','대사 3576','대사 3577']},
 s2fake4:{reply:['대사 3578','대사 3579','대사 3580']},
 s2fake5:{reply:['대사 3581','대사 3582','대사 3583']}};

let inProfile=false;const fixed=()=>!!SVs().S2_TRUTH_LOCKED&&(ST().day||0)>=1,searching=()=>fixed()&&!!xQuery,onProfile=()=>fixed()&&inProfile;
const H=id=>'@'+X_ACCOUNTS[id].handle;

const found=()=>!!SVs().S2_HER_FOUND;
const markFound=()=>{try{if(fixed()&&!SVs().S2_HER_FOUND){SVs().S2_HER_FOUND=Date.now();save();}}catch(e){}};
window.S2_HER_FOUND_BY=how=>{markFound();try{if(SVs().S2_HER_FOUND&&!SVs().S2_HER_FOUND_BY){SVs().S2_HER_FOUND_BY=how;save();}}catch(e){}};

X_POSTS.push(
 {id:'S2-X-FAKE1',stage:2,by:'s2_sleuth',ago:'5시간',get text(){return '대사 3584'+H('s2fake1')+'대사 3585';},stats:[212,840,1930,'11만'],when:searching},
 {id:'S2-X-FAKE2',stage:2,by:'s2_gossip',ago:'2시간',get text(){return '대사 3586'+H('s2fake2')+'대사 3587';},stats:[95,410,880,'6.2만'],when:searching},
 {id:'S2-X-HER-CLUE',stage:2,by:'s2_near',ago:'1일',text:'대사 3588',stats:[3,1,14,'1,208'],when:searching},
 {id:'S2-X-HER-OWN',stage:2,by:'s2her',ago:'2일',text:'대사 3589',stats:[2,0,11,'3,104'],when:onProfile},
 {id:'S2-X-FAKE1-OWN',stage:2,by:'s2fake1',ago:'3시간',text:'대사 3590',stats:[41,12,96,'2.1만'],when:onProfile},
 {id:'S2-X-FAKE2-OWN',stage:2,by:'s2fake2',ago:'1시간',text:'대사 3591',stats:[18,3,22,'8,410'],when:onProfile},
 {id:'S2-X-FAKE3',stage:2,by:'s2_bag',ago:'4시간',get text(){return '대사 3592'+H('s2fake3')+'대사 3593';},stats:[64,302,710,'4.8만'],when:searching},
 {id:'S2-X-FAKE4',stage:2,by:'s2_fan',ago:'6시간',get text(){return '대사 3594'+H('s2fake4')+'대사 3595';},stats:[130,520,1240,'7.7만'],when:searching},
 {id:'S2-X-FAKE5',stage:2,by:'s2_tmi',ago:'8시간',get text(){return '대사 3596'+H('s2fake5')+'대사 3597';},stats:[47,188,540,'3.3만'],when:searching},
 {id:'S2-X-FAKE3-OWN',stage:2,by:'s2fake3',ago:'2시간',text:'대사 3598',stats:[22,9,61,'1.4만'],when:onProfile},
 {id:'S2-X-FAKE4-OWN',stage:2,by:'s2fake4',ago:'30분',text:'대사 3599',stats:[3,41,12,'9,120'],when:onProfile},
 {id:'S2-X-FAKE5-OWN',stage:2,by:'s2fake5',ago:'5시간',text:'대사 3600',stats:[35,14,88,'1.9만'],when:onProfile});

const CAFE='대사 3601';
Object.assign(X_ACCOUNTS,{s2_keeper:{name:'대사 3602',handle:'before_gone_',tone:'#6a6a6a'},s2cafe:{name:CAFE,handle:'ohusesi_cafe',tone:'#b08a6a'},
 s2f_food:{name:'대사 3603',handle:'matjip_log',tone:'#a0704f'},s2f_dog:{name:'대사 3604',handle:'daily_mung',tone:'#8a7a5c'},
 s2f_cat:{name:'대사 3605',handle:'cat_liquid',tone:'#6b7a8a'},s2f_game:{name:'대사 3606',handle:'game_news_kr',tone:'#5c6b8a'}});

const TWINS={cheat:['ha_jjung_0812','ha.ng_k'],family:['ha_yoon22','hayun_s'],crop:['mi_nzi.j','minjiii_k']};
const BIO={s2twin1:'대사 3607',s2twin2:'대사 3608'};
['s2twin1','s2twin2'].forEach((id,i)=>Object.defineProperty(X_ACCOUNTS,id,{configurable:true,enumerable:true,get(){return {name:(WHO[T()]||WHO.family).name,handle:(TWINS[T()]||TWINS.family)[i],tone:i?'#7a6b8a':'#8a6b6b'};}}));
const FOLLOWS={s2her:['s2cafe','s2f_food'],s2twin1:['s2f_food','s2f_dog'],s2twin2:['s2f_cat','s2f_game']};
const GONE={cheat:'대사 3609',family:'대사 3610',crop:'대사 3611'};
const CAPQ=()=>/캡처|캡쳐|삭제|지운|지워|スクショ|キャプチャ|削除|消し|截图|截屏|删除|删掉|capture|screenshot|delet/i.test(String(xQuery||''));
const CAP={id:'S2-X-HER-CAP',stage:2,by:'s2_keeper',ago:'1일',text:'대사 3612',stats:[6,4,31,'2,870'],when:()=>fixed()&&CAPQ()};
X_POSTS.push(CAP);
const capCard=()=>{const w=WHO[T()]||WHO.family;return `<div class="s2-cap"><div class="s2-cap-head"><span class="x-avatar x-default" style="--x-tone:${w.tone}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="15" r="7"/><path d="M6 36c1.5-8 7-12 14-12s12.5 4 14 12"/></svg></span><span class="s2-cap-who"><b>${esc(w.name)}</b><small>@${esc(w.handle.slice(0,2))}•••••</small></span></div><p class="s2-cap-text">${esc(GONE[T()]||GONE.family)}</p><small class="s2-cap-loc"><span>📍</span> <span>${esc(CAFE)}</span></small></div>`;};
{const xr=xRow;xRow=function(p){const h=xr.apply(this,arguments);if(!p||p.id!==CAP.id)return h;const i=h.indexOf('<div class="x-actions');return i<0?h:h.slice(0,i)+capCard()+h.slice(i);};}
if(typeof xDetail==='function'){const xd=xDetail;xDetail=function(id){const r=xd.apply(this,arguments);try{if(id===CAP.id&&!S.querySelector('.s2-cap')){const t=S.querySelector('.x-detail-text');t?.insertAdjacentHTML('afterend',capCard());}}catch(e){}return r;};}

const nameQ=()=>{const q=String(xQuery||'').trim().replace(/^@+/,'').replace(/[\s·・]+/g,'').toLowerCase();if(!q)return false;const n=(WHO[T()]||WHO.family).name;
 const names=[n];try{if(typeof I18N!=='undefined'&&I18N.t)names.push(I18N.t(n));}catch(e){}return names.some(x=>{x=String(x).replace(/[\s·・]+/g,'').toLowerCase();return x===q||(q.length>=2&&x.includes(q));});};
const person=id=>{const a=xAccount(id);return B('x-profile',`${xAvatar(id)}<span class="s2-xp-copy"><b>${esc(a.name)}</b><small>@${esc(a.handle)}</small>${BIO[id]?`<p>${esc(BIO[id])}</p>`:''}</span>`,`data-id="${id}" class="s2-xperson"`);};
if(typeof xExploreBody==='function'){const eb=xExploreBody;xExploreBody=function(){let h=eb.apply(this,arguments);try{if(!xQuery||!fixed())return h;let top='';
 if(CAPQ()&&!String(h).includes(`data-id="${CAP.id}"`))top+=xRow(CAP);
 if(nameQ())top+=['s2twin1','s2her','s2twin2'].map(person).join('');
 if(top)h=top+String(h).replace(/<div class="x-empty">[\s\S]*?<\/div>/,'');}catch(e){}return h;};}

extraActions['s2-xfollowing']=id=>{const a=xAccount(id);current='x';
 render(`<div class="app-page x-page"><header class="x-top x-detail-top">${B('x-profile',xi('back'),`data-id="${id}" aria-label="뒤로"`)}<h1>${esc(a.name)}</h1><span class="x-top-gap"></span></header><div class="x-feedtabs">${B('x-noop','팔로워','')}${B('x-noop','팔로우 중','class="on"')}</div><div class="content x-scroll">${(FOLLOWS[id]||[]).map(person).join('')}</div>${xTabbar()}</div>`,'white');};
document.head.insertAdjacentHTML('beforeend','<style>.s2-cap{margin:10px 0 2px;padding:11px 12px;border:.5px solid var(--x-line,#2f3336);border-radius:14px;background:rgba(127,127,127,.06)}.s2-cap-head{display:flex;align-items:center;gap:8px}.s2-cap-head .x-avatar{width:26px;height:26px;flex:none}.s2-cap-who{display:flex;flex-direction:column;line-height:1.25}.s2-cap-who b{font-size:13.5px}.s2-cap-who small,.s2-cap-loc{font-size:12.5px;color:var(--x-sub,#71767b)}.s2-cap-text{margin:7px 0 5px;font-size:14.5px;line-height:1.4}.s2-xperson{display:flex;align-items:flex-start;gap:10px;width:100%;padding:12px 16px;text-align:left;border-bottom:.5px solid var(--x-line,#2f3336)}.s2-xperson .x-avatar{flex:none}.s2-xp-copy{display:flex;flex-direction:column;min-width:0;line-height:1.3}.s2-xp-copy b{font-size:15px}.s2-xp-copy small{font-size:14px;color:var(--x-sub,#71767b)}.s2-xp-copy p{margin:4px 0 0;font-size:14px}.s2-xfl{all:unset;cursor:pointer}.s2-xbio{margin:6px 0 0;font-size:15px}</style>');

const X=id=>{const sv=SVs();sv.S2_XDM=sv.S2_XDM||{};return sv.S2_XDM[id]=sv.S2_XDM[id]||{log:[],step:0,seen:0};};
const shown=id=>X(id).log.filter(l=>l.at<=Date.now());
const OPENERS=['대사 3613','대사 3614'];
const say=(id,lines,from)=>{let at=from;for(const t of lines){if(t&&typeof t==='object'&&t.img){at+=1600;X(id).log.push({who:'them',img:t.img,t:'사진을 보냈습니다.',at});continue;}at+=900+String(t).length*70;X(id).log.push({who:'them',t:String(t),at});}return at;};

const POSTER=()=>window.S2_IMG?.poster||'assets/story2/drama-poster.webp?v=2';
const withPoster=l=>{if(T()!=='crop')return l;const i=l.findIndex(t=>typeof t==='string'&&/보내드리는 거예요/.test(t));return i<0?l:[...l.slice(0,i+1),{img:POSTER()},...l.slice(i+1)];};
const pic=src=>`<img src="${esc(src)}" alt="" loading="lazy" decoding="async">`;
document.head.insertAdjacentHTML('beforeend','<style>.s2-pic{flex:none;padding:0!important;background:none!important;overflow:hidden;border-radius:16px;max-width:62%!important;line-height:0}.s2-pic img{display:block;width:100%;height:auto;border-radius:16px}</style>');
const choices=()=>{try{return TH.after.choices||[];}catch(e){return [];}};
const herLines=()=>{try{return (TH.after.lines||[]).filter(Boolean);}catch(e){return [];}};

const ME=()=>window.S2_HER_ME?.[T()]||null;
const NOREAD=t=>/^\[(읽씹|입씹)\]$/.test(String(t||'').trim());
const vis=c=>{try{return !c.hide;}catch(e){return true;}};
const rr=c=>{try{const v=typeof c.r==='function'?c.r():(c.r||[]);return (v||[]).filter(t=>t&&(typeof t!=='string'||!NOREAD(t)));}catch(e){return [];}};
const treeOpts=x=>{const n=STORY_NODES[x.node];return n?(n.choices||[]).filter(c=>vis(c)&&c.t):[];};

const treeAuto=(id,x,from)=>{let at=from,g=0;while(g++<20){const n=STORY_NODES[x.node];const auto=n&&(n.choices||[]).find(c=>vis(c)&&!c.t&&rr(c).length);
  if(!auto||treeOpts(x).length)break;at=say(id,rr(auto),at);if(auto.fx)Object.assign(SVs(),auto.fx);if(auto.next&&STORY_NODES[auto.next])x.node=auto.next;else{x.node='';break;}}return at;};
const treeEnd=(x,at)=>{if(!treeOpts(x).length){x.step=2;x.answered=at;}};
let openId='';
function open(id){const x=X(id);x.seen=shown(id).length;save();const a=xAccount(id),now=Date.now(),info=xJoined({by:id});current='x';xDmId='s2x:'+id;openId=id;

 const F=t=>{try{return window.S2_FILL_NAME?S2_FILL_NAME(String(t)):String(t);}catch(e){return String(t);}};
 let out='',prev='';for(const l of shown(id)){out+=l.img?`<p class="x-bubble s2-pic ${prev===l.who?'cont':''}">${pic(l.img)}</p>`:`<p class="x-bubble ${l.who==='me'?'me':''} ${prev===l.who?'cont':''}">${esc(F(l.t))}</p>`;prev=l.who;}
 const me=ACCTS[id].real&&ME(),pill=(k,t)=>B('s2-xher-say',esc(NOREAD(t)?'대사 1278':F(t)),`data-id="${id}|${k}" class="x-pill"`);
 const busy=x.log.some(l=>l.at>now),opts=x.step===0?(me&&me.open.length?[pill('o0',me.open[0])]:OPENERS.map((t,i)=>pill('o'+i,t))):ACCTS[id].real&&x.step===1&&!busy?(me&&x.node!=null?treeOpts(x).map((c,i)=>pill('c'+i,c.t)):choices().map((c,i)=>pill('c'+i,c.t))):[];
 render(`<div class="app-page x-page"><header class="x-top x-detail-top">${B('x-back',xi('back'),'aria-label="뒤로"')}<h1 class="x-dm-title">${xAvatar(id,'sm')}${esc(a.name)}</h1><span class="x-top-gap"></span></header><div class="content x-scroll x-dm-scroll" id="x-dm-scroll"><div class="x-dm-intro"><p>${esc(info.joined)}</p><p>팔로워 ${info.followers}명</p>${B('x-profile','프로필 보기',`data-id="${id}" class="x-dm-profile"`)}</div>${out}</div>${opts.length?`<div class="x-dm-input s2-xher-opts">${opts.join('')}</div>`:''}${xTabbar()}</div>`,'white');
 const sc=$('#x-dm-scroll');if(sc)sc.scrollTop=99999;}
extraActions['s2-xher-say']=key=>{const [id,k]=String(key).split('|'),A=ACCTS[id];if(!A)return;const x=X(id),now=Date.now();if(x.log.some(l=>l.at>now))return;
 const me=A.real&&ME();
 if(me&&k[0]==='o'&&x.step===0&&me.open.length){me.open.forEach((t,j)=>x.log.push({who:'me',t,at:now+j*900}));
  x.step=1;const sv=SVs();sv.S2_DM_HER=true;sv.S2_HER_BANNER=Date.now();x.node=me.node;treeEnd(x,treeAuto(id,x,now+5000+(me.open.length-1)*900));}
 else if(me&&k[0]==='c'&&x.step===1&&x.node!=null){const c=treeOpts(x)[+k.slice(1)];if(!c)return;let at;
  if(NOREAD(c.t))at=now+25000;else{const mine=[c.t,...(c.more||[])];mine.forEach((t,j)=>x.log.push({who:'me',t,at:now+j*900}));at=now+3500+(mine.length-1)*900;}
  at=say(id,withPoster(rr(c)),at);if(c.fx)Object.assign(SVs(),c.fx);x.node=c.next&&STORY_NODES[c.next]?c.next:'';treeEnd(x,treeAuto(id,x,at));}
 else if(k[0]==='o'&&x.step===0){x.log.push({who:'me',t:OPENERS[+k.slice(1)],at:now});
  if(A.real){x.step=1;const sv=SVs();sv.S2_DM_HER=true;sv.S2_HER_BANNER=Date.now();say(id,herLines(),now+5000);}
  else{x.step=2;say(id,A.reply,now+4000);}}
 else if(k[0]==='c'&&A.real&&x.step===1){const c=choices()[+k.slice(1)];if(!c)return;x.log.push({who:'me',t:c.t,at:now});(c.more||[]).forEach((t,j)=>x.log.push({who:'me',t,at:now+(j+1)*900}));x.step=2;x.answered=say(id,withPoster((c.r||[]).filter(t=>typeof t==='string'&&t)),now+3500+(c.more||[]).length*900);if(c.fx)Object.assign(SVs(),c.fx);}
 else return;save();open(id);};

const IGK='ig:s2her';
window.S2_HER_DONE=()=>[X('s2her'),X(IGK)].some(x=>x.step===2&&Date.now()>=(x.answered||0));
window.S2_HER_REPLIED=()=>X('s2her').step===2||X(IGK).step===2;

const prof=xProfile;xProfile=function(id){let r;inProfile=true;try{r=prof.apply(this,arguments);}finally{inProfile=false;}
 if(id==='s2her')markFound();

 else if(id==='s2twin1'||id==='s2twin2'){try{const sv=SVs();if(fixed()){const seen=new Set(sv.S2_TWINS_SEEN||[]);seen.add(id);sv.S2_TWINS_SEEN=[...seen];save();if(seen.size>=2)markFound();}}catch(e){}}
 if(FOLLOWS[id]&&fixed()){try{const f=S.querySelector('.x-profile-info .x-follow-n');if(f){const b=f.querySelectorAll('b');const fl=b[1]?b[1].outerHTML:'<b>0</b>';
  f.innerHTML=B('s2-xfollowing',`<b>${FOLLOWS[id].length}</b> 팔로우 중`,`data-id="${id}" class="s2-xfl"`)+`　${fl} 팔로워`;}
  const h=S.querySelector('.x-profile-info small');if(BIO[id]&&h&&!S.querySelector('.s2-xbio'))h.insertAdjacentHTML('afterend',`<p class="s2-xbio">${esc(BIO[id])}</p>`);}catch(e){}}
 if(ACCTS[id]&&!ACCTS[id].real){const f=S.querySelector('.x-profile-head .x-white, .x-profile-head .x-outline');if(f&&!S.querySelector('.s2-xher-msg'))f.insertAdjacentHTML('beforebegin',B('s2-xher-open',xi('mail'),`data-id="${id}" class="x-outline s2-xher-msg" aria-label="메시지"`));}return r;};

if(typeof extraActions!=='undefined')extraActions['x-profile']=xProfile;
extraActions['s2-xher-open']=id=>open(id);

const rows=xDmRows;xDmRows=function(){const base=rows.apply(this,arguments);let top='';
 for(const id of Object.keys(ACCTS)){const x=SVs().S2_XDM?.[id];if(!x||!x.step)continue;const a=xAccount(id),last=shown(id).at(-1),un=shown(id).length>x.seen;
  top+=B('s2-xher-open',`${xAvatar(id)}<span class="x-dm-copy"><span><b>${esc(a.name)}</b><small class="${un?'x-unread':''}">방금</small></span><p class="${un?'x-unread':''}">${esc(last?.t||'')}</p></span>`,`data-id="${id}" class="x-dm-row ${un?'has-dot':''}"`);}
 return top+base;};

setInterval(()=>{try{const ended=!!ST().ending,here=current==='x'&&xDmId==='s2x:'+openId&&S.querySelector('#x-dm-scroll');
 for(const id of Object.keys(ACCTS)){const x=SVs().S2_XDM?.[id];if(!x||!x.step)continue;const n=shown(id).length;
  if(here&&id===openId){if(n!==x.seen||(ACCTS[id].real&&x.step===1&&!S.querySelector('.s2-xher-opts')&&!x.log.some(l=>l.at>Date.now())))open(id);continue;}
  if(n>x.seen){const l=shown(id).at(-1);x.seen=n;save();if(l.who==='them'&&!ended)floodBanner('x',xAccount(id).name,l.t);}}}catch(e){}},1200);

if(typeof igRender==='function'&&typeof igAccount==='function'){
 const F=t=>{try{return window.S2_FILL_NAME?S2_FILL_NAME(String(t)):String(t);}catch(e){return String(t);}};
 let igOpenNow=false;
 const igOpen=()=>{const x=X(IGK);x.seen=shown(IGK).length;save();const a=igAccount('s2her'),now=Date.now();igOpenNow=true;
  const body=shown(IGK).map(l=>l.img?`<div class="ig-bubble s2-pic">${pic(l.img)}</div>`:`<div class="ig-bubble ${l.who==='me'?'mine':''}">${esc(F(l.t))}</div>`).join('');

  const me=found()?ME():null,pill=(k,t)=>B('s2-igher-say',esc(NOREAD(t)?'대사 1278':F(t)),`data-id="${k}"`);
  const busy=x.log.some(l=>l.at>now),opts=!x.her?(x.step===0||found()?(me&&me.open.length?[pill('o0',me.open[0])]:OPENERS.map((t,i)=>pill('o'+i,t))):[])
   :x.step<2&&!busy?(x.node!=null?treeOpts(x).map((c,i)=>pill('c'+i,c.t)):choices().map((c,i)=>pill('c'+i,c.t))):[];
  igRender(`<div class="content ig-main-scroll ig-message-scroll"><div class="ig-conversation-profile">${igAvatar('s2her')}<h2>${esc(a.name)}</h2><small>${esc(a.handle)} · Instagram</small></div>${body}</div><div class="ig-dm-compose">${opts.length?`<div class="ig-dm-suggest">${opts.join('')}</div>`:''}</div>`,
   {route:'s2-igher',tab:'messages',dock:false,header:`<header class="ig-toolbar ig-conversation-header">${igButton('ig-back','back','뒤로')}${igAvatar('s2her')}<h1>${esc(a.name)}</h1><span></span></header>`});
  const sc=S.querySelector('.ig-message-scroll');if(sc)sc.scrollTop=sc.scrollHeight;};
 extraActions['s2-igher-say']=k=>{k=String(k);const x=X(IGK),now=Date.now();if(x.log.some(l=>l.at>now))return;
  const me=found()?ME():null;
  if(k[0]==='o'&&!x.her&&(x.step===0||found())){const sv=SVs();
   if(me&&me.open.length){me.open.forEach((t,j)=>x.log.push({who:'me',t,at:now+j*900}));x.step=1;x.her=1;sv.S2_DM_HER=true;sv.S2_HER_BANNER=Date.now();x.node=me.node;treeEnd(x,treeAuto(IGK,x,now+5000+(me.open.length-1)*900));}
   else{x.log.push({who:'me',t:OPENERS[+k.slice(1)]||OPENERS[0],at:now});x.step=1;if(found()){x.her=1;sv.S2_DM_HER=true;sv.S2_HER_BANNER=Date.now();say(IGK,herLines(),now+5000);}

    else if(!x.brushed){x.brushed=1;say(IGK,['대사 3615'],now+4000);}}}
  else if(k[0]==='c'&&x.her&&x.step<2&&x.node!=null){const c=treeOpts(x)[+k.slice(1)];if(!c)return;let at;
   if(NOREAD(c.t))at=now+25000;else{const mine=[c.t,...(c.more||[])];mine.forEach((t,j)=>x.log.push({who:'me',t,at:now+j*900}));at=now+3500+(mine.length-1)*900;}
   at=say(IGK,withPoster(rr(c)),at);if(c.fx)Object.assign(SVs(),c.fx);x.node=c.next&&STORY_NODES[c.next]?c.next:'';treeEnd(x,treeAuto(IGK,x,at));}
  else if(k[0]==='c'&&x.her&&x.step<2){const c=choices()[+k.slice(1)];if(!c)return;x.log.push({who:'me',t:c.t,at:now});(c.more||[]).forEach((t,j)=>x.log.push({who:'me',t,at:now+(j+1)*900}));x.step=2;x.answered=say(IGK,withPoster((c.r||[]).filter(t=>typeof t==='string'&&t)),now+3500+(c.more||[]).length*900);if(c.fx)Object.assign(SVs(),c.fx);}
  else return;save();igOpen();};

 if(typeof dmList==='function'){const dl=dmList;dmList=function(){const out=dl.apply(this,arguments);try{
  const x=SVs().S2_XDM?.[IGK];if(!x||!x.log?.length||(ig.acct||'A')!=='A')return out;const box=S.querySelector('.ig-main-scroll');if(!box||box.querySelector('[data-a="s2-igher-row"]'))return out;
  const last=shown(IGK).at(-1),un=shown(IGK).length>(x.seen||0),a=igAccount('s2her');
  box.querySelector(':scope>.ig-empty')?.remove();
  box.insertAdjacentHTML('afterbegin',B('s2-igher-row',`${igAvatar('s2her')}<span><strong>${esc(a.name)}</strong><small>${esc(last?(last.img?'사진을 보냈습니다.':(last.who==='me'?'나: ':'')+F(last.t)):'')}</small></span>${un?'<i class="ig-unread-dot"></i>':''}`,`class="ig-account-row ig-dm-row ${un?'unread':'read'}"`));}catch(e){}return out;};}
 extraActions['s2-igher-row']=()=>{igRemember();igOpen();};

 const mm=extraActions['ig-member-message'];extraActions['ig-member-message']=id=>{if(id==='s2her'){igRemember();return igOpen();}return mm?.(id);};

 setInterval(()=>{try{const ended=!!ST().ending,sv=SVs();

  if(!ended&&sv.S2_DM_HER&&!X(IGK).her&&X('s2her').step===0){const x=X(IGK);x.her=1;sv.S2_HER_BANNER=sv.S2_HER_BANNER||Date.now();say(IGK,herLines(),Date.now()+3000);save();}
  const x=sv.S2_XDM?.[IGK];if(!x||(!x.step&&!x.her))return;const n=shown(IGK).length,here=current==='s2-igher'&&igOpenNow;
  if(here){if(n!==x.seen||(x.her&&x.step<2&&!S.querySelector('.ig-dm-suggest')&&!x.log.some(l=>l.at>Date.now())))igOpen();return;}
  igOpenNow=false;if(n>x.seen){const l=shown(IGK).at(-1);x.seen=n;save();if(l.who==='them'&&!ended)herBanner(igAccount('s2her').handle,l.img?'사진을 보냈습니다.':F(l.t));}}catch(e){}},1200);

 function herBanner(title,text){const m=window.floodMuted;try{if(typeof m==='function')window.floodMuted=()=>false;floodBanner('instagram',title,text);}finally{if(typeof m==='function')window.floodMuted=m;}}}
})();
