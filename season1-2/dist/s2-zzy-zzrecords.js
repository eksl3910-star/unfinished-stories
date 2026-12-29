

(()=>{if(window.TUS_STORY!==2)return;
const DAY0=()=>Date.UTC(window.S2_YEAR||2028,10,3);
const off=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)-DAY0())/864e5);

const S1DAY0=Date.UTC(2026,10,1);

const SYDATE=p=>{if(String(p.id)==='SY-IG5')return [2026,11,7];if(!/^SY-IG[1-5]$/.test(String(p.id))||!Number.isFinite(+p.day))return null;let n=+p.day;if(n<-400)n-=(window.TUS_PAST_SHIFT||-733);
 const t=new Date(S1DAY0+n*864e5);return [t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()];};
const label=([y,m,d])=>`${y}년 ${m}월 ${d}일`;
const nowMin=()=>typeof stAbs==='function'?stAbs():0;
const scandal=new Set(typeof SS_IG_SCANDAL!=='undefined'?SS_IG_SCANDAL:[]);
if(typeof igAllPosts==='function'){const all=igAllPosts;igAllPosts=function(){return all.apply(this,arguments).map(p=>{const d=p&&p.author==='sy'&&SYDATE(p);if(!d)return p;
  const weeks=Math.max(1,Math.floor(-off(...d)/7));const photo=21*60+40; let k=0,j=0;
  const rows=Array.isArray(p.commentRows)?p.commentRows.map(r=>{if(scandal.has(r.text))return {...r,age:typeof tmAgo==='function'?tmAgo(Math.max(0,nowMin()-photo-(k++)*9)):'방금'};
   return {...r,age:Math.max(1,weeks-(j++))+'주'};}):p.commentRows;
  return {...p,date:label(d),commentRows:rows};});};}

if(typeof IG_POSTS!=='undefined'){const PS=-(window.TUS_PAST_SHIFT||-733),s1=new Date(DAY0()-PS*864e5),Y=s1.getUTCFullYear();
 const back=t=>{const m=String(t||'').match(/^(\d+)(일|주)/);return m?(+m[1])*(m[2]==='주'?7:1):null;};
 const dateOf=t=>{const n=back(String(t).replace(/\s*전$/,''));if(n!=null){const d=new Date(s1.getTime()-n*864e5);return `${d.getUTCFullYear()}년 ${d.getUTCMonth()+1}월 ${d.getUTCDate()}일`;}
  const m=String(t||'').match(/^(\d{1,2})월 (\d{1,2})일$/);return m?`${Y}년 ${+m[1]}월 ${+m[2]}일`:t;};
 for(const p of IG_POSTS){if(!p||p.s2aged)continue;p.s2aged=1;if(p.date)p.date=dateOf(p.date);
  for(const c of p.commentRows||[]){const n=back(c.age);if(n!=null)c.age=Math.floor((n+PS)/7)+'주';}}}

const TRASH=[['seed-del-1','대사 3557',3],
 ['seed-del-2','대사 3558',9],
 ['seed-del-3','대사 3559',17]];
const OLD={'seed-del-1':'대사 3560','seed-del-2':'대사 3561','seed-del-3':'대사 3562'};
const fix=()=>{try{state.notes=state.notes||{};state.notesMeta??={};const m=state.notesMeta;m.trash??=[];let ch=false;
  if(!m.seeded){m.seeded=true;m.html??={};m.pinned??=[];m.edited??={};const now=Date.now();
   for(const [id,text,d] of TRASH){state.notes[id]=text;m.trash.push({id,at:now-d*864e5});}ch=true;}
  else for(const [id,text] of TRASH){const cur=String(state.notes[id]??'');if(cur.split('\n')[0]===OLD[id]&&!(m.edited||{})[id]&&(m.html||{})[id]===undefined){state.notes[id]=text;ch=true;}}
  if(ch)save();}catch(e){}};
fix();
})();
