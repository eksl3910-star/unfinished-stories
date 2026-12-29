

(()=>{if(window.TUS_STORY!==2||typeof ssReplies!=='function'||typeof ssScheduleQuotes!=='function')return;
const seedOf=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const pick=(pool,n,seed)=>{const left=pool.slice(),out=[];let r=seed>>>0||1;while(out.length<n&&left.length){r=Math.imul(r^r>>>15,2246822507)>>>0;out.push(left.splice(r%left.length,1)[0]);}return out;};
const now=()=>typeof stAbs==='function'?stAbs():0;

const P={
 'S2PH-01':[['대사 3138','대사 3139','대사 3140','대사 3141','대사 3142'],null],
 'S2PH-02':[['대사 3143','대사 3144','대사 3145','대사 3146'],null],
 'S2PH-03':[['대사 3147','대사 3148','대사 3149','대사 3150'],null],
 'S2PH-04':[['대사 3151','대사 3152','대사 3153','대사 3154','대사 3155'],null],
 'S2PH-05':[['대사 3156','대사 3157','대사 3158','대사 3159'],null],
 'S2PH-06':[['대사 3160','대사 3161','대사 3162','대사 3163'],null],
 'S2PH-20':[['대사 3164','대사 3165','대사 3166','대사 3167'],null],
 'S2PH-07':[['대사 3168','대사 3169','대사 3170','대사 3171','대사 3172','대사 3173'],
  ['대사 3174','대사 3175','대사 3176','대사 3177']],
 'S2PH-08':[['대사 3178','대사 3179','대사 3180','대사 3181','대사 3182','대사 3183'],
  ['대사 3184','대사 3185','대사 3186','대사 3187']],
 'S2PH-09':[['대사 3188','대사 3189','대사 3190','대사 3191','대사 3192','대사 3193'],
  ['대사 3194','대사 3195','대사 3196','대사 3197']],
 'S2PH-10':[['대사 3198','대사 3199','대사 3200','대사 3201','대사 3202','대사 3203'],
  ['대사 3204','대사 3205','대사 3206','대사 3207']],
 'S2PH-11':[['대사 3208','대사 3209','대사 3210','대사 3211','대사 3212','대사 3213'],
  ['대사 3214','대사 3215','대사 3216','대사 3217']],
 'S2PH-12':[['대사 3218','대사 3219','대사 3220','대사 3221','대사 3222','대사 3223'],
  ['대사 3224','대사 3225','대사 3226','대사 3227']],
 'S2PH-13':[['대사 3228','대사 3229','대사 3230','대사 3231','대사 3232','대사 3233'],
  ['대사 3234','대사 3235','대사 3236','대사 3237']],
 'S2PH-14':[['대사 3238','대사 3239','대사 3240','대사 3241','대사 3242','대사 3243'],
  ['대사 3244','대사 3245','대사 3246','대사 3247']],
 'S2PH-15':[['대사 3248','대사 3249','대사 3250','대사 3251','대사 3252','대사 3253'],
  ['대사 3254','대사 3255','대사 3256','대사 3257']],
 'S2PH-16':[['대사 3258','대사 3259','대사 3260','대사 3261','대사 3262','대사 3263'],
  ['대사 3264','대사 3265','대사 3266','대사 3267']],
 'S2PH-17':[['대사 3268','대사 3269','대사 3270','대사 3271','대사 3272','대사 3273'],
  ['대사 3274','대사 3275','대사 3276','대사 3277']],
 'S2PH-18':[['대사 3278','대사 3279','대사 3280','대사 3281','대사 3282','대사 3283'],
  ['대사 3284','대사 3285','대사 3286','대사 3287']],
 'S2PH-19':[['대사 3288','대사 3289','대사 3290','대사 3291','대사 3292','대사 3293'],
  ['대사 3294','대사 3295','대사 3296','대사 3297']]};
const SY_R=['대사 3298','대사 3299','대사 3300','대사 3301','대사 3302','대사 3027',
 '대사 3303','대사 3304','대사 3305','대사 3306','대사 3307','대사 3308',
 '대사 3309','대사 3310','대사 3311','대사 3312','대사 3313',
 '대사 3314','대사 3315','대사 3316','대사 3317','대사 3318','대사 3319',
 '대사 3320','대사 3321','대사 3322','대사 3323','대사 3324','대사 3325','대사 3326'];
const SY_Q=['대사 3327','대사 3328','대사 3329','대사 3330','대사 3331','대사 3332',
 '대사 3333','대사 3334','대사 3335','대사 3336','대사 3337',
 '대사 3338','대사 3339','대사 3340','대사 3341'];
const DAILY_R=['대사 3342','대사 3343','대사 3344','대사 3345','대사 3346'];
const QBY=['s_nyang','s_ddb','s_twinkle','s_tteok','s_yuyu','s_blue','s_plain','s_qq','s_77','s_mute','ss12','ss2'];
const SY_NO=/^S2PH-(0[1-6]|20)$/;
const isSy=id=>!!id&&!SY_NO.test(id)&&(/^S2PH-/.test(id)||(prefs.photoHidden||[]).includes(id));
const mineOf=p=>p&&p.by==='me'&&xs.mine.find(x=>x.id===p.id);

const r0=ssReplies;ssReplies=function(p){const m=mineOf(p);if(!m||!m.photo||String(p.id)===String(ST().s.S2_X_POST_ID||''))return r0.apply(this,arguments);
 const own=P[m.photo]?.[0]||[],sy=isSy(m.photo),seed=seedOf(p.id),age=(Date.now()-(Number(String(p.id).replace(/\D/g,''))||Date.now()))/1000;
 const pool=[...pick(own,own.length,seed),...(sy?pick(SY_R,SY_R.length,seed^0x9e37):own.length?[]:pick(DAILY_R,DAILY_R.length,seed^0x9e37))];
 const n=sy?Math.min(36,pool.length,1+Math.floor(age/12)):Math.min(pool.length,own.length?5:2,Math.floor(age/30));
 return pool.slice(0,n).map((t,i)=>({h:floodHandle(i+(seed%97),sy?51:57),text:t,ago:tmAgo(i*2)}));};

const q0=ssScheduleQuotes;ssScheduleQuotes=function(m,kind){if(!m||!m.photo||!isSy(m.photo))return q0.apply(this,arguments);
 const at=floodPostTime(m.id);xs.viral=xs.viral||[];if(!xs.viral.includes(at))xs.viral.push(at);
 const own=P[m.photo]?.[1]||[],seed=seedOf('q'+m.id),list=[...pick(own,own.length,seed),...pick(SY_Q,6,seed^0x51ed)];
 xs.quotes=xs.quotes||[];const t0=Math.floor(now());let gap=1+(seed%3);
 list.forEach((t,i)=>{const id='q'+m.id+'-'+i;if(xs.quotes.some(q=>q.id===id))return;
  xs.quotes.push({id,mine:m.id,by:QBY[(seed+i*5)%QBY.length],text:t,at:t0+gap,stats:[((seed>>i)&31)+2,((seed>>(i+2))&255)+20,((seed>>(i+4))&1023)+60,'0'],views:30000+((seed>>i)&0xffff)});
  gap+=1+((seed>>(i*2))%5);});xSave();};
})();
