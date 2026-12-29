/* Find My: the map behind the panel is drawn around where this phone really is (browser location, asked once).
   Tiles are stitched into one image so the existing pan and zoom keep working; the location never leaves the page
   except as the map tiles requested for that area. Without permission the bundled map stays. */
(()=>{
let live='',asked=false,coords=null;
const TILE=256,Z=16;
const lon2x=(lon,z)=>(lon+180)/360*2**z;
const lat2y=(lat,z)=>{const r=lat*Math.PI/180;return (1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*2**z;};
function build(lat,lon){const fx=lon2x(lon,Z),fy=lat2y(lat,Z),tx=Math.floor(fx),ty=Math.floor(fy),N=3,size=TILE*N;
 const cv=document.createElement('canvas');cv.width=cv.height=size;const g=cv.getContext('2d');g.fillStyle='#1d2329';g.fillRect(0,0,size,size);
 /* put the exact point at the canvas centre */const ox=size/2-(fx-tx+1)*TILE,oy=size/2-(fy-ty+1)*TILE;const jobs=[];
 for(let dx=-1;dx<=2;dx++)for(let dy=-1;dy<=2;dy++)jobs.push(new Promise(res=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{g.drawImage(im,ox+(dx+1)*TILE,oy+(dy+1)*TILE,TILE,TILE);res();};im.onerror=res;im.src=`https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/${Z}/${ty+dy}/${tx+dx}`;}));
 return Promise.all(jobs).then(()=>{const c=size/2;g.fillStyle='#0a84ff33';g.beginPath();g.arc(c,c,30,0,7);g.fill();g.fillStyle='#fff';g.shadowColor='#0007';g.shadowBlur=6;g.beginPath();g.arc(c,c,11,0,7);g.fill();g.shadowBlur=0;g.fillStyle='#0a84ff';g.beginPath();g.arc(c,c,8,0,7);g.fill();
  try{return cv.toDataURL('image/jpeg',.86);}catch{return '';}});}
function apply(){const img=S.querySelector('.findmy-map>img');if(!img||!live)return;img.src=live;img.alt='현재 위치 지도';img.closest('.findmy-map').classList.add('findmy-live');
 const cr=S.querySelector('.findmy-credit');if(cr){cr.textContent='Esri, HERE, Garmin, © OpenStreetMap';cr.href='https://www.esri.com/en-us/legal/terms/full-master-agreement';}}
/* only uses the location the player allowed on the start screen; never opens a browser prompt of its own */
async function ask(){if(asked||!navigator.geolocation)return;
 if(typeof experienceConsent!=='undefined'&&!experienceConsent.location)return;
 try{const st=await navigator.permissions?.query({name:'geolocation'});if(st&&st.state!=='granted')return;}catch{}
 asked=true;
 navigator.geolocation.getCurrentPosition(p=>{coords=[p.coords.latitude,p.coords.longitude];build(...coords).then(u=>{live=u;if(current==='findmy')apply();});},()=>{},{enableHighAccuracy:false,timeout:12000,maximumAge:600000});}
const base=findmy;findmy=function(...a){const r=base.apply(this,a);if(live)apply();else ask();return r;};
extraRoutes.findmy=()=>findmy();extraActions.findmy=()=>findmy();
})();
/* App Library: a category with four apps or fewer shows them all as full-size icons (no small-icon square);
   제안 never holds more than four */
(()=>{const base=libraryCategory;libraryCategory=function(title,ids){let available=ids.filter(id=>visibleApps().includes(id));if(title==='제안')available=available.slice(0,4);
 if(available.length>4)return base(title,available);
 return `<section class="library-category"><div class="library-tile library-four">${available.map(id=>B('app',appIcon(id),`data-id="${id}" aria-label="${appNames[id]}"`)).join('')}</div><p>${title}</p></section>`;};})();
