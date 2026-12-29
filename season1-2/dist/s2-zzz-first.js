

(()=>{if(window.TUS_STORY!==2||typeof STORY_NODES==='undefined'||typeof END_META==='undefined')return;
const SV=()=>ST().s;
END_META['S2-END-10']=['히든','대사 3563','대사 3564','#9aa3ad'];
if(typeof END_TITLES!=='undefined')END_TITLES['S2-END-10']=END_META['S2-END-10'][1];

const firstShown=n=>{const cs=n?.choices||[];for(let i=0;i<cs.length;i++){let h=false;try{h=!!cs[i].hide;}catch(e){}if(!h)return i;}return -1;};
{const c0=stChoose;stChoose=function(id,idx){try{const s=ST();if(s.startedAt&&!s.ending&&/^S2-/.test(String(id))&&!s.nodes?.[id]?.answeredAt){const f=firstShown(STORY_NODES[id]);
  if(f>=0){if(Number(idx)===f)SV().S2_FIRST_N=(SV().S2_FIRST_N||0)+1;else SV().S2_NOT_FIRST=true;}}}catch(e){}return c0.apply(this,arguments);};}

if(typeof extraActions!=='undefined'){const say=extraActions['st-call-say'];if(say)extraActions['st-call-say']=function(id,el){try{const r=ST().ringing;if(r?.id==='S2-CALL-SY02'&&r.answered&&Number(el?.dataset?.i)!==0)SV().S2_NOT_FIRST=true;}catch(e){}return say.apply(this,arguments);};}

{const ch=seChooseEnding;seChooseEnding=function(){const e=ch.apply(this,arguments);try{const sv=SV();
  if(['S2-END-09','S2-END-08','S2-END-04'].includes(e))return e;
  if(!sv.S2_NOT_FIRST&&(sv.S2_FIRST_N||0)>=15)return 'S2-END-10';}catch(x){}return e;};}

for(const id of Object.keys(END_SCENES))if(/^S2-END-/.test(id))delete END_SCENES[id];
})();
