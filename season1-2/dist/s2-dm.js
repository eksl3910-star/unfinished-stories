

(()=>{if(window.TUS_STORY!==2||!window.IG_DM)return;
const T=()=>ST().s.S2_TRUTH||'family',by=o=>o[T()]??o.def,D=window.IG_DM,ID='s2-her',S=D.sug;

delete D.threads.yunnie;delete D.threads.anon;
const WHO={cheat:{name:'대사 682',handle:'hajung.kim_'},family:{name:'대사 683',handle:'hayoon.shin'},crop:{name:'대사 684',handle:'minji.on.set'}};
const OPEN={
 cheat:['대사 685','대사 686','대사 687','대사 688'],
 family:['대사 689','대사 690','대사 691','대사 692'],
 crop:['대사 685','대사 693','대사 694','대사 695']};
const R={
 cheat:[['대사 696',['대사 697','대사 698','대사 699','대사 700']],
  ['대사 701',['대사 702','대사 703','대사 704']],
  ['대사 705',['대사 706','대사 707','대사 708']],
  ['대사 709',['네','대사 710','대사 711']]],
 family:[['대사 712',['대사 713','대사 714','대사 715','대사 716']],
  ['대사 717',['대사 718','대사 719','대사 720']],
  ['대사 721',['대사 722','대사 723','대사 724']],
  ['대사 725',['대사 726','대사 727','대사 728']]],
 crop:[['대사 729',['대사 730',{img:'S2-IMG-FULL'},'대사 731','대사 732']],
  ['대사 733',['대사 734','대사 735','대사 736']],
  ['대사 737',['대사 738','대사 739','대사 740']],
  ['대사 741',['대사 742','대사 743','대사 744']]]};
const MEDIA_IMG=x=>typeof x==='object'&&x.img?`[사진]`:x;
D.threads[ID]={acct:'A',stranger:true,lines:[],
 get name(){return (WHO[T()]||WHO.family).name;},get handle(){return (WHO[T()]||WHO.family).handle;},
 after:{when:()=>!!ST().s.S2_DM_HER,lag:2,get lines(){return OPEN[T()]||OPEN.family;},
  get choices(){return (R[T()]||R.family).map(([t,r])=>S(t,r.map(MEDIA_IMG),{S2_HER_ANSWERED:true}));}}};

setInterval(()=>{try{const s=ST(),sv=s.s;if(!sv.S2_DM_HER||s.ending)return;const st=D.store(),abs=D.nowAbs();if(abs==null)return;
 if(st.igDm2.at[ID]==null){st.igDm2.at[ID]=abs+2;save();return;}
 if(!sv.S2_HER_BANNER&&abs>=st.igDm2.at[ID]){sv.S2_HER_BANNER=Date.now();save();try{floodBanner('instagram',(WHO[T()]||WHO.family).handle,(OPEN[T()]||OPEN.family)[0]);}catch(e){}}}catch(e){}},1500);

window.S2_HER_DONE=()=>{try{const r=D.store().igDm2.reply[ID],abs=D.nowAbs();if(!r||abs==null)return false;const n=(R[T()]||R.family)[r.i]?.[1].length||1;return abs>=r.at+2+n;}catch(e){return false;}};
window.S2_HER_REPLIED=()=>!!D.store().igDm2.reply?.[ID];
})();
