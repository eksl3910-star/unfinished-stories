// 이야기 엔진 점검: dev.html 이 부르는 스크립트를 모두 가짜 화면에 올리고, 가짜 시계로 장면 하나를 진행해 본다.
const fs=require('fs'),vm=require('vm'),D=__dirname+'/dist';
let T=Date.UTC(2026,10,3,10,0,0);
class FD extends Date{constructor(...a){a.length?super(...a):super(T);}static now(){return T;}}
/* seeded Math.random so timing-dependent checks give the same result every run */
const SEEDED_MATH=Object.create(Math);{let seed=12345;SEEDED_MATH.random=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};}
/* the dev page runs with 테스터 모드 (dist/lab.js) on, as it does in a browser; --bundle checks what players get, with it off */
const store=new Map([...(process.env.STORY_TEST_LOCALE?[['unfinished-language-v1',process.env.STORY_TEST_LOCALE]]:[]),...(process.argv.includes('--bundle')?[]:[['tus-lab-v1','1']])]),ready=[];
const mk=()=>new Proxy(function(){},{get(t,k){if(k===Symbol.toPrimitive)return()=>'';if(k===Symbol.iterator)return function*(){};if(k==='then')return undefined;if(k in t)return t[k];return t[k]=mk();},set(t,k,v){t[k]=v;return true;},apply:()=>mk(),construct:()=>mk()});
const document=mk();document.addEventListener=(ev,fn)=>{if(ev==='DOMContentLoaded')ready.push(fn);};document.querySelector=()=>mk();document.querySelectorAll=()=>[];document.getElementById=()=>mk();
const ctx=vm.createContext({document,window:mk(),navigator:mk(),location:mk(),performance:{now:()=>T},Date:FD,Math:SEEDED_MATH,JSON,Object,Array,String,Number,Boolean,Set,Map,WeakMap,Promise,RegExp,Error,TypeError,Symbol,Proxy,Reflect,Intl,parseInt,parseFloat,isNaN,encodeURIComponent,decodeURIComponent,structuredClone,URL,Blob,AbortController,console,
 localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k),key:()=>null,length:0},sessionStorage:{getItem:()=>null,setItem(){}},
 setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){},requestAnimationFrame:()=>1,cancelAnimationFrame(){},fetch:()=>new Promise(()=>{}),Audio:mk(),Image:mk(),IntersectionObserver:mk(),ResizeObserver:mk(),MutationObserver:mk(),CSS:{escape:s=>s},getComputedStyle:()=>mk(),matchMedia:()=>mk(),addEventListener(){},alert(){},visualViewport:mk()});
ctx.globalThis=ctx;
const html=fs.readFileSync(D+'/dev.html','utf8');let srcs=[...html.matchAll(/<script[^>]*src="([^"?]+)(?:\?[^"]*)?"/g)].map(m=>[m[1],fs.readFileSync(D+'/'+m[1],'utf8')]);
/* --bundle: run what deploy ships (index.html's bundle, split back into files the way the boot loader does) */
/* --bundle2 : the same for story 2's bundle (index.html's JS2, app2.*.js), which no check ran before: every file must
   load, and its endings must be the ten the stats page counts (worker/stats.js ENDINGS2) */
const B2=process.argv.includes('--bundle2');
/* story 2's files make globals with window.X = … and read them as plain X, so here window passes those on to the page's globals */
if(B2){const w=ctx.window;ctx.window=new Proxy(w,{get:(t,k)=>k in ctx?ctx[k]:t[k],set:(t,k,v)=>{ctx[k]=v;t[k]=v;return true;}});ctx.window.TUS_STORY=2;}
if(process.argv.includes('--bundle')||B2){const boot=fs.readFileSync(D+'/index.html','utf8'),name=boot.match(B2?/JS2="([^"]+)"/:/const JS="([^"]+)"/)[1];
 srcs=[srcs[0],...fs.readFileSync(D+'/'+name,'utf8').split('\n//@@file ').slice(1).map(p=>[p.slice(0,p.indexOf('\n')),p.slice(p.indexOf('\n')+1)])];console.log('bundle',name);}
const fails=[];for(const [f,src] of srcs){try{vm.runInContext(src,ctx,{filename:f});}catch(e){fails.push(f+': '+e.message.split('\n')[0]);}}
for(const fn of ready){try{fn();}catch(e){fails.push('DOMContentLoaded: '+e.message);}}
console.log('scripts',srcs.length,'load failures',fails.length);fails.forEach(f=>console.log('  FAIL',f));if(fails.length)process.exitCode=1;
const run=s=>vm.runInContext(s,ctx);module.exports={run,ctx,adv:ms=>{T+=ms;},now:()=>T};
if(require.main===module&&B2){
 const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)process.exitCode=1;};
 const want=[...fs.readFileSync(__dirname+'/worker/stats.js','utf8').matchAll(/\['(S2-END-\d+)'/g)].map(m=>m[1]).sort();
 const got=run(`Object.keys(END_META).sort()`);
 ok(srcs.some(s=>/^s2-story\.js$/.test(s[0])),'story 2 bundle holds s2-story.js');
 ok(want.length===10&&JSON.stringify(got)===JSON.stringify(want),'story 2 endings are the ten the stats page counts: '+got.join(' '));
 ok(run(`Object.values(END_META).every(m=>Array.isArray(m)&&typeof m[1]==='string'&&m[1].length>0)`),'every story 2 ending has a title');
 ok(run(`typeof STORY_NODES==='object'&&Object.keys(STORY_NODES).length>0`),'story 2 scenes are loaded: '+run(`Object.keys(STORY_NODES).length`));
}
if(require.main===module&&!B2){
 const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)process.exitCode=1;};
 run(`state.birthday='03-07';state.name='테스트';state.noticeAck=true;deviceUnlocked=true;`);
 run(`ST().startedAt=Date.now();ST().clock={base:23*60+50,at:Date.now(),rate:1/20000};`);
 run(`stDeliver('SY-101')`);T+=20000;
 ok(run(`stPendingNode('sy')`)==='SY-101','a delivered scene waits for an answer');
 run(`stChoose('SY-101',0)`);T+=2000;run(`stEvents()`);T+=15000;run(`stEvents()`);
 ok(run(`ST().log.sy.some(l=>l.who==='me')`),'the chosen answer is sent');
 const bad=run(`(()=>{const bad=[];for(const [k,n] of Object.entries(STORY_NODES))for(const c of (Array.isArray(n.choices)?n.choices:[]))if(!c.hide&&!c.t||typeof c.next==='string'&&!STORY_NODES[c.next])bad.push(k);return bad;})()`);
 ok(!bad.length,'all choices have text and a valid next ('+bad.join(' ')+')');
}
