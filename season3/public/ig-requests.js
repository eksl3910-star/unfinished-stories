

(()=>{
const NAMES=['하린','민서','서연','jiwoo','유나','수아','채원','지안','예린','다인','소율','윤아','혜원','나연','가은','시은','주아','온유','은채','보민','세아','연우','하은','라온','다솜'];
const SUR='대사 358';
function igReqName(i){const h=privHandle('ig',i),r=(i*2654435761>>>0)%100;if(r<30)return h;const n=NAMES[(i*7+3)%NAMES.length];return /^[a-z]/.test(n)?n:(r<70?SUR[(i*5)%SUR.length]+n:n);}
let q='',followed=new Set();
function rows(){const list=privPending('ig').filter(i=>!q||(igReqName(i)+' '+privHandle('ig',i)).toLowerCase().includes(q.toLowerCase()));
 const done=[...followed].filter(i=>!q||(igReqName(i)+privHandle('ig',i)).includes(q));
 const row=(i,ok)=>`<div class="igr-row" data-row="ig-${i}">${igAvatar('unknown')}<span class="igr-who"><b>${esc(igReqName(i))}</b><small>${esc(privHandle('ig',i))}</small></span>${ok?B('igr-follow','팔로우',`data-id="${i}" class="igr-btn blue"`):B('igr-ok','확인',`data-id="${i}" class="igr-btn blue"`)+B('igr-no','삭제',`data-id="${i}" class="igr-btn grey"`)}</div>`;
 return done.map(i=>row(i,true)).join('')+list.map(i=>row(i,false)).join('')||'<p class="igr-empty">팔로우 요청 없음</p>';}
function page(){igRender(`<div class="content ig-main-scroll igr-page"><div class="igr-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="igr-q" placeholder="사용자 이름 또는 표시 이름 검색" value="${esc(q)}" autocomplete="off" aria-label="검색"></div><div class="igr-list">${rows()}</div></div>`,
 {route:'ig-requests',tab:'activity',dock:false,header:`<header class="igr-head">${B('igr-back','<i class="igr-chev"></i>','aria-label="뒤로" class="igr-circle"')}<h1>팔로우 요청</h1>${B('ig-noop','관리','class="igr-manage"')}</header>`});
 const inp=$('#igr-q');inp?.addEventListener('input',e=>{q=e.target.value;$('.igr-list').innerHTML=rows();});}
const baseOpen=extraActions['priv-open'];extraActions['priv-open']=k=>{if(k!=='ig')return baseOpen(k);q='';followed=new Set();page();};
extraActions['igr-back']=()=>{followed=new Set();igActivity();};
extraActions['igr-ok']=i=>{privHandleReq('ig-'+i,true);followed.add(Number(i));setTimeout(()=>{const l=$('.igr-list');if(l)l.innerHTML=rows();},0);};
extraActions['igr-no']=i=>{privHandleReq('ig-'+i,false);setTimeout(()=>{const l=$('.igr-list');if(l)l.innerHTML=rows();},0);};
extraActions['igr-follow']=(i,el)=>{const on=el.classList.toggle('grey');el.classList.toggle('blue',!on);el.textContent=on?'팔로잉':'팔로우';};
extraActions['ig-noop']=extraActions['ig-noop']||(()=>{});
})();
