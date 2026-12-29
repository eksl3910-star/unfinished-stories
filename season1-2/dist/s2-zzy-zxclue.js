

(()=>{if(window.TUS_STORY!==2||typeof MEDIA==='undefined'||!MEDIA.photos)return;
 const P={'S2-IMG-FULL':'assets/story2/group-selfie.webp?v=2','S2-IMG-HER':'assets/story2/x-clue-cake.webp?v=1','S2-IMG-SIS':'assets/story2/x-clue-kid.webp?v=1'};
 Object.assign(MEDIA.photos,P);
 if(window.S2_IMG)window.S2_IMG.full=P['S2-IMG-FULL'];

 const DEAD={'photo-full':P['S2-IMG-FULL'],'her-cafe':P['S2-IMG-HER'],'sister-baby':P['S2-IMG-SIS']};
 const RE=/(?:^|\/)(photo-full|her-cafe|sister-baby)\.webp(?:\?.*)?$/,alias=s=>{const m=typeof s==='string'&&s.match(RE);return m?DEAD[m[1]]:null;};
 const fixImg=img=>{const a=alias(img.getAttribute('src'));if(a)img.setAttribute('src',a);};
 const fixLogs=()=>{try{const L=typeof ST==='function'&&ST()?.log;if(!L)return;for(const k in L)for(const m of L[k]||[])if(m&&m.text&&typeof m.text==='object'){const a=alias(m.text.img);if(a)m.text.img=a;}}catch(e){}};
 fixLogs();setTimeout(fixLogs,0);addEventListener('load',fixLogs);
 const scan=root=>{if(root.tagName==='IMG')fixImg(root);root.querySelectorAll?.('img').forEach(fixImg);};
 new MutationObserver(list=>{for(const r of list){if(r.type==='attributes')fixImg(r.target);else r.addedNodes.forEach(n=>n.nodeType===1&&scan(n));}})
  .observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
 scan(document.documentElement);})();
