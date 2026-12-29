

(()=>{if(window.TUS_STORY!==2)return;
const A='assets/story2/';
const DAY0=()=>Date.UTC(window.S2_YEAR||2028,10,3);
const off=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)-DAY0())/864e5);

const cakeDay=()=>{let bd='';try{bd=String(state.birthday||'');}catch(e){}const m=bd.match(/^(\d{1,2})-(\d{1,2})$/);if(!m)return [2027,11,6];
 const mo=+m[1],da=+m[2],Y=window.S2_YEAR||2028;return [(mo<11||(mo===11&&da<3))?Y:Y-1,mo,da];};

const LIST=[
 [1,[2027,3,21],'오후 2:14',0],
 [2,[2027,7,3],'오후 11:26',0],
 [3,[2027,7,3],'오후 11:27',0],
 [4,[2027,10,9],'오후 10:12',0],
 [5,[2027,7,17],'오후 8:05',0],
 [6,[2028,4,13],'오후 5:36',0],
 [7,[2028,4,15],'오후 10:41',1],
 [8,[2026,12,24],'오전 12:58',1],
 [9,[2027,6,14],'오후 11:20',1],
 [10,[2027,8,23],'오후 7:04',1],
 [11,[2027,2,9],'오후 2:51',1],
 [12,[2028,3,18],'오후 3:38',1],
 [13,'cake','오후 6:47',1],
 [14,[2028,5,2],'오후 1:52',1],
 [15,[2027,12,26],'오후 9:47',1],
 [16,[2028,5,1],'오후 10:20',1],
 [17,[2028,5,3],'오후 7:35',1],
 [18,[2027,11,11],'오후 8:24',1],
 [19,[2028,9,8],'오후 8:17',1],
 [20,[2028,6,17],'오후 4:32',0]
];
const id=n=>'S2PH-'+String(n).padStart(2,'0');
for(const [n] of LIST)MEDIA.photos[id(n)]=A+'s2ph-'+String(n).padStart(2,'0')+'.webp';
const b=stBuildPhotos;stBuildPhotos=function(){const r=b.apply(this,arguments);
 for(const [n,d,time,hid] of LIST){const k=id(n);const [y,m,dd]=d==='cake'?cakeDay():d;const o=off(y,m,dd);
  const p=photoData.find(x=>x.id===k);if(p){p.offset=o;p.date=stShort(o);p.time=time;}else photoData.push({id:k,offset:o,date:stShort(o),time,caption:''});
  if(hid&&!(prefs.photoHidden||[]).includes(k))(prefs.photoHidden=prefs.photoHidden||[]).push(k);}

 const mins=t=>{const m=String(t||'').match(/(오전|오후)\s*(\d+):(\d+)/);return m?((+m[2]%12)+(m[1]==='오후'?12:0))*60+ +m[3]:0;};
 photoData.sort((a,c)=>((c.offset??-9999)-(a.offset??-9999))||(String(a.id).startsWith('S2PH')&&String(c.id).startsWith('S2PH')?mins(c.time)-mins(a.time):0));
 try{savePrefs();}catch(e){}return r;};
try{rebuildRecords();}catch(e){}
})();
