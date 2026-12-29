

(()=>{if(window.TUS_STORY!==2||typeof X_OWN==='undefined')return;
const SVs=()=>ST().s,T=()=>SVs().S2_TRUTH||'cheat',day=()=>ST().day||0,by=o=>typeof o==='string'||Array.isArray(o)?o:(o[T()]??o.def);
const now=()=>typeof stAbs==='function'?stAbs():0;

const OWN=[
 ['S2-OWN-01',0,'대사 3043',
  ['대사 3044','대사 3045','대사 3046','대사 3047'],
  ['ㅇㅈ','대사 3048','222','대사 3049']],
 ['S2-OWN-02',0,'대사 3050',
  ['대사 3051','대사 3052','대사 3053','대사 3054'],
  ['ㄹㅇ','대사 3055','대사 3056']],
 ['S2-OWN-03',0,'대사 3057',null,['대사 2738','대사 3058','ㅠㅠ']],
 ['S2-OWN-11',1,'대사 3059',
  ['대사 3060','대사 3061','대사 3062','대사 3063'],
  ['대사 3064','대사 3065','대사 3066']],
 ['S2-OWN-12',1,'대사 3067',
  ['대사 3068','대사 3069','대사 3070','대사 3071'],
  ['대사 3072','대사 2380','대사 3073']],
 ['S2-OWN-13',1,'대사 3074',null,['대사 3040','대사 3075','대사 3039']],
 ['S2-OWN-21',2,{cheat:'대사 3076',
   family:'대사 3077',
   crop:'대사 3078'},
  {cheat:['대사 3079','대사 3080','대사 3081','대사 3082'],
   family:['대사 3083','대사 3084','대사 3085','대사 3086'],
   crop:['대사 3087','대사 3088','대사 3089','대사 3090']},
  {cheat:['ㅠㅠ','대사 1349','대사 3091'],family:['대사 3092','대사 3093','대사 3094'],crop:['대사 3095','대사 3096','대사 1779']}],
 ['S2-OWN-22',2,'대사 3097',
  ['대사 3098','대사 3099','대사 3100'],
  ['ㅇㅈ','대사 3101','대사 3102']],
 ['S2-OWN-31',3,'대사 3103',
  ['대사 3104','대사 3105','대사 3106'],
  ['대사 3107','대사 3108','대사 3109']],
 ['S2-OWN-32',3,'대사 3110',
  ['대사 3111','대사 3112','대사 3113'],
  ['ㅠㅠ','대사 3092','대사 3114']],
 ['S2-OWN-41',4,'대사 3115',
  ['대사 3116','대사 3117','대사 1741'],
  ['대사 3118','대사 3119','🎂']],
 ['S2-OWN-42',4,{cheat:'대사 3120',
   family:'대사 3121',
   crop:'대사 3122'},
  {cheat:['대사 3123','대사 3124','대사 3125'],
   family:['대사 3126','대사 3127','대사 3128'],
   crop:['대사 3129','대사 3130','대사 3131']},
  {cheat:['대사 3132','대사 3133'],family:['대사 3092','대사 3134'],crop:['대사 3135','대사 3136']}]];
const S2OWN=Object.fromEntries(OWN.map(o=>[o[0],o]));

X_OWN.splice(0,X_OWN.length,...OWN.map(o=>{const r=[o[0],'',{}];Object.defineProperty(r,1,{enumerable:true,configurable:true,get(){return by(o[2]);}});return r;}));
const open=()=>{const sv=SVs();return !sv.S2_X_EXPOSE_AT&&!(sv.S2_X_WANT&&!sv.S2_X_EXPOSE_AT)&&!ST().ending;};
const ready=()=>OWN.filter(o=>o[1]<=day()&&!SVs()['DONE_'+o[0]]).sort((a,b)=>b[1]-a[1]).slice(0,3);
if(typeof xComposer==='function'){const xc=xComposer;xComposer=function(mode='post',id){const r=xc.apply(this,arguments);
 try{if(mode==='post'&&open()&&xStage()>=1){const box=O.querySelector('.x-compose-sheet');const list=ready();
  if(box&&list.length&&!box.querySelector('.x-presets'))box.insertAdjacentHTML('beforeend',`<div class="x-presets">${list.map(o=>B('x-preset',esc(by(o[2])),`data-id="${o[0]}"`)).join('')}</div>`);}}catch(e){}return r;};}

const QBY=['s_nyang','s_ddb','s_twinkle','s_tteok','s_yuyu','s_blue','s_plain','s_qq','s_77','s_mute','ss12','ss2'];
const seedOf=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
ssScheduleQuotes=function(m,kind){const o=S2OWN[kind];if(!o||!o[3])return;const pool=by(o[3]);if(!pool?.length)return;
 xs.quotes=xs.quotes||[];const t0=Math.floor(now()),seed=seedOf(m.id);let gap=2+(seed%3);
 pool.forEach((t,i)=>{const id='q'+m.id+'-'+i;if(xs.quotes.some(q=>q.id===id))return;
  xs.quotes.push({id,mine:m.id,by:QBY[(seed+i*5)%QBY.length],text:t,at:t0+gap,stats:[(seed>>i&15)+1,((seed>>(i+2))&63)+4,((seed>>(i+4))&255)+18,'0'],views:2400+((seed>>i)&0x7fff)});
  gap+=3+((seed>>(i*3))%11);});xSave();};

if(typeof ssReplies==='function'){const rs=ssReplies;const plain=['ㅋㅋㅋ','ㅠㅠ','대사 3137','ㅇㅈ','대사 3075'];
 ssReplies=function(p){if(!p||p.by!=='me'||String(p.id)===String(SVs().S2_X_POST_ID||''))return rs.apply(this,arguments);
  const m=xs.mine.find(x=>x.id===p.id);if(!m)return [];const txt=String(m.text||'').replace(/​/g,'').trim();
  const own=OWN.find(o=>by(o[2])===txt),pool=own?by(own[4]):plain,seed=seedOf(p.id);
  const since=(Date.now()-(Number(String(p.id).replace(/\D/g,''))||Date.now()))/25000;
  const n=own?Math.min(pool.length,1+Math.floor(since)):(seed%3===0?0:Math.min(2,Math.floor(since/2)));
  const out=[];for(let i=0;i<n;i++)out.push({h:floodHandle(i+(seed%97),51),text:pool[(seed+i)%pool.length],ago:tmAgo(i*3)});return out;};}

{const sv=SVs;['S2-X902','S2-X903','S2-X904'].forEach((id,i)=>{const p=X_POSTS.find(x=>x.id===id);if(!p)return;
 const base=()=>{const s=sv();if(!s.S2_X_EXPOSE_AT||Date.now()<s.S2_X_EXPOSE_AT)return undefined;if(s.S2_X_EXPOSE_ABS==null){s.S2_X_EXPOSE_ABS=Math.floor(now());try{save();}catch(e){}}return s.S2_X_EXPOSE_ABS;};
 Object.defineProperty(p,'_at',{enumerable:true,configurable:true,get(){const b=base();return b==null?undefined:b+i;}});
 Object.defineProperty(p,'ago',{enumerable:true,configurable:true,get(){const b=base();return b==null?'방금':tmAgo(Math.max(0,now()-b-i));}});});}
})();
