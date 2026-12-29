// The home indicator has no tap action. A gesture is resolved only on pointer-up.
function resolvePhoneGesture({dx,dy,startY,height,width,startX,duration,view,card}){
 if(card&&dy < -65&&Math.abs(dy)>Math.abs(dx)*1.1)return 'dismiss-card';
 if(startY>=height-44&&dy < -45){
  if(view==='switcher')return 'home';
  if(view==='home'||duration>=420)return 'switcher';
  return 'home';
 }
 if(startY<65&&dy>65)return startX>width*.6?'controls':'notifications';
 if(view==='home'&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.2)return dx<0?'next-page':'prev-page';
 if(view==='photo'&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.2)return dx<0?'next-photo':'prev-photo';
 return null;
}
