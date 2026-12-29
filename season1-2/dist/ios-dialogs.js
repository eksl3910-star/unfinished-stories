/* iOS dialogs: every sheet() call is re-laid out as a real iOS 26 surface.
   Short notices (title + message + buttons) become a centered alert; anything with
   lists, inputs or media stays a floating glass sheet with a centered title. */
(()=>{
const baseSheet=sheet;
sheet=function(html){baseSheet(html);const s=O.querySelector('.sheet');if(!s)return;const bg=getComputedStyle(s).backgroundColor.match(/\d+/g)||[255,255,255];const dark=(+bg[0]+ +bg[1]+ +bg[2])<300;
 const fields=s.querySelectorAll('input,textarea,select,form,img,.avatar,.app-icon,svg:not(button svg)').length;
 const buttons=[...s.querySelectorAll('button')],acts=buttons.filter(b=>!b.classList.contains('cancel'));
 const isAlert=!fields&&acts.length<=2&&s.querySelectorAll('h2').length<=1&&!s.querySelector('.row,.setting,ul,ol,.settings-group');
 O.classList.toggle('ios-alert-host',isAlert);O.classList.toggle('ios-sheet-host',!isAlert);
 if(isAlert){s.className='ios-alert'+(dark?' dark':'');const bar=document.createElement('div');bar.className='ios-alert-buttons';
  buttons.forEach(b=>{if(b.classList.contains('cancel')&&/^(닫기|완료)$/.test(b.textContent.trim()))b.textContent='확인';bar.append(b);});
  if(bar.children.length>2)bar.classList.add('stack');s.append(bar);}
 else{s.classList.add('ios-sheet');s.classList.toggle('dark',dark);const h=s.querySelector(':scope>h2');const close=buttons.find(b=>b.classList.contains('cancel')&&/^(닫기|완료|취소)$/.test(b.textContent.trim()));
  if(h&&!s.querySelector('.ios-sheet-head')){const head=document.createElement('div');head.className='ios-sheet-head';h.replaceWith(head);head.append(h);
   if(close){const label=close.textContent.trim();close.classList.add('ios-sheet-x');close.setAttribute('aria-label',label);close.innerHTML=label==='완료'?'<svg viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5 5 15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';if(label==='완료')close.classList.add('done');head.append(close);}}}
};
})();
