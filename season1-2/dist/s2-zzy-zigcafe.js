

(()=>{if(window.TUS_STORY!==2||typeof IG_MEMBERS==='undefined'||typeof igAllPosts!=='function')return;
const T=()=>{try{return ST().s.S2_TRUTH||'';}catch(e){return '';}};
const DAY=-9,REL='../../story2/';
const HER={cheat:{handle:'hajung.kim_',name:'대사 682'},family:{handle:'hayoon.shin',name:'대사 683'},crop:{handle:'minji.on.set',name:'대사 684'}};
Object.defineProperty(IG_MEMBERS,'s2her',{configurable:true,enumerable:true,get(){return {...(HER[T()]||HER.family),photo:''};}});
const date=()=>typeof igStoryDate==='function'?igStoryDate(DAY):'';
const SY_POST={id:'S2-SY-IGCAFE',author:'sy',day:DAY,caption:'🍰',likes:213480,comments:2964,photo:REL+'sy-ig-cafe.webp?v=1'};
const HER_POST={id:'S2-HER-IGCAKE',author:'s2her',day:DAY,caption:'🍓',likes:38,comments:0,photo:REL+'x-clue-cake.webp?v=1'};

const all=igAllPosts;igAllPosts=function(){const list=all.apply(this,arguments).filter(p=>p.id!==SY_POST.id&&p.id!==HER_POST.id);
 const i=list.findIndex(p=>p&&p.author==='sy'),at=i<0?list.length:i;list.splice(at,0,{...SY_POST,date:date()});
 if(T()==='cheat'&&!homeFeed)list.push({...HER_POST,date:date()});return list;};

let homeFeed=false;
if(typeof instagram==='function'){const home=instagram;instagram=function(){homeFeed=true;try{return home.apply(this,arguments);}finally{homeFeed=false;}};}

if(typeof igSearchResults==='function'){const sr=igSearchResults;igSearchResults=function(q){const h=sr.apply(this,arguments);const query=String(q||'').trim().toLowerCase().replace(/^@+/,'').trim();

 let hit=false;try{hit=!!ST().s.S2_HER_FOUND;}catch(e){}
 if(!hit||!query)return h;const a=igAccount('s2her');if(!(a.handle.toLowerCase().includes(query)||a.name.includes(query)))return h;
 return igAccountRow('s2her','ig-search-account')+String(h).replace(/<p class="ig-empty">[^<]*<\/p>/,'');};}
})();
