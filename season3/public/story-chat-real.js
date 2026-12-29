

(()=>{
const typeMs=t=>typeof t!=='string'?1800+Math.random()*1200:Math.min(6500,700+t.length*120)*(.8+Math.random()*.4);
let moreQueue=null;
const basePush=stPush;stPush=function(conv,who,text,showAt,day){const s=ST(),log=s.log[conv];
 let att=null;if(text&&typeof text==='object'){att=text;text=text.img?'사진':text.link;}
 const put=(tx,at)=>{basePush(conv,who,tx,at,day);const l=log.at(-1);if(att){if(att.img)l.img=att.img;if(att.link)l.link={url:att.link,title:att.title||'',host:att.host||'',post:att.post||''};}return l;};
 if(!log)return basePush(conv,who,text,showAt,day);
 if(who==='me'){const l=put(text,showAt);if(moreQueue){const extra=moreQueue;moreQueue=null;let t=showAt||Date.now();for(const m of extra){t+=600+Math.min(2200,m.length*90);basePush(conv,'me',m,t,day);}}return l;}
 if(who!=='them'||!showAt||s.ending)return put(text,showAt);
 const now=Date.now(),T=typeMs(text),prev=[...log].reverse().find(l=>l.who==='them'&&l.showAt&&l.showAt>=now-400);
 const lastThem=log.reduce((i,l,k)=>l.who==='them'?k:i,-1),mine=log.slice(lastThem+1).filter(l=>l.who==='me'),lastMe=mine.at(-1);
 let at=showAt;
 if(prev&&prev.showAt>=showAt-2500)at=Math.max(showAt,prev.showAt+350+T);
 else if(lastMe&&now-(lastMe.showAt||0)<15000){const read=Math.max(now,lastMe.showAt||now)+900+Math.random()*2600;at=Math.max(showAt,read+T);mine.forEach(l=>{if(!(l.readAt>0))l.readAt=read;});}
 const l=put(text,Math.round(at));l.typeFrom=Math.round(at-T);return l;};
const baseChoose=stChoose;stChoose=function(id,idx){const ch=STORY_NODES[id]?.choices[idx];moreQueue=ch?.more?.length?ch.more.slice():null;const out=baseChoose(id,idx);moreQueue=null;return out;};

const baseMsg=stMsg;stMsg=function(l,conv,first,showTime){if(!l.img&&!l.link)return baseMsg(l,conv,first,showTime);const html=baseMsg({...l,text:'⁣'},conv,first,showTime);
 const inner=l.img?`<img class="st-chat-img" src="${esc(l.img)}" alt="">`:`<span class="st-link-url">${esc(l.link.url)}</span><span class="st-link-card"><b>${esc(l.link.title)}</b><small>${esc(l.link.host)}</small></span>`;
 return html.replace(/<div class="balloon">[^<]*<\/div>/,l.link?.post?B('st-open-link',inner,`data-id="${esc(l.link.post)}" class="balloon st-link-balloon"`):`<div class="balloon ${l.img?'st-img-balloon':'st-link-balloon'}">${inner}</div>`);};

const typingNow=conv=>ST().log[conv].some(l=>l.who==='them'&&l.typeFrom&&l.typeFrom<=Date.now()&&l.showAt>Date.now());
stChatBody=function(conv){const all=stAllLines(conv),now=Date.now();let out='',day=null;all.forEach((l,i)=>{if(l.day!==day){day=l.day;out+=`<div class="date-pill">${stDatePill(l.day)}</div>`;}const prev=all[i-1],next=all[i+1];
  const first=!prev||prev.who!==l.who||prev.day!==l.day||prev.time!==l.time,last=!next||next.who!==l.who||next.day!==l.day||next.time!==l.time;
  const unseen=l.who==='me'&&(l.readAt?l.readAt>now:!all.slice(i+1).some(n=>n.who==='them'));out+=stMsg({...l,unseen},conv,first,last);});
 if(typingNow(conv))out+=`<div class="typing"><i></i><i></i><i></i></div>`;return out;};
const baseSig=stSig;stSig=function(conv){const me=ST().log[conv].filter(l=>l.who==='me'&&(l.readAt>Date.now()||l.showAt>Date.now())).length;return baseSig(conv)+'|'+typingNow(conv)+'|'+me;};

const isSmall=id=>!!STORY_NODES[id]?.small;
stPendingNode=function(conv){const s=ST(),now=Date.now();let small=null;
 for(const [id,n] of Object.entries(s.nodes)){const node=STORY_NODES[id];if(!node||node.conv!==conv||n.answeredAt)continue;
  if(isSmall(id)){small=small||id;continue;}if(s.log[conv].filter(l=>l.node===id&&l.who==='them').every(l=>l.showAt<=now)){if(small){s.nodes[small].answeredAt=-1;}return id;}}
 if(small&&!s.log[conv].some(l=>l.who==='them'&&l.showAt>now))return small;return null;};

const NUDGE={sb:[['대사 4608','바빠?'],['대사 4609','대사 4610']],sy:[['자?','대사 4611'],['…','대사 4612']],dh:[['야','대사 4613'],['읽씹 ㅋㅋ','대사 4614']],yj:[['대사 901','대사 4615'],['대사 4616','대사 4617']]};
setInterval(()=>{const s=ST();if(!s.startedAt||s.ending||s.overnight)return;s.nudged=s.nudged||{};const now=Date.now();
 for(const c of ST_CONV_ORDER){const id=stPendingNode(c);if(!id||isSmall(id)||s.nudged[id])continue;

  if(!(STORY_NODES[id]?.choices||[]).some(x=>x&&!x.hide&&x.t))continue;const vis=stVisible(c),last=vis.at(-1);if(!last||last.who!=='them'||!last.showAt)continue;
  if(now-last.showAt<(70+(id.length%4)*12)*1000)continue;s.nudged[id]=now;const pool=NUDGE[c]?.[stUnread(c)?0:1];if(!pool)continue;
  stPush(c,'them',pool[Math.floor(Math.random()*pool.length)],now+1200);save();}},2000);

let typing=0;
extraActions['st-choose']=(id,el)=>{const inp=$('#message-input');if(!inp)return stChoose(id,Number(el.dataset.i));const text=(typeof window.S2_FILL_NAME==='function'?window.S2_FILL_NAME:x=>x)(STORY_NODES[id]?.choices[Number(el.dataset.i)]?.t||'')||'';
 clearInterval(typing);S.querySelectorAll('.st-choices button').forEach(b=>b.classList.toggle('picked',b===el));inp.value='';let n=0;
 typing=setInterval(()=>{n=Math.min(text.length,n+1);inp.value=text.slice(0,n);inp.dispatchEvent(new Event('input'));if(n>=text.length)clearInterval(typing);},45);};
window.stStopTyping=()=>clearInterval(typing);

const baseChat=chat;chat=function(id){const inp=$('#message-input'),keep=current==='chat'&&inp?inp.value:'',focus=inp&&document.activeElement===inp;const picked=S.querySelector('.st-choices .picked')?.dataset.i;
 const out=baseChat.apply(this,arguments);const n=$('#message-input');if(n&&keep)n.value=keep;if(n&&focus)n.focus();

 if(n){n.readOnly=true;n.setAttribute('inputmode','none');}
 S.querySelector('.st-choices')?.addEventListener('pointerdown',e=>e.preventDefault());
 S.querySelectorAll('.st-choices [data-a="st-choose"]').forEach(b=>{const c=STORY_NODES[b.dataset.id]?.choices[Number(b.dataset.i)];if(c?.hide)return b.remove();if(c?.more?.length)b.textContent=[c.t,...c.more].join('\n');});
 if(picked!==undefined)S.querySelector(`.st-choices [data-i="${picked}"]`)?.classList.add('picked');

 $('#composer')?.addEventListener('submit',e=>{const b=S.querySelector('.st-choices .picked'),node=stPendingNode(person);if(b&&node&&n&&b.dataset.id===node){clearInterval(typing);e.preventDefault();e.stopImmediatePropagation();n.value='';stChoose(node,Number(b.dataset.i));}},true);
 n?.addEventListener('input',()=>$('#composer')?.classList.toggle('ready',!!n.value.trim()));$('#composer')?.classList.toggle('ready',!!n?.value.trim());return out;};
})();
