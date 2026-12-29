/* Memory guard for every screen (players kept losing the page — Photos, the lawsuit evidence grid, many screenshots — each time one screen
   decoded too many full-size pictures and iPhone Safari reloaded it; it was fixed screen by screen, and the next screen did it again).
   Rules that hold everywhere, for screens that exist now and ones added later:
   1. every picture loads lazily and decodes off the main thread;
   2. a story picture (assets/story/*.webp) shown at 240px or less uses its small copy (assets/story/t/), the full one only when big.
   Screenshots follow the same size rule in story-actions.js (isThumb). verify-memory.mjs checks every app before each deploy. */
(()=>{
const RE=/^(.*assets\/story\/)([\w-]+\.webp)$/;
/* story 2's photos (s2-years-photos.js) keep their small copy next to them as s2ph-NN-t.webp (its pictures folder has no t/) */
const RE2=/^(.*\/s[23]ph-\d\d)\.webp$/;
const fix=img=>{if(img.dataset.mg)return;if(!img.getAttribute('loading'))img.loading='lazy';if(!img.getAttribute('decoding'))img.decoding='async';
 const src=img.getAttribute('src')||'',m=src.match(RE),m2=!m&&src.match(RE2);if(!m&&!m2){img.dataset.mg='1';return;}
 const w=img.getBoundingClientRect().width;if(!w)return;img.dataset.mg='1';
 if(w<=240){img.onerror=()=>{img.onerror=null;img.src=src;};img.src=m?m[1]+'t/'+m[2]:m2[1]+'-t.webp';}};
const scan=root=>{if(root.tagName==='IMG')fix(root);else if(root.querySelectorAll)root.querySelectorAll('img:not([data-mg])').forEach(fix);};
let queued=false;const pending=new Set();
new MutationObserver(list=>{for(const r of list)for(const n of r.addedNodes)if(n.nodeType===1)pending.add(n);
 if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;for(const n of pending)if(n.isConnected)scan(n);pending.clear();});}}).observe(document.documentElement,{childList:true,subtree:true});
scan(document.body);
})();
