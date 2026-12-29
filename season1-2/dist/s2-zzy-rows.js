

(()=>{if(window.TUS_STORY!==2)return;const P=window.S2_PATCH;if(!P||!P.rows)return;
const N=STORY_NODES,SV=()=>ST().s,T=()=>SV().S2_TRUTH||'family',A=P.adds||{},ROWS=P.rows;
const TRUTHS=['cheat','family','crop'];
const sitOk=sit=>{const a=String(sit||'').split(',').filter(Boolean);return !a.length||a.includes(T());};
const cap=list=>list.flatMap(x=>typeof x==='string'&&x.trim().startsWith('[캡처본]')?[{img:window.S2_IMG?.capture||''},...(x.trim().slice(5).trim()?[x.trim().slice(5).trim()]:[])]:[x]);

const them=l=>cap((l||[]).filter(x=>!/^\[(읽씹|입씹)\]$/.test(String(x).trim())));
const meOf=id=>(A[`x~${id}.t`]||[]).slice();
const replyOf=id=>{const r=ROWS[id];return r&&r.split?()=>them(A[`x~${id}.${T()}.r`]):()=>them(A[`x~${id}.r`]);};
const hasReply=id=>{const r=ROWS[id];if(!r)return false;return r.split?TRUTHS.some(t=>them(A[`x~${id}.${t}.r`]).length):them(A[`x~${id}.r`]).length>0;};
const rOf=c=>{try{return typeof c.r==='function'?c.r():(c.r||[]);}catch(e){return [];}};

const CH={},NODE={};
const anchor=key=>{if(key.startsWith('x~'))return CH[key.slice(2)]?{c:CH[key.slice(2)],node:NODE[key.slice(2)]}:null;
 const m=key.match(/^(S2-[A-Z]+-\d+)\.c-([\d-]+)$/);if(!m)return null;let id=m[1],c=null;
 for(const i of m[2].split('-').map(Number)){if(c){if(!c.next)return null;id=c.next;}c=N[id]?.choices?.[i];if(!c)return null;}return {c,node:id};};
let seq=0;
const follow=(c,node)=>{if(c.next&&N[c.next])return c.next;const id=`${node}~r${++seq}`;N[id]={conv:N[node.split('~')[0]]?.conv||N[node]?.conv,lines:[],small:true,choices:[]};c.next=id;c.delay=1;return id;};

const sitOf=id=>{const r=ROWS[id];if(!r)return '';if(r.sit)return r.sit;return r.parent&&r.parent.startsWith('x~')?sitOf(r.parent.slice(2)):'';};
const mk=(id,r)=>{const me=meOf(id);const c={t:me[0]||'',more:me.length>1?me.slice(1):null,r:replyOf(id),fx:{}};const sit=sitOf(id);
 if(sit)Object.defineProperty(c,'hide',{configurable:true,enumerable:true,get(){return !sitOk(sit);},set(v){}});return c;};

for(const [key,sit] of Object.entries(P.sits||{})){const a=anchor(key);if(!a||!sit)continue;const c=a.c,h=Object.getOwnPropertyDescriptor(c,'hide');
 Object.defineProperty(c,'hide',{configurable:true,enumerable:true,get(){return !sitOk(sit)||(h?.get?h.get.call(c):!!h?.value);},set(v){}});}

const SCENE_ORDER=['S2-SB-01','S2-DH-01','S2-YJ-01','S2-SY-01','S2-SB-02','S2-SY-02','S2-DH-02','S2-YJ-02','S2-SY-03','S2-SB-03','S2-SY-04','S2-DH-03','S2-YJ-03','S2-SB-04','S2-SY-05','S2-DH-04','S2-YJ-04','S2-SB-05','S2-SY-06','S2-DH-05','S2-YJ-05'];
const CONV={신유:'sy',수빈:'sb',도훈:'dh',영재:'yj'};
const NOT_USED=['mwavp1plufwh'  ,'mwazyouwfx2o'  ];
const BIRTHDAY=['mwb002b16xcp','mwb02hr5md5n'];
const SCN={};

window.S2_HER_ME={};
for(const [rid,r] of Object.entries(ROWS)){if(r.kind!=='scene'||NOT_USED.includes(rid))continue;
 if(r.who==='me'&&!CONV[r.name]){const id='S2-HER-'+rid;N[id]={conv:'s2her',at:null,lines:[],choices:[],s2Her:true};SCN[rid]=id;
  for(const t of String(r.sit||'cheat').split(',').filter(Boolean))window.S2_HER_ME[t]={node:id,open:(A[`x~${rid}.o`]||[]).slice()};continue;}
 if(BIRTHDAY.includes(rid)){SCN[rid]='S2-SY-06';continue;}
 const id='S2-X-'+rid,open=A[`x~${rid}.o`]||[];N[id]={conv:CONV[r.name]||'sy',at:null,lines:()=>them(open),choices:[],s2Sit:r.sit||'',s2After:SCENE_ORDER[Number(String(r.after).slice(1))]};SCN[rid]=id;}

{const sy6=N['S2-SY-06'];sy6.choices=[];
 sy6.lines=()=>them(A[`x~${T()==='cheat'?'mwb002b16xcp':'mwb02hr5md5n'}.o`]);}

const SKIP=['mwavtch51wdl','mwavu8xinceo','mwavuyrs23nx','mwaw3wwq0qsy','mwaw4pigefbi','mwawbxz2uqk6'  ];

const BIND={mwaq433k8prm:['S2-SB-02~3',0],mwaz9gw7qvr2:['S2-SY-04~2~0',0],mwazaaul0e7e:['S2-SY-04~2~0',1]};
const lastCont={};

const ROW_ORDER=(()=>{const all=Object.entries(ROWS).sort((a,b)=>a[1].at-b[1].at),ids=new Set(all.map(e=>e[0])),done=new Set(),out=[];let left=all,g=0;
 while(left.length&&g++<200){const next=[];for(const e of left){const pp=e[1].parent,pid=pp&&pp.startsWith('x~')?pp.slice(2):null;if(!pid||!ids.has(pid)||done.has(pid)){out.push(e);done.add(e[0]);}else next.push(e);}
  if(next.length===left.length){out.push(...next);break;}left=next;}return out;})();

const contEnd=parent=>{let b=lastCont[parent],g=0;while(b&&b.rid&&lastCont['x~'+b.rid]&&g++<50)b=lastCont['x~'+b.rid];return b;};
for(const [rid,r] of ROW_ORDER){if(r.kind==='scene'||SKIP.includes(rid))continue;
 if(BIND[rid]){const [nid,i]=BIND[rid],c=N[nid]?.choices?.[i];if(!c)continue;const me=meOf(rid);if(me[0])c.t=me[0];

  if(hasReply(rid))c.r=replyOf(rid);

  {const sit=sitOf(rid);Object.defineProperty(c,'hide',{configurable:true,enumerable:true,get(){return !!sit&&!sitOk(sit);},set(v){}});}
  CH[rid]=c;NODE[rid]=nid;continue;}
 const scene=String(r.t||'');
 if(!r.parent){const node=scene.startsWith('x~')?SCN[scene.slice(2)]:scene.split('#')[0];if(!node||!N[node])continue;
  const c=mk(rid,r);N[node].choices.push(c);CH[rid]=c;NODE[rid]=node;continue;}
 const p=anchor(r.parent);if(!p)continue;
 if(r.cont){const me=meOf(rid);

  if(!me.length){const base=contEnd(r.parent)||p;const f=base.c.r;base.c.r=()=>[...rOf({r:f}),...replyOf(rid)()];CH[rid]=base.c;NODE[rid]=base.node;lastCont[r.parent]={c:base.c,node:base.node,rid};continue;}
  const base=contEnd(r.parent)||p;const node=follow(base.c,base.node);const c=mk(rid,r);
  N[node].choices.unshift(c);CH[rid]=c;NODE[rid]=node;lastCont[r.parent]={c,node,rid};continue;}

 const pid=r.parent.startsWith('x~')?r.parent.slice(2):null;
 const empty=pid?!hasReply(pid):!rOf(p.c).length;
 const node=empty?p.node:follow(p.c,p.node);const c=mk(rid,r);N[node].choices.push(c);CH[rid]=c;NODE[rid]=node;}

const fx=(rid,o)=>{if(CH[rid])CH[rid].fx={...(CH[rid].fx||{}),...o};};

fx('mwb044y2yzhh',{S2_LAST:'end',S2_BREAKUP:true});fx('mwb05w36ybzs',{S2_LAST:'end',S2_BREAKUP:true});
fx('mwb06ocpm2k4',{S2_LAST:'again'});fx('mwb099vr4va4',{S2_LAST:'her',S2_DM_HER:true});fx('mwb0c6j9iaad',{S2_LAST:'birthday'});
fx('mwb0ixdplovw',{S2_LAST:'her',S2_DM_HER:true});fx('mwb0kzpk3nwc',{S2_LAST:'birthday'});fx('mwb0lj6xu4kz',{S2_LAST:'end',S2_BREAKUP:true});

fx('mwbda9pxgb8b',{S2_LAST:'end',S2_BREAKUP:true,S2_GIFT_THROWN:true});

{const sy6=N['S2-SY-06'];const cheatSide=['mwb0ixdplovw','mwb0kzpk3nwc','mwb0lj6xu4kz'];
 sy6.choices.forEach(c=>{const rid=Object.keys(CH).find(k=>CH[k]===c);const mine=cheatSide.includes(rid)||sitOf(rid)==='cheat'||ROWS[rid]?.t==='x~mwb002b16xcp';
  Object.defineProperty(c,'hide',{configurable:true,enumerable:true,get(){return mine?T()!=='cheat':(T()==='cheat'||(rid==='mwb06ocpm2k4'&&!!SV().S2_SELF_END));},set(v){}});});}

if(CH.mwavuxrjpadv&&CH.mwawlb8gaxx0){const to=CH.mwawlb8gaxx0;CH.mwavuxrjpadv.r=()=>rOf(to);Object.defineProperty(CH.mwavuxrjpadv,'next',{configurable:true,enumerable:true,get(){return to.next;},set(v){}});CH.mwavuxrjpadv.delay=1;}

if(CH.mwaxhshyts9p){fx('mwaxhshyts9p',{S2_LAST:'end',S2_BREAKUP:true});
 N[NODE.mwaxhshyts9p].choices.push({t:'대사 2602',r:['대사 2518'],fx:{S2_LAST:'expose',S2_BREAKUP:true,S2_X_EXPOSE:true}});}

fx('mwardxkgzry3',{S2_CALL_WAIT:true});

for(const [rid,r] of Object.entries(ROWS))if(r.t==='x~mwar9ixey6wz'&&CH[rid]&&(A[`x~${rid}.r`]||[]).some(x=>/전화\s*해/.test(String(x))))fx(rid,{S2_CALL_WAIT:true});

for(const [tbl,order] of Object.entries(P.ords||{})){const id=tbl.replace(/_0$/,'');const n=N[id];if(!n||!order.length)continue;
 const byKey=order.map(k=>anchor(k)?.c).filter(Boolean);const rest=n.choices.filter(c=>!byKey.includes(c));n.choices=[...byKey.filter(c=>n.choices.includes(c)),...rest];}

const mine=id=>id.startsWith('S2-X-');
let callEv=false;const CALL_X='S2-X-mwarg3v8m64v',SB_CALL='S2-X-mwar9ixey6wz',clk=(sec,slow=1)=>Math.round(sec*.4*slow);
for(const id of Object.values(SCN)){if(!mine(id))continue;const n=N[id];

 const d0=typeof STORY_D0!=='undefined'&&STORY_D0.some(e=>e.node===n.s2After)?[0,{events:STORY_D0}]:null;
 const d=d0||Object.entries(STORY_DAYS).find(([,v])=>(v.events||[]).some(e=>e.node===n.s2After));if(!d)continue;

 if(id===CALL_X){callEv=true;d[1].events.push({id:'s2x-'+id,after:['s2-called-sy',3],node:id,need:'S2_CALLED_SY'});continue;}
 const ev={id:'s2x-'+id,after:[n.s2After,clk(25)],node:id};
 d[1].events.push(ev);

 for(const e of d[1].events)if(e!==ev&&e.after?.[0]===n.s2After&&e.node&&!mine(e.node)){e.after=[id,clk(40)];e.or=['s2x-'+id,clk(150,3)];}}

{const sy3=N['S2-SY-03'];if(sy3){const f=sy3.lines;
 sy3.lines=()=>{const l=(typeof f==='function'?f():f)||[];return T()==='cheat'?l:l.filter(x=>!/^(지금 통화 어려워서|톡으로 할게)$/.test(String(x).trim()));};}}

for(const e of STORY_DAYS[1].events)if(e.node==='S2-SY-03')Object.defineProperty(e,'need',{configurable:true,enumerable:true,get(){const sv=SV();if(sv.S2_CALL_WAIT&&!sv.S2_CALLED_SY)return 'S2_CALLED_SY';

 {const sb=ST().nodes[SB_CALL];if(sb&&!sb.skipped&&!sv.S2_CALLED_SY)return 'S2_CALL_SAID';}
 if(sv.S2_CALLED_SY&&callEv&&!ST().nodes['S2-X-mwarg3v8m64v']?.answeredAt)return 'S2_CALLX_ANSWERED';return undefined;},set(v){}});

const OSIT={};for(const [i,sit] of Object.entries(P.osits||{}))if(SCENE_ORDER[Number(i)])OSIT[SCENE_ORDER[Number(i)]]=sit;
{const dv=stDeliver;stDeliver=function(id){const s=ST(),n=N[id];
 if(n&&!s.nodes[id]){

  const allHidden=id.startsWith('S2-')&&n.choices.length&&n.choices.every(c=>c.hide);
  const noLines=()=>{try{return !((typeof n.lines==='function'?n.lines():n.lines)||[]).length;}catch(e){return false;}};
  const off=(mine(id)&&!sitOk(n.s2Sit))||!sitOk(OSIT[id])||(allHidden&&(!id.includes('~')?!n.small:noLines()));
  if(off){s.nodes[id]={deliveredAt:Date.now(),answeredAt:Date.now(),skipped:true};save();return;}

}
 return dv.apply(this,arguments);};}

{const dc=sdDayCheck;sdDayCheck=function(){const s=ST(),sv=s.s;
 if(sv.S2_CALL_WAIT&&!sv.S2_CALLED_SY)return;

 {const sb=s.nodes[SB_CALL];if(sb&&!sb.skipped&&!sv.S2_CALLED_SY)return;}

 if(sv.S2_CALLED_SY&&callEv&&!s.fired['s2x-'+CALL_X])return;
 if(Object.keys(s.nodes).some(k=>mine(k)&&!k.includes('~')&&!s.nodes[k].answeredAt))return;
 return dc.apply(this,arguments);};}

{const isSy=name=>{const n=String(name||'');return !!n&&(n===stCallName('sy')||n===people.sy?.name||(typeof stWho==='function'&&stWho(n)==='sy'));};

 const ring=new Audio('assets/story2/call-ringback.m4a?v=1');ring.preload='auto';
 const drop=new Audio('assets/story2/sy-call-drop.m4a?v=1');drop.preload='auto';
 let mark=null,stop=null;
 const ce=extraActions['call-end'];extraActions['call-end']=function(){try{ring.pause();drop.pause();}catch(e){}stop?.();mark?.();return ce?.apply(this,arguments);};
 const cs=callScreen;callScreen=function(name){const r=cs.apply(this,arguments);const sv=SV();
 if(isSy(name)&&sv.S2_CALL_WAIT&&!sv.S2_CALLED_SY){const at=Date.now();let done=false,t=0;

  mark=()=>{mark=null;const s=ST();if(!s.s.S2_CALLED_SY){s.s.S2_CALLED_SY=at;s.fired['s2-called-sy']=Date.now();save();}};
  const end=()=>{if(done)return;done=true;stop=null;clearTimeout(t);drop.onended=null;mark?.();

   if(current==='call'&&S.querySelector('.native-call'))try{extraActions['call-end']?.();}catch(e){}};
  stop=()=>{done=true;stop=null;clearTimeout(t);drop.onended=null;};
  try{ring.currentTime=0;ring.play().catch(()=>{});}catch(e){}
  t=setTimeout(()=>{if(done)return;try{ring.pause();}catch(e){}
   try{drop.currentTime=0;drop.onended=end;drop.play().then(()=>{if(!done)t=setTimeout(end,9000);}).catch(end);}catch(e){end();}},3000);}
 return r;};}

{const ap=stApply;stApply=function(o){const r=ap.apply(this,arguments);
 try{if(o&&o.S2_CALL_WAIT&&!SV().S2_CALLED_SY){const lg=ST().log?.sb||[],last=Math.max(Date.now(),...lg.map(x=>x.showAt||0));
  setTimeout(()=>{try{if(SV().S2_CALLED_SY||current!=='chat'||person!=='sb')return;phone('contacts');}catch(e){}},last-Date.now()+1800);}}catch(e){}
 return r;};}

const XPOST='대사 3016';
const xGo=()=>{const sv=SV();if(sv.S2_X_EXPOSE_AT)return;sv.S2_X_POSTED=Date.now();sv.S2_X_EXPOSE_AT=Date.now()+6000;save();
 setTimeout(()=>{try{if(!floodDnd())floodBanner('x','X','대사 3017');}catch(e){}},7000);};
{const ap=stApply;stApply=function(o){const r=ap.apply(this,arguments);try{if(o&&o.S2_X_EXPOSE&&!SV().S2_X_WANT){SV().S2_X_WANT=Date.now();save();}}catch(e){}return r;};}

if(typeof xComposer==='function'){const xc=xComposer;xComposer=function(mode='post',id){const r=xc.apply(this,arguments);try{if(mode==='post'){O.querySelector('.x-compose-sheet .x-presets')?.remove();
  const sv=SV();if((sv.S2_X_WANT||sv.S2_X_CAN)&&!sv.S2_X_EXPOSE_AT&&!ST().ending)O.querySelector('.x-compose-sheet')?.insertAdjacentHTML('beforeend',`<div class="x-presets">${B('s2-x-preset',esc(XPOST))}</div>`);}}catch(e){}return r;};
 extraActions['s2-x-preset']=()=>{const t=$('#x-compose-text');if(!t)return;t.value=I18N.t(XPOST);t.dataset.s2ExposePreset='1';t.dispatchEvent(new Event('input'));};}

const xHim=t=>{const n=String((typeof state!=='undefined'&&state.s2NickHim)||'').trim();return /신유|정환|투어스|tws/i.test(t)||(!!n&&t.includes(n));};
const xTopic=t=>/바람|양다리|환승|전\s*애인|전\s*여친|전여자|여자\s*친구|여친|사귀|연애|열애|교제|만나고|만났|사진|그\s*여자|거짓말|속였|속이|폭로|사실|증거|헤어|배신|두\s*집\s*살림/.test(t);
const xAsk=t=>{try{const ac=new AbortController();setTimeout(()=>ac.abort(),3500);
 return fetch('/api/understand',{method:'POST',headers:{'Content-Type':'application/json'},signal:ac.signal,body:JSON.stringify({mode:'choice',locale:'ko',text:t.slice(0,200),opts:['대사 3018','대사 3019','대사 3020']})})
  .then(r=>r.ok?r.json():null).then(j=>!!j&&(j.pick===0||j.pick===1)).catch(()=>false);}catch(e){return Promise.resolve(false);}};
{const xp=extraActions['x-publish'];if(xp)extraActions['x-publish']=function(...a){
 const input=$('#x-compose-text'),draft=input?.value.trim()||'',sv=SV();
 const preset=input?.dataset.s2ExposePreset==='1'&&draft===I18N.t(XPOST).trim();
 const t=preset?XPOST:draft,want=!!t&&(sv.S2_X_WANT||sv.S2_X_CAN)&&!sv.S2_X_EXPOSE_AT&&!ST().ending;
 if(preset)input.value=t;
 const before=xs.mine[0],r=xp.apply(this,a),post=xs.mine[0];if(!want||!post||post===before)return r;
 const id=post.id;const go=()=>{if(SV().S2_X_EXPOSE_AT)return;SV().S2_X_POST_ID=id;xGo();};
 const h=xHim(t),k=xTopic(t);if(h&&k)go();else if(h||k)xAsk(t).then(ok=>{if(ok)go();});
 return r;};}

if(typeof SS_REPLY_ME!=='undefined'&&typeof ssReplies==='function'){
 const EXPOSE_RE=['대사 3021','대사 3022','대사 3023','대사 3024','대사 3025','대사 3026','대사 3027','대사 3028','대사 3029','대사 3030','대사 3031','대사 3032','대사 3033','대사 3034','대사 3035','대사 3036'];
 const PLAIN_RE=['ㅋㅋㅋ 공감','대사 3037','대사 3038','ㅠㅠ','대사 3039','ㅇㅈ','ㅋㅋㅋㅋ','대사 3040'];
 const rs=ssReplies;ssReplies=function(p){if(p&&p.by==='me'){const pool=String(p.id)===String(SV().S2_X_POST_ID||'')?EXPOSE_RE:PLAIN_RE;SS_REPLY_ME.splice(0,SS_REPLY_ME.length,...pool);}return rs.apply(this,arguments);};}
if(typeof X_POSTS!=='undefined'){const on=()=>{const a=SV().S2_X_EXPOSE_AT;return !!a&&Date.now()>=a;};
 const P2=(id,by,ago,text,stats)=>({id,stage:2,by,ago,text,stats,when:on});
 X_POSTS.push(P2('S2-X902','s_lurk','1분','대사 3041',[120,640,2210,'9.1만']),
  P2('S2-X903','s_ssun','2분','대사 3025',[302,2210,5530,'32만']),
  P2('S2-X904','s_cap','3분','대사 3042',[88,1720,3302,'18만']));}

window.S2_IMG.poster='assets/story2/drama-poster.webp?v=2';

{const sc=END_SCENES['S2-END-04'];if(sc){const l0=sc.lines;Object.defineProperty(sc,'lines',{configurable:true,enumerable:true,get(){return SV().S2_X_POSTED?l0:[];},set(v){}});}}

const SB_TW='S2-X-mwbgv52j0008';
if(A['x~mwbgv52j0008.o']?.length&&!N[SB_TW])N[SB_TW]={conv:'sb',at:null,lines:()=>them(A['x~mwbgv52j0008.o']),choices:[]};
const sbTw=()=>{const s=ST(),a=s.s.S2_X_EXPOSE_AT;if(!a||!N[SB_TW]||s.nodes[SB_TW]||Date.now()<a+14000)return;
 if((s.day||0)>=4){s.nodes[SB_TW]={deliveredAt:Date.now(),answeredAt:Date.now(),skipped:true};save();return;}
 stDeliver(SB_TW);
 if(s.nodes[SB_TW])s.nodes[SB_TW].answeredAt=Date.now();save();};
{const ec=seEndingCheck;seEndingCheck=function(){const s=ST(),a=s.s.S2_X_EXPOSE_AT;try{sbTw();}catch(e){}

 if(s.s.S2_X_WANT&&!a&&!s.ending&&!s.endingAt)return;

 return ec.apply(this,arguments);};}

const hideIf=(c,fn)=>{const h=Object.getOwnPropertyDescriptor(c,'hide');Object.defineProperty(c,'hide',{configurable:true,enumerable:true,get(){return fn()||(h?.get?h.get.call(c):!!h?.value);},set(v){}});};
const nodesOf=root=>Object.keys(N).filter(k=>k===root||k.startsWith(root+'~'));
const allEvents=()=>[...(typeof STORY_D0!=='undefined'?STORY_D0:[]),...Object.values(STORY_DAYS).flatMap(d=>d.events||[])];
const isRead=c=>/^\[(읽씹|입씹)\]$/.test(String(c.t||'').trim());

const SY_FIRST='S2-X-mwapyxvc78ov';
const syFirstSent=()=>{const n=ST().nodes[SY_FIRST];return !!n&&!n.skipped&&!!n.answeredAt;};
{for(const k of nodesOf('S2-SB-01'))for(const c of N[k].choices||[])if(/지금\s*연락/.test(String(c.t||'')))c.fx={...(c.fx||{}),S2_SY_OPEN:true};
 for(const e of allEvents()){if(e.node===SY_FIRST){e.after=['s2-sy-open',6];e.need='S2_SY_OPEN';delete e.or;}else if(e.after?.[0]===SY_FIRST)delete e.or;}
 const ap=stApply;stApply=function(o){const r=ap.apply(this,arguments);try{const s=ST();if(o&&o.S2_SY_OPEN&&!s.fired['s2-sy-open']){s.fired['s2-sy-open']=Date.now();save();}}catch(e){}return r;};

 const sbDone=s=>{if(!s.nodes['S2-SB-01']?.answeredAt)return false;const k=Object.keys(s.nodes).filter(x=>x.split('~')[0]==='S2-SB-01');
  if(k.some(x=>!s.nodes[x].answeredAt))return false;if((s.next||[]).some(n=>String(n.node).split('~')[0]==='S2-SB-01'))return false;
  return !(s.log?.sb||[]).some(l=>(l.showAt||0)>Date.now());};
 const se=stEvents;stEvents=function(){try{const s=ST();if(!s.day&&!s.nodes[SY_FIRST]&&!s.s.S2_SY_OPEN&&sbDone(s)){s.nodes[SY_FIRST]={deliveredAt:Date.now(),answeredAt:Date.now(),skipped:true};s.fired['s2x-'+SY_FIRST]=Date.now();save();}}catch(e){}return se.apply(this,arguments);};}

for(const c of N['S2-YJ-01']?.choices||[])if(/^연락했는데/.test(String(c.t||'').trim()))hideIf(c,()=>!syFirstSent());

for(const c of N['S2-SY-01']?.choices||[])if(/설명 못 할 거면/.test(String(c.t||''))){const r0=c.r;c.r=()=>{const l=rOf({r:r0});return T()==='cheat'?l.filter(x=>!/늦더라도\s*꼭\s*설명할게/.test(String(x))):l;};}

for(const k of nodesOf('S2-DH-04'))for(const c of N[k].choices||[])if(/마음만 받을게|이번 주는 안\s*돼/.test(String(c.t||'')))c.fx={...(c.fx||{}),S2_DH5_OFF:true};
{const dv=stDeliver;stDeliver=function(id){const s=ST();if(id==='S2-DH-05'&&SV().S2_DH5_OFF&&!s.nodes[id]){s.nodes[id]={deliveredAt:Date.now(),answeredAt:Date.now(),skipped:true};save();return;}return dv.apply(this,arguments);};}

const SB_CHECK='S2-X-mwbyzo9id7ar',SY_TALK='S2-X-mwb7vdmewg6q';

{for(const k of nodesOf(SY_TALK))for(const c of N[k].choices||[])if(c&&(isRead(c)||(!c.next&&!c.then)))c.fx={...(c.fx||{}),...(isRead(c)?{S2_SB_CHECK:true}:{}),S2_X_CAN:true};
 for(const k of nodesOf(SB_CHECK))for(const c of N[k].choices||[])if(c&&/^그래야겠다/.test(String(c.t||'').trim()))c.fx={...(c.fx||{}),S2_X_EXPOSE:true};
 for(const e of allEvents()){if(e.node===SB_CHECK){e.after=['s2-sb-check',60];e.need='S2_SB_CHECK';delete e.or;}
  else if(e.after?.[0]===SB_CHECK&&!mine(e.node)){e.after=[SY_TALK,clk(40)];e.or=['s2x-'+SY_TALK,clk(150,3)];}}
 const ap=stApply;stApply=function(o){const r=ap.apply(this,arguments);try{const s=ST();if(o&&o.S2_SB_CHECK&&!s.fired['s2-sb-check']){s.fired['s2-sb-check']=Date.now();save();}}catch(e){}return r;};

 const dc=sdDayCheck;sdDayCheck=function(){const s=ST();if(s.s.S2_SB_CHECK&&!s.nodes[SB_CHECK])return;return dc.apply(this,arguments);};

 setInterval(()=>{try{const s=ST();if(!s?.startedAt||s.ending||s.overnight||!s.s.S2_SB_CHECK||s.nodes[SB_CHECK])return;
  const at=s.fired['s2-sb-check'];if(!at||Date.now()<at+60000)return;
  if(STORY_DAYS[s.day]?.events?.some(e=>e.node===SB_CHECK))return;
  s.fired['s2x-'+SB_CHECK]=s.fired['s2x-'+SB_CHECK]||Date.now();stDeliver(SB_CHECK);save();}catch(e){}},5000);}

{const top=N['S2-SY-04']?.choices?.find(c=>/그만할래|그만하래/.test(String(c.t||''))),mid=top?.next&&N[top.next];
 const tell=mid?.choices?.find(c=>/^말해\s*봐$/.test(String(c.t||'').trim())),done=mid?.choices?.find(c=>/^됐어$/.test(String(c.t||'').trim()));
 for(const c of (done?.next&&N[done.next]?.choices)||[]){const t=String(c.t||'').trim();
  if(/늦었어$/.test(t))c.fx={...(c.fx||{}),S2_BREAKUP:true,S2_SELF_END:true};
  else if(/말해\s*봐$/.test(t)&&tell){const r0=c.r;c.r=()=>{const own=rOf({r:r0});return own.length?own:rOf(tell);};c.fx={...(c.fx||{}),S2_TOLD:true};}}}

const SB_7='S2-X-mwd453ns08bl';
if(N[SY_TALK])N[SY_TALK].at='14:30';
if(N['S2-SY-06'])N['S2-SY-06'].at='18:03';
if(N[SB_7])N[SB_7].at='22:00';

for(const e of allEvents()){if(!e.node||!mine(e.node)||e.or||e.need||!Array.isArray(e.after))continue;
 const before=allEvents().find(x=>x!==e&&x.node===e.after[0]);if(before)e.or=[before.id,clk(150,3)];}

{const dv=stDeliver;stDeliver=function(id){const s=ST();if(id===SB_7&&!s.nodes[id]){const c=s.nodes[SB_CHECK];
  if(!c||c.skipped){s.nodes[id]={deliveredAt:Date.now(),answeredAt:Date.now(),skipped:true};save();return;}}return dv.apply(this,arguments);};}

const FREE=c=>!!c&&/^\[유저\s*입력\s*답변\]$/.test(String(c.t||'').trim());
if(typeof chat==='function'){const ch0=chat;chat=function(id){const out=ch0.apply(this,arguments);
 try{const node=typeof stPendingNode==='function'?stPendingNode(id):null,cs=node?N[node]?.choices||[]:[],i=cs.findIndex(FREE);
  S.querySelectorAll('.st-choices [data-a="st-choose"]').forEach(b=>{if(FREE(N[b.dataset.id]?.choices?.[Number(b.dataset.i)]))b.remove();});
  const inp=$('#message-input');
  if(inp&&i>=0&&!ST().nodes[node]?.answeredAt){inp.readOnly=false;inp.removeAttribute('inputmode');inp.maxLength=200;
   $('#composer')?.addEventListener('submit',e=>{if(S.querySelector('.st-choices .picked'))return;const v=inp.value.trim();if(!v)return;
    e.preventDefault();e.stopImmediatePropagation();const c=cs[i],push=stPush;inp.value='';

    stPush=function(conv,who,text,...a){const line=push.call(this,conv,who,text,...a);
     if(conv===id&&who==='me'&&text===c.t&&line){line.text=v;line.typed=true;}return line;};
    try{stChoose(node,i);}finally{stPush=push;}},true);}}catch(e){}
 return out;};
 if(typeof extraActions!=='undefined'&&extraActions.chat)extraActions.chat=chat;}

{const choose=stChoose;
 stChoose=function(id,idx){
  if(id!=='S2-SB-02~3'||ST().nodes[id]?.answeredAt)return choose.apply(this,arguments);
  const log=ST().log.sb,start=log.length;
  const result=choose.apply(this,arguments);
  const sent=log.slice(start).filter(line=>line.who==='me');
  for(const line of sent)line.readAt=line.showAt||Date.now();
  if(sent.length){save();stRefresh(true);}
  return result;
 };}

{const over=()=>T()==='cheat'||!!SV().S2_SELF_END;
 for(const c of N['S2-SB-05']?.choices||[]){const t=String(c.t||'').trim();
  if(/^버려야지/.test(t))hideIf(c,()=>!over());else if(/^(줄 거야|버릴까)$/.test(t))hideIf(c,()=>!!SV().S2_SELF_END);}}
})();
