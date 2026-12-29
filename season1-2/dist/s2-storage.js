

(()=>{if(window.__S2_STORAGE)return;window.__S2_STORAGE=true;window.TUS_STORY=2;

window.TUS_PAST_SHIFT=-733;
const SHARED=new Set(['unfinished-language-v1','ja-picked','lang-switch','tus-pid','tus-psig','nv-real','tus-story','tus-story-picked']);
const P='s2:',key=k=>{k=String(k);return SHARED.has(k)||k.startsWith(P)?k:P+k;};
const proto=Storage.prototype,get=proto.getItem,set=proto.setItem,del=proto.removeItem,k0=proto.key,len=Object.getOwnPropertyDescriptor(proto,'length');

try{const R='s2:tus-endings-reset-20261112';if(!get.call(localStorage,R)){del.call(localStorage,'s2:tus-endings');
 const s1=JSON.parse(get.call(localStorage,'tus-endings')||'[]');if(Array.isArray(s1)&&s1.some(e=>/^S2-/.test(e)))set.call(localStorage,'tus-endings',JSON.stringify(s1.filter(e=>!/^S2-/.test(e))));
 set.call(localStorage,R,'1');}}catch(e){}
proto.getItem=function(k){return get.call(this,key(k));};
proto.setItem=function(k,v){return set.call(this,key(k),v);};
proto.removeItem=function(k){return del.call(this,key(k));};

proto.clear=function(){const all=[];for(let i=0;i<len.get.call(this);i++)all.push(k0.call(this,i));for(const k of all)if(k&&k.startsWith(P))del.call(this,k);};

const mine=s=>{const out=[];for(let i=0;i<len.get.call(s);i++){const k=k0.call(s,i);if(k&&k.startsWith(P))out.push(k.slice(P.length));}return out;};
proto.key=function(i){return mine(this)[i]??null;};
try{Object.defineProperty(proto,'length',{configurable:true,get(){return mine(this).length;}});}catch(e){}

const keys0=Object.keys;Object.keys=function(o){return (typeof Storage!=='undefined'&&o instanceof Storage)?mine(o):keys0.apply(this,arguments);};
if(typeof indexedDB!=='undefined'){const open=indexedDB.open.bind(indexedDB),drop=indexedDB.deleteDatabase.bind(indexedDB);
 indexedDB.open=(name,...a)=>open(P+name,...a);indexedDB.deleteDatabase=(name,...a)=>drop(P+name,...a);}
})();
