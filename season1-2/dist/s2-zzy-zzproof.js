

(()=>{if(window.TUS_STORY!==2||typeof xComposer!=='function'||typeof X_POSTS==='undefined'||typeof extraActions==='undefined')return;
const SV=()=>{try{return ST().s||{};}catch(e){return {};}};
const now=()=>typeof stAbs==='function'?stAbs():0;
const src=id=>(typeof MEDIA!=='undefined'&&MEDIA.photos?.[id])||'';
const gone=id=>{try{return (state.deleted||[]).includes(id);}catch(e){return false;}};
const hiddenIds=()=>{try{return prefs.photoHidden||[];}catch(e){return [];}};
const isProof=id=>!!id&&(hiddenIds().includes(id)||/PHOTO-00[1-6]|PHOTO-009|fourcut/i.test(id));

const isShot=id=>/^shot-/.test(String(id||''));
const isCap=id=>isShot(id)&&(SV().S2_CAP_SHOTS||[]).includes(id)&&(window.stShots?.()||[]).some(x=>x.id===id);
const CAP_RE=/옆에\s*있어주고\s*싶어|우리\s*그만하자/;
const seenH=el=>{const r=el.getBoundingClientRect();let top=r.top,bot=r.bottom;for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){if(getComputedStyle(p).overflowY==='visible')continue;const q=p.getBoundingClientRect();top=Math.max(top,q.top);bot=Math.min(bot,q.bottom);}return bot-top;};
const capOnScreen=()=>{try{if(!ST().startedAt||typeof current==='undefined'||current!=='chat'||typeof person==='undefined'||person!=='sy')return false;
 for(const el of S.querySelectorAll('.balloon')){const t=(I18N.originalText?.(el)||'')+' '+el.textContent;if(CAP_RE.test(t)&&seenH(el)>=Math.min(14,el.getBoundingClientRect().height))return true;}}catch(e){}return false;};
{const cs=extraActions['control-screenshot'];if(cs)extraActions['control-screenshot']=function(...a){const hit=capOnScreen(),before=(window.stShots?.()||[])[0]?.id,r=cs.apply(this,a);
 if(hit)setTimeout(()=>{try{const s=(window.stShots?.()||[])[0];if(!s||s.id===before)return;const sv=SV();sv.S2_CAP_SHOTS=[...(sv.S2_CAP_SHOTS||[]),s.id].slice(-30);save();}catch(e){}},900);return r;};}
const pickSrc=id=>isShot(id)?'shot:'+id:src(id);
const shotCell=id=>`<span class="photo-fill shot-fill" data-shot="${esc(id)}"></span>`;
const open=()=>{const sv=SV();return !!(sv.S2_X_WANT||sv.S2_X_CAN)&&!sv.S2_X_EXPOSE_AT&&!ST().ending;};

const xHim=t=>{const n=String((typeof state!=='undefined'&&state.s2NickHim)||'').trim();return /신유|정환|투어스|tws/i.test(t)||(!!n&&t.includes(n));};
const xTopic=t=>/바람|양다리|환승|전\s*애인|전\s*여친|전여자|여자\s*친구|여친|남자\s*친구|남친|사귀|연애|열애|교제|만나고|만났|사진|그\s*여자|거짓말|속였|속이|폭로|사실|진실|증거|헤어|배신|두\s*집\s*살림/.test(t);
const xAsk=t=>{try{const ac=new AbortController();setTimeout(()=>ac.abort(),3500);
 return fetch('/api/understand',{method:'POST',headers:{'Content-Type':'application/json'},signal:ac.signal,body:JSON.stringify({mode:'choice',locale:'ko',text:t.slice(0,200),opts:['대사 3018','대사 3490','대사 3020']})})
  .then(r=>r.ok?r.json():null).then(j=>!!j&&(j.pick===0||j.pick===1)).catch(()=>false);}catch(e){return Promise.resolve(false);}};
const judge=t=>{t=String(t||'').replace(/​/g,'').trim();if(xHim(t)||xTopic(t))return Promise.resolve(true);return t?xAsk(t):Promise.resolve(false);};
const start=id=>{const sv=SV();if(sv.S2_X_EXPOSE_AT)return;sv.S2_X_POST_ID=id;sv.S2_X_POSTED=Date.now();sv.S2_X_EXPOSE_AT=Date.now()+6000;try{save();}catch(e){}};

const css=document.createElement('style');css.textContent=
 '.s2-x-imgs{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:2px;aspect-ratio:16/10;overflow:hidden}.s2-x-imgs>*{width:100%;height:100%;min-height:0;object-fit:cover;display:block;position:relative;overflow:hidden}.s2-x-imgs.n3>:first-child{grid-row:span 2}'+
 '.ss-thumb.s2-proof-thumbs{width:auto;display:flex;gap:6px}.ss-thumb.s2-proof-thumbs>span{flex:0 0 60px;height:60px;border-radius:12px;overflow:hidden;position:relative}.ss-thumb.s2-proof-thumbs img,.ss-thumb.s2-proof-thumbs .shot-fill{width:100%;height:100%;border-radius:0;display:block}.ss-thumb.s2-proof-thumbs button{position:static;flex:0 0 24px;align-self:flex-start}'+
 '.s2-car>.shot-fill{flex:0 0 100%;width:100%;aspect-ratio:4/5;scroll-snap-align:center;position:relative;overflow:hidden;display:block}';
document.head.append(css);
if(typeof ssPreview==='function'){const pv=ssPreview;ssPreview=function(){const r=pv.apply(this,arguments);
 try{const set=ssAttach?.s2set,box=$('#ss-attach-preview'),clr=box?.querySelector('[data-a="ss-attach-clear"]');
  if(set&&set.length>1&&box)box.innerHTML=`<div class="ss-thumb s2-proof-thumbs">${set.map(id=>`<span>${isShot(id)?shotCell(id):`<img src="${esc(src(id))}" alt="">`}</span>`).join('')}${clr?clr.outerHTML:''}</div>`;}catch(e){}return r;};}

for(const name of ['ss-pick','ss-pick-shot']){const f=extraActions[name];if(!f)continue;extraActions[name]=function(id,...a){
 const prev=(typeof ssAttach!=='undefined'&&ssAttach)||null,r=f.call(this,id,...a);
 try{const cur=ssAttach;if(!prev||prev.camera||!cur||cur===prev||cur.camera)return r;
  const set=(Array.isArray(prev.s2set)?prev.s2set:[prev.photo]).filter(Boolean);if(!set.includes(id)){if(set.length>=4){ssAttach=prev;ssPreview();return r;}set.push(id);}
  ssAttach={src:pickSrc(set[0]),photo:set[0],hidden:set.some(x=>hiddenIds().includes(x)),s2set:set};ssPreview();}catch(e){}return r;};}

if(typeof xMedia==='function'){const xm=xMedia;xMedia=function(p){if(p&&Array.isArray(p.imgs)&&p.imgs.length>1){const n=Math.min(4,p.imgs.length);
  return `<div class="x-media x-photo s2-x-imgs n${n}">${p.imgs.slice(0,n).map(s=>String(s).startsWith('shot:')?shotCell(String(s).slice(5)):`<img src="${esc(s)}" alt="">`).join('')}</div>`+xm.call(this,{...p,img:'',imgs:null});}return xm.apply(this,arguments);};}

{const xp=extraActions['x-publish'];if(xp)extraActions['x-publish']=function(...a){
 const t=($('#x-compose-text')?.value||'').trim(),mode=O.dataset.xMode,att=(typeof ssAttach!=='undefined'&&ssAttach)||null,was=mode==='post'&&open();
 const ids=att&&!att.camera?(Array.isArray(att.s2set)?att.s2set:[att.photo]).filter(Boolean):[];
 const proof=ids.some(isCap)&&ids.some(isProof),set=att?.s2set,before=xs.mine[0]?.id;

 let hold=null;if(was&&!proof){const sv=SV();hold=[sv.S2_X_WANT,sv.S2_X_CAN];delete sv.S2_X_WANT;delete sv.S2_X_CAN;}
 let r;try{r=xp.apply(this,a);}finally{if(hold){const sv=SV();if(hold[0])sv.S2_X_WANT=hold[0];if(hold[1])sv.S2_X_CAN=hold[1];try{save();}catch(e){}}}
 const m=xs.mine[0];if(!m||m.id===before||mode!=='post')return r;
 if(set&&set.length>1){m.imgs=set.map(pickSrc);m.s2set=set.slice();xSave();try{xHome();}catch(e){}}
 if(!was)return r;

 if(!proof){if(xHim(t)||xTopic(t)||ids.length){m.s2noproof=ids.some(isProof)?2:ids.some(isCap)?3:1;xSave();}return r;}
 if(SV().S2_X_EXPOSE_AT){SV().S2_X_POST_ID=m.id;try{save();}catch(e){}}
 else judge(t).then(ok=>{if(ok&&!SV().S2_X_EXPOSE_AT&&!ST().ending&&xs.mine.some(x=>x.id===m.id)){start(m.id);banner('x','X','대사 3017',7000);}});
 return r;};}

const toIg=()=>{try{const sv=SV();if(!sv.S2_X_EXPOSE_AT||sv.S2_IG_SYNC||typeof ig==='undefined')return;const m=xs.mine.find(x=>String(x.id)===String(sv.S2_X_POST_ID||''));
  sv.S2_IG_SYNC=1;const set=m?(Array.isArray(m.s2set)?m.s2set:[m.photo]).filter(Boolean):[],id=set.find(x=>src(x)&&isProof(x));
  if(m&&id){const al=set.filter(x=>src(x)||isShot(x));ig.posts.unshift({id:'local-'+Date.now(),photoId:id,caption:String(m.text||'').replace(/​/g,'').trim(),acct:'A',s2expose:Date.now(),...(al.length>1?{s2album:al}:{})});ig.posts=ig.posts.slice(0,40);saveIG();}
  save();}catch(e){}};

if(typeof igPostCard==='function'){const pc=igPostCard;igPostCard=function(p){const h=pc.apply(this,arguments);try{const al=p&&Array.isArray(p.s2album)?p.s2album.filter(x=>src(x)||isShot(x)):[];if(al.length<2)return h;
  const a=h.indexOf('<div class="ig-post-media'),b=h.indexOf('<span class="ig-double-heart"',a);if(a<0||b<0)return h;
  return h.slice(0,a)+`<div class="ig-post-media" data-post-id="${esc(p.id)}"><div class="ig-carousel s2-car">${al.map(id=>isShot(id)?shotCell(id):`<img src="${esc(src(id))}" alt="" loading="lazy">`).join('')}</div><span class="ig-album-position">1/${al.length}</span>`+h.slice(b);}catch(e){return h;}};}

document.addEventListener('scroll',e=>{const el=e.target;if(!el||!el.classList||!el.classList.contains('s2-car'))return;const b=el.parentElement?.querySelector('.ig-album-position');
 if(b)b.textContent=(Math.min(el.children.length,Math.round(el.scrollLeft/(el.clientWidth||1))+1))+'/'+el.children.length;},true);

const since=()=>{const at=SV().S2_X_EXPOSE_AT;return at?(Date.now()-at)/1000:-1;};
const seedOf=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};

