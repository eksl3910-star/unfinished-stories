

(()=>{
const P=typeof STORY_PATCH==='object'?STORY_PATCH:{edits:{},adds:{}};

const CAPS={'KY-102.c-2.r':['X-P004','X-P005','X-P006'],
 'SY-105.c-4-0.r':[{room:'대사 6081',time:'대사 6082',msgs:[['me','대사 6083'],['me','대사 6084'],['them','대사 6085']]},
  {room:'대사 6081',time:'대사 6086',msgs:[['me','대사 6087'],['them','대사 6088'],['me','…']]}],
 default:['X-P001','X-P002','X-P003']};
const tok=(t,g)=>t==='대사 5846'?{react:'❤️'}:t==='[캡처본]'?{caps:CAPS[g]||CAPS.default}:t;

const T={};
for(const [k,e] of Object.entries(P.edits)){const m=k.match(/^(.+?)\.(o|c-[\d-]+)\.([tr])(\d+)$/);if(!m)continue;const g=m[1]+'.'+m[2]+'.'+m[3];(T[g]=T[g]||{scene:m[1],part:m[2],kind:m[3],ed:{},orig:{}});T[g].ed[m[4]]=e.t;T[g].orig[e.o]=e.t;}
for(const g of Object.keys(P.adds)){const m=g.match(/^(.+?)\.(o|c-[\d-]+)\.([tr])$/);if(m)T[g]=T[g]||{scene:m[1],part:m[2],kind:m[3],ed:{},orig:{}};}
const byIndex=(arr,t,g)=>{const out=[];arr.forEach((x,i)=>{if(i in t.ed){if(t.ed[i]!=='')out.push(tok(t.ed[i],g));}else out.push(x);});(P.adds[g]||[]).forEach(x=>out.push(tok(x,g)));return out;};

const byText=(f,t,g)=>function(){const a=f.apply(this,arguments);if(!Array.isArray(a))return a;const out=[];a.forEach(x=>{if(typeof x==='string'&&x in t.orig){if(t.orig[x]!=='')out.push(tok(t.orig[x],g));}else out.push(x);});(P.adds[g]||[]).forEach(x=>out.push(tok(x,g)));return out;};

const choiceAt=(scene,part)=>{let id=scene,ch=null;for(const i of part.split('-').slice(1).map(Number)){if(ch){if(!ch.next||!ch.next.startsWith(id+'~'))return null;id=ch.next;}ch=STORY_NODES[id]?.choices[i];if(!ch)return null;}return ch;};
for(const [g,t] of Object.entries(T)){
 if(t.part==='o'){const n=STORY_NODES[t.scene];if(!n)continue;n.lines=typeof n.lines==='function'?byText(n.lines,t,g):byIndex(n.lines||[],t,g);continue;}
 const ch=choiceAt(t.scene,t.part);if(!ch)continue;
 if(t.kind==='t'){const L=byIndex([ch.t,...(ch.more||[])],t,g).filter(x=>typeof x==='string');if(!L.length)ch.hide=true;else{ch.t=L[0];ch.more=L.length>1?L.slice(1):null;}}
 else ch.r=typeof ch.r==='function'?byText(ch.r,t,g):byIndex(ch.r||[],t,g);}

for(const n of Object.values(STORY_NODES))for(const c of n.choices||[]){const nx=c.next&&STORY_NODES[c.next];if(nx?.small&&nx.choices.every(x=>x.hide)){delete c.next;delete c.delay;}}

{const ev=STORY_DAYS?.[1]?.events?.find(e=>e.id==='d1-sb2');if(ev)delete ev.node;}

const push0=stPush;stPush=function(conv,who,text,showAt,day){
 if(text&&typeof text==='object'&&text.react){const me=[...(ST().log[conv]||[])].reverse().find(l=>l.who==='me');if(me){const at=showAt||Date.now();me.react={e:text.react,at};if(!(me.readAt>0)||me.readAt>at)me.readAt=at;}return;}
 if(text&&typeof text==='object'&&text.caps){const r=push0.call(this,conv,who,'사진 '+text.caps.length+'장',showAt,day);const l=ST().log[conv]?.at(-1);if(l)l.caps=text.caps.slice();return r;}
 return push0.apply(this,arguments);};
const sig0=stSig;stSig=function(conv){const now=Date.now();return sig0(conv)+'|'+(ST().log[conv]||[]).filter(l=>l.react&&l.react.at<=now).length;};

const kakaoCap=c=>`<span class="cap-card cap-kk"><span class="cap-kk-hd">${esc(c.room)}</span><span class="cap-kk-time">${esc(c.time)}</span>${c.msgs.map(([w,t])=>`<span class="cap-kk-msg ${w==='me'?'me':''}">${esc(t)}</span>`).join('')}</span>`;
const capCard=id=>{if(id&&typeof id==='object')return kakaoCap(id);const p=typeof X_POSTS!=='undefined'&&X_POSTS.find(x=>x.id===id);if(!p)return '';const a=X_ACCOUNTS?.[p.by]||{},s=p.stats||[];
 return B('st-open-link',`<span class="cap-x"><span class="cap-hd"><i style="background:${esc(a.tone||'#555')}"></i><b>${esc(a.name||'')}</b><small>@${esc(a.handle||'')} · ${esc(p.ago||'')}</small></span><span class="cap-tx">${esc(p.text)}</span><span class="cap-ft">답글 ${s[0]??0} · 재게시 ${s[1]??0} · 마음 ${s[2]??0}</span></span>`,`data-id="${esc(p.id)}" class="cap-card"`);};
const msg0=stMsg;stMsg=function(l,conv,first,showTime){
 if(l.caps)return msg0({...l,text:'⁣'},conv,first,showTime).replace(/<div class="balloon">[^<]*<\/div>/,`<div class="balloon st-caps-balloon n${l.caps.length}">${l.caps.map(capCard).join('')}</div>`);
 const h=msg0(l,conv,first,showTime);
 return l.who==='me'&&l.react&&l.react.at<=Date.now()?h.replace(/<\/div><\/div>$/,`<div class="kk-reacts-theirs"><span class="kk-pill">${esc(l.react.e)}<b>1</b></span></div></div></div>`):h;};
})();
