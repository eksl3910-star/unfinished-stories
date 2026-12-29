

(()=>{if(window.TUS_STORY!==2)return;const P=window.S2_PATCH||{edits:{},adds:{}};if(!Object.keys(P.edits).length&&!Object.keys(P.adds).length)return;
const T=()=>ST().s.S2_TRUTH||'family',E=P.edits,A=P.adds;

const RD=s=>typeof s==='string'?s.replace(/\[입씹\]/g,'[읽씹]'):s;for(const k in E)E[k]=RD(E[k]);for(const k in A)A[k]=A[k].map(RD);


const CAP='대사 2264',cap=list=>list.flatMap(x=>typeof x==='string'&&x.trim().startsWith(CAP)?[{img:window.S2_IMG?.capture||''},...(x.trim().slice(CAP.length).trim()?[x.trim().slice(CAP.length).trim()]:[])]:[x]);


const STRICT=!!P.strict;


if(STRICT){const dv=stDeliver;stDeliver=function(){try{const s=ST();if(s.callback)delete s.callback;}catch(e){}return dv.apply(this,arguments);};}
const fix=(arr,base)=>{const t=T(),k=i=>[`${base}.${t}.r${i}`,`${base}.r${i}`].find(x=>x in E);

 const out=[];arr.forEach((x,i)=>{const key=k(i);if(key===undefined){if(!STRICT)out.push(x);return;}if(x&&typeof x==='object'&&/^\s*\[(사진|링크|캡처본)\]\s*$/.test(E[key]||'')){out.push(x);return;}if(E[key])out.push(E[key]);});


 const own={링크:arr.find(x=>x&&typeof x==='object'&&x.link),사진:arr.find(x=>x&&typeof x==='object'&&x.img)};
 const swap=x=>{const m=typeof x==='string'&&x.trim().match(/^\[(링크|사진)\]$/);return m&&own[m[1]]?own[m[1]]:x;};
 return cap(out.concat(A[`${base}.${t}.r`]||A[`${base}.r`]||[]).map(swap));};
const wrap=(v,base)=>{const f=typeof v==='function'?v:()=>v;return ()=>fix(f()||[],base);};

const choice=(c,base)=>{const t0=Object.getOwnPropertyDescriptor(c,'t');if(`${base}.t0` in E&&!(t0&&t0.get))c.t=E[`${base}.t0`]||c.t;

 const addT=(A[`${base}.t`]||[]).filter(Boolean),lead=!E[`${base}.t0`]&&addT.length>0&&!(P.rowdels||[]).includes(base)&&!(t0&&t0.get);if(lead)c.t=addT[0];

 if(!lead&&((`${base}.t0` in E&&E[`${base}.t0`]==='')||(STRICT&&!(`${base}.t0` in E))||(P.rowdels||[]).includes(base))){const h=Object.getOwnPropertyDescriptor(c,'hide');Object.defineProperty(c,'hide',{configurable:true,enumerable:true,get(){return true;}});void h;}
 const more=c.more||[];const m=more.map((x,i)=>`${base}.t${i+1}` in E?E[`${base}.t${i+1}`]:(STRICT?'':x)).filter(Boolean).concat(lead?addT.slice(1):addT);if(m.length||more.length)c.more=m.length?m:null;
 c.r=wrap(c.r,base);if(c.next&&STORY_NODES[c.next])STORY_NODES[c.next].choices.forEach((x,j)=>choice(x,`${base}-${j}`));};
for(const [id,n] of Object.entries(STORY_NODES)){if(!id.startsWith('S2-')||id.includes('~'))continue;n.lines=wrap(n.lines,id+'.o');n.choices.forEach((c,i)=>choice(c,`${id}.c-${i}`));}

if(window.IG_DM?.threads['s2-her']){const th=IG_DM.threads['s2-her'],a=th.after,ld=Object.getOwnPropertyDescriptor(a,'lines').get,cd=Object.getOwnPropertyDescriptor(a,'choices').get;
 Object.defineProperty(a,'lines',{configurable:true,get(){return fix(ld.call(a),`dm.${T()}.o`);}});
 Object.defineProperty(a,'choices',{configurable:true,get(){const t=T();return cd.call(a).map((c,i)=>(P.rowdels||[]).includes(`dm.${t}.c-${i}`)?null:(()=>{const b=`dm.${t}.c-${i}`,add=(A[`${b}.t`]||[]).filter(Boolean),lead=E[`${b}.t0`]||(STRICT?'':c.t),more=lead?add:add.slice(1);

  return {...c,t:lead||add[0]||'',more:more.length?more:null,r:fix(c.r,b)};})()).filter(c=>c&&c.t);}});}

for(const [id,sc] of Object.entries(END_SCENES))sc.lines=wrap(sc.lines,'end.'+id);
})();


