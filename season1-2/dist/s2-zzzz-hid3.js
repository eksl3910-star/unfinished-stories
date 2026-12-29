

(()=>{if(window.TUS_STORY!==2||typeof END_META==='undefined'||typeof seCard!=='function')return;
const ID='S2-END-08',VK='tus-end08-truths',ALL=['cheat','family','crop'];
const read=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v;}catch(e){return d;}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const got=()=>{const v=read(VK,[]);return Array.isArray(v)?ALL.filter(t=>v.includes(t)):[];};
const done=()=>got().length===ALL.length;
const truth=()=>{try{return ST().s.S2_TRUTH||'';}catch(e){return '';}};
const credit=()=>{const t=truth(),g=got();if(ALL.includes(t)&&!g.includes(t))write(VK,[...g,t]);};

const sync=()=>{const L=read('tus-endings',[]);if(!Array.isArray(L))return;const has=L.includes(ID);
 if(done()&&!has)write('tus-endings',[...L,ID]);else if(!done()&&has)write('tus-endings',L.filter(e=>e!==ID));};

try{const M='tus-end08-migrated-20261115';if(!localStorage.getItem(M)){try{if(ST()?.ending===ID)credit();}catch(e){}localStorage.setItem(M,'1');}}catch(e){}
sync();

window.S2_HID08=got;
const label=()=>`${got().length} / ${ALL.length}`;
{const sc=seCard;seCard=function(id){if(id===ID)credit();const r=sc.apply(this,arguments);
 if(id===ID){sync();try{const card=document.querySelector('.st-end-card'),c=card?.querySelector('.st-end-count');
  if(c)c.textContent=`엔딩 ${read('tus-endings',[]).length} / ${Object.keys(END_META).length}`;
  if(c&&!done()&&!card.querySelector('.s2-h3'))c.insertAdjacentHTML('beforebegin',`<p class="st-end-count s2-h3">히든 엔딩 ${label()}</p>`);}catch(e){}}
 return r;};}

{const eo=extraActions['endings-open'];if(eo)extraActions['endings-open']=function(){const r=eo.apply(this,arguments);try{
 if(!done()&&got().length){const ids=Object.keys(END_META),row=[...document.querySelectorAll('.ec-page .ec-row')][ids.indexOf(ID)];
  if(row&&!row.querySelector('.s2-h3'))row.insertAdjacentHTML('beforeend',`<p class="s2-h3">${label()}</p>`);}}catch(e){}return r;};}
})();
