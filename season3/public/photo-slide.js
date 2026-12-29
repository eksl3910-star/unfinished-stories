/* Photos: moving between pictures slides like the iPhone app. The picture follows the finger while it is dragged sideways;
   when the swipe turns the page, the old picture slides out and the new one slides in from the other side (it used to be swapped
   in one frame with the page's open animation, so every swipe blinked). A short drag springs back. The pictures next to the open
   one are loaded ahead so the new one is there when it slides in. Zoomed pictures (privacy.js) are left alone. */
(()=>{
let drag=null,last={dx:0,at:0};
const stage=()=>S.querySelector('.photo-view .photo-stage');
const item=()=>stage()?.firstElementChild||null;
const zoomed=()=>typeof imageZoom!=='undefined'&&(imageZoom.scale>1||(typeof imagePointers!=='undefined'&&imagePointers.size>1));
const EASE='transform .3s cubic-bezier(.2,.8,.2,1)';
document.addEventListener('pointerdown',e=>{if(current!=='photo'||zoomed())return;if(!e.target.closest?.('.photo-view .photo-stage'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,h:null,el:item()};},true);
document.addEventListener('pointermove',e=>{const d=drag;if(!d||e.pointerId!==d.id)return;if(zoomed()){if(d.el)d.el.style.transform='';drag=null;return;}
 const dx=e.clientX-d.x,dy=e.clientY-d.y;if(d.h===null&&Math.hypot(dx,dy)>8)d.h=Math.abs(dx)>Math.abs(dy);
 if(d.h&&d.el){d.dx=dx;d.el.style.transition='none';d.el.style.transform=`translate3d(${dx}px,0,0)`;}},true);
const up=e=>{const d=drag;if(!d||e.pointerId!==d.id)return;drag=null;if(!d.h)return;last={dx:d.dx,at:Date.now(),el:d.el};
 /* the swipe itself is decided on pointer-up by gestures.js; if it did not turn the page, the picture springs back */
 setTimeout(()=>{if(d.el&&d.el.isConnected&&d.el===item()){d.el.style.transition=EASE;d.el.style.transform='';}},0);};
document.addEventListener('pointerup',up,true);document.addEventListener('pointercancel',up,true);
function preload(){try{const i=photoIndex;for(const k of [i-2,i-1,i+1,i+2]){const p=photoData[k];const src=p&&MEDIA.photos?.[p.id];if(src){const im=new Image();im.decoding='async';im.src=src;}}}catch(e){}}
const p0=photo;photo=function(id){
 const swiped=current==='photo'&&Date.now()-last.at<500&&Math.abs(last.dx)>40,dx=last.dx;last={dx:0,at:0};
 const old=swiped?item():null,oldBox=old?.getBoundingClientRect(),stBox=stage()?.getBoundingClientRect();
 /* 시즌3: 넘길 때는 사진만 움직인다. 앱 화면 넘김(launcher.js)까지 같이 돌면 위아래 막대가 통째로 밀리고,
    처음 보는 이전 사진은 반대쪽에서 들어왔다 */
 const act=spatialAction;if(swiped)spatialAction='ig-tab';let r;try{r=p0.apply(this,arguments);}finally{spatialAction=act;}
 preload();if(!swiped)return r;
 const st=stage(),el=item();if(!st||!el)return r;const w=st.clientWidth||390,dir=dx<0?1:-1;
 st.closest('.app-page')?.style.setProperty('animation','none');st.style.position='relative';
 /* the old picture, carried over from where the finger left it, slides out */
 if(old&&oldBox&&stBox){const wrap=document.createElement('div');wrap.className='ps-out';wrap.style.cssText=`position:absolute;left:0;top:${oldBox.top-stBox.top}px;width:${oldBox.width}px;height:${oldBox.height}px;pointer-events:none;transform:translate3d(${dx}px,0,0)`;
  old.style.transform='';old.style.transition='none';old.style.width='100%';old.style.height='100%';wrap.append(old);st.append(wrap);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{wrap.style.transition=EASE;wrap.style.transform=`translate3d(${-dir*w}px,0,0)`;}));setTimeout(()=>wrap.remove(),340);}
 /* the new one comes in from the other side */
 el.style.transition='none';el.style.transform=`translate3d(${dir*w+dx}px,0,0)`;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.transition=EASE;el.style.transform='';}));
 return r;};
})();