(()=>{if(window.TUS_STORY!==2)return;
 const jong=s=>{const c=s.charCodeAt(s.length-1)-0xAC00;return c>=0&&c<11172&&c%28!==0;};

 const given=()=>{const n=String((typeof state!=='undefined'&&state.name)||'').trim();return /^[가-힣]{3,4}$/.test(n.replace(/⁠/g,''))?n.slice(1):n;};

 const PART={'(이/가)':['이','가'],'(을/를)':['을','를'],'(은/는)':['은','는'],'(과/와)':['과','와'],'(이)':['이','']};
 const part=(w,p)=>w+PART[p][jong(w)?0:1];





 const NICK_KEY='s2-nick-v1';
 const keepNick=()=>{try{localStorage.setItem(NICK_KEY,JSON.stringify({s2NickMe:state.s2NickMe||'',s2NickHim:state.s2NickHim||''}));}catch(e){}};
 try{const raw=JSON.parse(localStorage.getItem(NICK_KEY)||'null')||JSON.parse(localStorage.getItem('iphone-story-v2')||'null');if(raw&&typeof state!=='undefined')for(const k of ['s2NickMe','s2NickHim'])if(typeof raw[k]==='string'&&!state[k])state[k]=raw[k];}catch(e){}
 const nick=k=>String((typeof state!=='undefined'&&state[k])||'').trim();
 const HIM='정환';
 const forms=(w,isName)=>w?{call:w+(jong(w)?'아':'야'),fam:isName?w+(jong(w)?'이':''):w}:{call:'',fam:'너'};


 const put=(s,tag,f)=>s.replace(new RegExp('\\['+tag+'\](\((?:이\/가|을\/를|은\/는|과\/와|이)\))?','g'),(m,p,at,all)=>p?part(f.fam,p):(/^[\s.?!~…]*$/.test(all.slice(at+m.length))||(!all.slice(0,at).trim()&&/^[\s,]/.test(all.slice(at+m.length)))?f.call:f.fam));
 const TAG=/\[(이름|애칭|내가 듣는 애칭|내가 부르는 애칭)\]/;
 const fill=s=>{if(typeof s!=='string')return s;

  if(s.trim()==='정환아'&&nick('s2NickHim'))s='대사 2685';
  if(!TAG.test(s))return s;

  s=s.replace(/\[이름\](\s*)씨/g,(m,sp)=>given()?given()+sp+'씨':'');if(!TAG.test(s))return s.replace(/\s{2,}/g,' ').trim();
  const him=nick('s2NickHim'),me=nick('s2NickMe');

  s=put(s,'대사 3014',forms(him||HIM,true));
  s=s.replace(/\[내가 듣는 애칭\]/g,'[애칭]');
  if(me)s=put(s,'애칭',forms(me,true));
  if(!/\[(이름|애칭)\]/.test(s))return s;const g=given();

  return put(put(s,'이름',forms(g,true)),'애칭',forms(g,true)).replace(/\s{2,}/g,' ').trim();};
 window.S2_FILL_NAME=fill;


 const p0=stPush;stPush=function(conv,who,text,...a){const t=fill(text);if(t==='')return;const r=p0.call(this,conv,who,t,...a);
  try{if(typeof text==='string'&&text!==t){const lg=ST().log?.[conv];const l=lg&&lg[lg.length-1];if(l&&l.text===t)l.raw=text;}}catch(e){}return r;};

 const nameSig=()=>nick('s2NickMe')+'|'+nick('s2NickHim')+'|'+given();let lastSig='';
 const refill=()=>{const k=nameSig();if(k===lastSig)return;try{const L=ST().log;for(const c in L)for(const l of L[c]||[])if(typeof l.raw==='string'){const t=fill(l.raw);if(t)l.text=t;}lastSig=k;}catch(e){}};
 window.S2_REFILL_NAMES=refill;
 if(typeof stMsg==='function'){const m0=stMsg;stMsg=function(...a){refill();return m0.apply(this,a);};}
 setInterval(refill,1000);


 const ch0=stChoose;stChoose=function(id,idx){const c=STORY_NODES[id]?.choices?.[idx],m=c?.more;
  if(Array.isArray(m)&&m.some(x=>typeof x==='string'&&(TAG.test(x)||x.trim()==='정환아'))){const f=m.map(fill).filter(x=>x!=='');c.more=f.length?f:null;try{return ch0.apply(this,arguments);}finally{c.more=m;}}
  return ch0.apply(this,arguments);};

 const callHim=t=>{const v=t.trim();return v==='정환아'||v===(window.TUS_CAST?.swap('대사 2246')||'대사 2246');};
 new MutationObserver(()=>{for(const b of document.querySelectorAll('[data-a="st-choose"]')){const t=b.textContent;if(TAG.test(t)||(callHim(t)&&nick('s2NickHim')))b.textContent=fill(callHim(t)?'대사 2246':t);}}).observe(document.documentElement,{childList:true,subtree:true});

 const st=document.createElement('style');st.textContent='.onb-nick-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}.onb-nick-row input{min-width:0}';document.head.appendChild(st);

 const bind=(el,k)=>{if(!el)return;const f=()=>{state[k]=el.value.trim();refill();save();keepNick();};for(const ev of ['input','change','blur','compositionend'])el.addEventListener(ev,f);};
 const addNick=()=>{const row=document.querySelector('#setup-form .onb-name-row');
  if(row&&!document.querySelector('#s2-nick-me')){row.insertAdjacentHTML('afterend',`<div class="onb-nick-row"><label class="onb-field"><span>내가 듣는 애칭</span><input id="s2-nick-me" maxlength="8" placeholder="선택" value="${esc(nick('s2NickMe'))}"></label><label class="onb-field"><span>내가 부르는 애칭</span><input id="s2-nick-him" maxlength="8" placeholder="선택" value="${esc(nick('s2NickHim'))}"></label></div>`);
   bind(document.querySelector('#s2-nick-me'),'s2NickMe');bind(document.querySelector('#s2-nick-him'),'s2NickHim');}};
 const s0=setup;setup=function(){const r=s0.apply(this,arguments);addNick();return r;};addNick();


 extraActions['nick-settings']=()=>{const f=(id,label,v)=>`<label class="ne-row"><span style="width:auto;min-width:118px">${label}</span><input id="${id}" maxlength="8" value="${esc(v)}" placeholder="선택" autocomplete="off" data-i18n-user></label>`;
  darkPage('애칭',`<div class="ios-group ne-group">${f('ne-nick-me','대사 3015',nick('s2NickMe'))}${f('ne-nick-him','대사 3014',nick('s2NickHim'))}</div>`,'nick-settings-back');
  for(const [id,k] of [['ne-nick-me','s2NickMe'],['ne-nick-him','s2NickHim']]){const el=S.querySelector('#'+id);bind(el,k);el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();el.blur();}});}};
 extraActions['nick-settings-back']=()=>extraActions['general-detail']('about');
 if(extraActions['general-detail']){const gd=extraActions['general-detail'];extraActions['general-detail']=function(id){const r=gd.apply(this,arguments);if(id!=='about')return r;
  const c=S.querySelector('[data-a="cast-settings"]');if(c&&!S.querySelector('[data-a="nick-settings"]'))c.insertAdjacentHTML('afterend',darkRow('nick-settings','애칭'));return r;};}
})();
