

(()=>{
if(typeof chat!=='function')return;
const SIG='__chatSig';
const sigOf=el=>el.outerHTML;
const base=chat;
chat=function(id){
 const same=current==='chat'&&typeof person!=='undefined'&&(id===undefined||id===person);
 const oldSc=same?document.getElementById('chat-scroll'):null;
 const old=oldSc?[...oldSc.children].filter(c=>c[SIG]!==undefined):[];
 const atBottom=!oldSc||oldSc.scrollHeight-oldSc.scrollTop-oldSc.clientHeight<80;
 const out=base.apply(this,arguments);
 const sc=document.getElementById('chat-scroll');
 if(!sc||sc===oldSc)return out;
 const fresh=[...sc.children];
 for(const el of fresh)el[SIG]=sigOf(el);
 /* rows are matched in order from the top: the room only grows or changes near the end */
 const n=Math.min(old.length,fresh.length);
 for(let i=0;i<n;i++){if(old[i][SIG]!==fresh[i][SIG])break;sc.replaceChild(old[i],fresh[i]);}
 /* the kept rows have their real height (a new picture may not have yet), so the bottom is set again after the swap, in the
    same moment, before anything is painted (stRefresh keeps the place of a player who had scrolled up) */
 if(atBottom)sc.scrollTop=sc.scrollHeight;
 return out;};
})();