const RE_PROOF=['대사 3491','대사 3492','대사 3493','대사 3494','대사 3025','대사 3495','대사 3027',
 '대사 3030','대사 3029','대사 3496','대사 3497','대사 3026','대사 3032','대사 3034','대사 3498',
 '대사 3499','대사 3500','대사 3501','대사 3033','대사 3036','대사 3502','대사 3503',
 '대사 3504','대사 3505','대사 3506','대사 3507','대사 3031','대사 3508','대사 3509','대사 3510',
 '대사 3024','대사 3511','대사 3512','대사 3513','대사 3514','대사 3021'];
const RE_NONE=['대사 3515','대사 3516','대사 3517','대사 3518','대사 3519','대사 3520','대사 3521','대사 3522'];
const rows=(pool,n,seed)=>{const out=[];n=Math.min(pool.length,n);for(let i=n-1;i>=0;i--)out.push({h:floodHandle(i+(seed%97),51),text:pool[(seed+i*7)%pool.length],ago:tmAgo(Math.floor((n-1-i)/6))});return out;};
if(typeof ssReplies==='function'){const rs=ssReplies;ssReplies=function(p){try{if(p&&p.by==='me'){const m=xs.mine.find(x=>x.id===p.id);
   if(m&&m.s2noproof){const age=(Date.now()-(Number(String(m.id).replace(/\D/g,''))||Date.now()))/1000;
    const pool=m.s2noproof===2?RE_NONE.filter(x=>!/사진 한 장/.test(x)):m.s2noproof===3?RE_NONE.filter(x=>!/캡처라도/.test(x)):RE_NONE;return rows(pool,1+Math.floor(age/9),seedOf(m.id));}
   if(m&&String(m.id)===String(SV().S2_X_POST_ID||'')&&(m.img||m.imgs)){const t=since();if(t<0)return [];return rows(RE_PROOF,4+Math.floor(t/2.5),seedOf(m.id));}}}catch(e){}
  return rs.apply(this,arguments);};}

{const withPic=()=>{const m=xs.mine.find(x=>String(x.id)===String(SV().S2_X_POST_ID||''));return !!(m&&(m.img||m.imgs));};
 const base=()=>{const s=SV();if(!s.S2_X_EXPOSE_AT||Date.now()<s.S2_X_EXPOSE_AT)return undefined;if(s.S2_X_EXPOSE_ABS==null){s.S2_X_EXPOSE_ABS=Math.floor(now());try{save();}catch(e){}}return s.S2_X_EXPOSE_ABS;};
 const LIST=[
  ['S2-X911','s_nyang',3,'대사 3523',[412,9120,21040,'88만'],1],
  ['S2-X912','s_ddb',9,'대사 3524',[690,12210,30120,'142만'],1],
  ['S2-X913','s_twinkle',15,'대사 3525',[230,4410,15200,'61만'],0],
  ['S2-X914','s_plain',22,'대사 3526',[340,7730,19840,'73만'],0],
  ['S2-X915','s_tteok',30,'대사 3527',[88,2210,9930,'40만'],0],
  ['S2-X916','s_blue',41,'대사 3528',[520,10240,34110,'120만'],1],
  ['S2-X917','s_qq',52,'대사 3529',[140,3020,8840,'37만'],0]];
 LIST.forEach(([id,by,sec,text,stats,q],i)=>{if(X_POSTS.some(p=>p.id===id))return;const p={id,stage:2,by,text,stats,when:()=>withPic()&&since()>=sec};
  Object.defineProperty(p,'_at',{enumerable:true,configurable:true,get(){const b=base();return b==null?undefined:b-(LIST.length-i)*.01;}});
  Object.defineProperty(p,'ago',{enumerable:true,configurable:true,get(){const b=base();return b==null?'방금':tmAgo(Math.max(0,now()-b));}});
  if(q)Object.defineProperty(p,'quoteMine',{enumerable:true,configurable:true,get(){return SV().S2_X_POST_ID||undefined;}});
  X_POSTS.push(p);});}

const IG_C=['대사 3530','대사 3531','대사 3532','대사 3533','대사 3029','대사 3534','대사 3535','대사 3536','대사 3537',
 '대사 3538','대사 3539','대사 3540','대사 3541','대사 3542','대사 3412','대사 3543','대사 3544',
 '대사 3545','대사 3546','대사 3547','대사 3548','대사 3549','대사 3550','대사 3551'];
const igLikes=p=>{const t=Math.max(0,(Date.now()-p.s2expose-6000)/1000);return Math.floor(184000*(1-Math.exp(-t/120)));};
if(typeof igAllPosts==='function'){const all=igAllPosts;igAllPosts=function(){return all.apply(this,arguments).map(p=>{if(!p||!p.s2expose)return p;
  const t=Math.max(0,(Date.now()-p.s2expose-6000)/1000),likes=igLikes(p),n=t<=0?0:Math.min(IG_C.length,3+Math.floor(t/3)),seed=seedOf(p.id);
  const commentRows=Array.from({length:n},(_,k)=>{const i=n-1-k;return {alias:floodHandle(i+(seed%89),63),avatar:typeof SS_DEF!=='undefined'?SS_DEF:'',age:tmAgo(Math.floor(k/6)),text:IG_C[(seed+i*5)%IG_C.length],likes:String(Math.floor(((seed>>(i%13))&1023)*Math.min(1,t/60)))};});
  return {...p,likes,commentRows,comments:Math.max(commentRows.length,Math.floor(likes*.021))};});};}
const igGrown=()=>{const t=since();return t<=0||!SV().S2_IG_SYNC?0:Math.floor(12400*(1-Math.exp(-t/150)));};
if(typeof floodFollowers==='function'){const ff=floodFollowers;floodFollowers=function(){const f=ff.apply(this,arguments);try{if(ig.posts.some(p=>p.s2expose))f.ig+=igGrown();}catch(e){}return f;};}

function banner(app,title,text,ms){setTimeout(()=>{try{if(!ST().ending)floodBanner(app,title,text);}catch(e){}},ms);}
const BAN=[[11,'instagram',()=>floodHandle(3,63),'대사 3552'],[17,'x',()=>'X','대사 3553'],
 [26,'instagram',()=>'Instagram','대사 3554'],[38,'x',()=>xAccount('s_ddb').name,'대사 3555'],[50,'instagram',()=>floodHandle(8,63),'대사 3556']];
const pump=()=>{try{const s=ST(),sv=s.s;if(!s.startedAt||!sv.S2_X_EXPOSE_AT)return;toIg();if(s.ending)return;const t=since();if(t<0)return;
  const m=xs.mine.find(x=>String(x.id)===String(sv.S2_X_POST_ID||''));if(!m||!(m.img||m.imgs))return;let n=sv.S2_PROOF_BAN||0,ch=false;
  while(n<BAN.length&&t>=BAN[n][0]){const [sec,app,title,text]=BAN[n];if(t-sec<8&&(app!=='instagram'||ig.posts.some(p=>p.s2expose)))floodBanner(app,title(),text);n++;ch=true;}
  if(ch){sv.S2_PROOF_BAN=n;save();}}catch(e){}};
setInterval(pump,1500);
})();
