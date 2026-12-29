

const CREDITS={
 maker:{nick:'제작자',x:'@your_handle',xUrl:'https://example.com/',spinUrl:'https://example.com/'},
 cocreators:[{nick:'공동 제작자',x:'@your_handle',xUrl:'https://example.com/'}],
 gaiden:[{nick:'외전 작가',x:'@your_handle',xUrl:'https://example.com/'}]};
(()=>{
const link=(url,label,cls='')=>`<a class="cr-link ${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
const people=(title,list)=>`<section class="cr-sec"><h3>${title}</h3>${list.map(p=>`<p class="cr-name">${esc(p.nick)}</p><p>${link(p.xUrl,'X '+p.x)}</p>`).join('')}</section>`;
const body=()=>`<section class="cr-sec"><h3>제작</h3><p class="cr-name">${esc(CREDITS.maker.nick)}</p><p>${link(CREDITS.maker.xUrl,'X '+CREDITS.maker.x)}</p><p>${link(CREDITS.maker.spinUrl,'스핀 바로가기','cr-spin')}</p></section>
 ${people('공동 제작',CREDITS.cocreators)}
 ${people('외전 작가',CREDITS.gaiden)}
 <p class="cr-thanks">마지막 시즌까지 함께해 주셔서 감사합니다</p>
 <section class="cr-sec cr-rights"><h3>권리 관련 문의</h3><p>저작권, 상표권 및 기타 권리와 관련하여 문제가 있는 경우 아래 연락처로 문의해 주시기 바랍니다.</p><p>정당한 권리자의 요청은 확인 후 신속하게 검토하고 필요한 조치를 취하겠습니다.</p><p>${link(CREDITS.maker.xUrl,'X '+CREDITS.maker.x+' DM')}</p></section>`;
/* links open in the real browser, not as a game tap */
document.addEventListener('click',e=>{const a=e.target.closest('a.cr-link');if(!a)return;e.preventDefault();e.stopPropagation();window.open(a.href,'_blank','noopener');},true);

/* ending roll: after the ending card is closed, the names rise slowly on black; tap 닫기 (or wait for the end) */
function roll(){if($('.cr-roll'))return;const el=document.createElement('div');el.className='cr-roll';
 el.innerHTML=`<div class="cr-track"><h2>만든 사람들</h2>${body()}</div>${B('cr-close','닫기','class="cr-close"')}`;
 $('.glass').append(el);requestAnimationFrame(()=>el.classList.add('on'));
 el.querySelector('.cr-track').addEventListener('animationend',()=>el.classList.add('done'));
 /* 아이폰 '동작 줄이기'를 켠 사람은 올라오는 움직임이 꺼져서 까만 화면만 보였다(2026-12-25) → 움직임 없이 바로 보여 준다 */
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)el.classList.add('done');}
window.s3Credits=roll;  
extraActions['cr-close']=()=>{const el=$('.cr-roll');if(!el)return;el.classList.remove('on');setTimeout(()=>el.remove(),400);};
{const base=extraActions['end-close'];if(base)extraActions['end-close']=(...a)=>{const r=base(...a);setTimeout(roll,700);return r;};}

/* 설정 → 일반 → 정보: a 만든 사람들 row that opens the same list */
{const base=extraActions['general-detail'];extraActions['general-detail']=id=>{const r=base(id);if(id==='about'){const sc=S.querySelector('.ios-settings-scroll');sc?.insertAdjacentHTML('beforeend',group(darkRow('endings-open','엔딩 모음')+darkRow('credits-open','만든 사람들')+darkRow('support-open','개발자의 서버비 1/N 해주기')));}return r;};}
extraActions['credits-open']=()=>{darkPage('만든 사람들',`<div class="cr-page">${body()}</div>`,'general');const back=S.querySelector('.ios-dark header [data-a="general"]');if(back){back.dataset.a='general-detail';back.dataset.id='about';}/* back goes to 정보 */};
})();


{const swAll=swipePhoto;swipePhoto=function(d){return swAll.call(this,d);};}
/* Safari start page: just the address bar — no section tabs, no 즐겨찾기 tiles made of app icons, no 읽기 목록 */
{const sf=safari;safari=function(){const r=sf.apply(this,arguments);if(typeof detailSafariSection==='undefined'||detailSafariSection==='start'){const root=S.firstElementChild;root?.querySelector('.detail-safari-sections')?.remove();const c=root?.querySelector('.detail-safari-content');if(c)c.innerHTML='';root?.classList.add('st-safari-clean');}return r;};
 extraRoutes.safari=safari;extraActions.safari=safari;}
 
extraActions['sum-inline']=(_,el)=>{const p=(el||S.querySelector('.sum-empty-btn'))?.closest('p');if(!p)return;const n=sumQuestion;
 p.innerHTML='<textarea class="sum-inline-input" rows="1" maxlength="500" placeholder="답을 적어 주세요"></textarea>';const ta=p.querySelector('textarea');
 const fit=()=>{ta.style.height='auto';ta.style.height=ta.scrollHeight+'px';};ta.addEventListener('input',fit);fit();setTimeout(()=>ta.focus(),30);
 const done=()=>{const v=ta.value.trim();if(!v){sumAnswer(n);return;}state.sumAnswers=state.sumAnswers||{};state.sumAnswers[n]=v;save();sumAnswer(n);};
 ta.addEventListener('blur',done,{once:true});ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ta.blur();}});};
{const sa=sumAnswer;sumAnswer=function(){const r=sa.apply(this,arguments);S.querySelectorAll('.sum-empty-btn[data-a="sum-edit"]').forEach(b=>b.dataset.a='sum-inline');return r;};extraActions['sum-answer']=id=>sumAnswer(id);}


/* 개발자의 서버비 1/N 해주기: on the ending card, in 엔딩 모음 once an ending has been seen, and in 설정 → 일반 → 정보 */
extraActions['support-open']=()=>{document.querySelector('.sp-page')?.remove();const el=document.createElement('div');el.className='sp-page';
 el.innerHTML=`<header>${B('support-close','닫기','class="ec-close"')}<span></span></header><div class="sp-body"><h2>개발자의 서버비 1/N 해주기</h2><p class="sp-free">자율적인 후원입니다.</p><p>후원하지 않아도 게임 이용에 아무런 제한이 없습니다.</p><div class="sp-account"><small>토스뱅크</small><b>${SUPPORT_ACCOUNT}</b><small>예금주 홍**동</small>${B('support-copy','계좌번호 복사','class="ec-again"')}<em id="sp-status" role="status"></em></div><p class="sp-warn">후원한 후에는 환불이 불가능합니다.</p></div>`;
 $('.glass').append(el);};
const SUPPORT_ACCOUNT='0000-0000-0000';
extraActions['support-close']=()=>document.querySelector('.sp-page')?.remove();
extraActions['support-copy']=async()=>{const st=$('#sp-status');try{await navigator.clipboard.writeText(SUPPORT_ACCOUNT.replaceAll('-',''));if(st)st.textContent=I18N.t('계좌번호를 복사했습니다.');}catch(e){if(st)st.textContent=I18N.t('복사하지 못했습니다. 계좌번호를 길게 눌러 복사해 주세요.');}};

/* 엔딩 모음: every ending, with the ones not seen yet hidden. Opens over whatever is on screen (the ending card, Settings).
   The collection survives starting over: the reset in story-timing.js keeps it. */
{const row=id=>{const seen=seenEndings().includes(id),m=END_META[id];return seen?`<li class="ec-row" style="--end:${m[3]}"><span class="ec-kind">${esc(m[0])}</span><b>${esc(END_TITLES[id])}</b><p>${esc(m[2])}</p></li>`:'<li class="ec-row ec-locked"><b>???</b></li>';};
 extraActions['endings-open']=()=>{document.querySelector('.ec-page')?.remove();const ids=Object.keys(END_META),el=document.createElement('div');el.className='ec-page';
  el.innerHTML=`<header>${B('endings-close','닫기','class="ec-close"')}<h2>엔딩 모음</h2><span>${ids.filter(i=>seenEndings().includes(i)).length} / ${ids.length}</span></header><ul>${ids.map(row).join('')}</ul><div class="ec-foot">${seenEndings().length?B('support-open','개발자의 서버비 1/N 해주기','class="ec-again"'):''}${B('endings-again','처음부터 다시 하기','class="ec-again"')}</div>`;
  $('.glass').append(el);};
 extraActions['endings-close']=()=>document.querySelector('.ec-page')?.remove();
 extraActions['endings-again']=()=>{const f=document.querySelector('.ec-foot');if(f)f.innerHTML=`<p>지금까지의 진행 기록이 지워집니다. 이름·생일과 모은 엔딩은 남습니다.</p>${B('reset','다시 하기','class="ec-again"')}${B('endings-close','취소','class="ec-cancel"')}`;};}
/* the rights notice in the credits, translated */
if(typeof I18N!=='undefined'){const T=[['외전 작가','Side Story Writer','番外編 作家','番外篇作者'],
 ['마지막 시즌까지 함께해 주셔서 감사합니다','Thank you for staying with us through the final season','最後のシーズンまで一緒にいてくださり、ありがとうございました','感谢你一路陪伴到最后一季'],
 ['권리 관련 문의','Rights inquiries','権利に関するお問い合わせ','权利相关咨询'],
 ['저작권, 상표권 및 기타 권리와 관련하여 문제가 있는 경우 아래 연락처로 문의해 주시기 바랍니다.','If you have any concern about copyright, trademark or other rights, please contact us below.','著作権・商標権その他の権利に関して問題がある場合は、下記の連絡先までお問い合わせください。','如涉及著作权、商标权及其他权利问题，请通过以下联系方式与我们联系。'],
 ['정당한 권리자의 요청은 확인 후 신속하게 검토하고 필요한 조치를 취하겠습니다.','Requests from legitimate rights holders will be verified, reviewed promptly, and acted on as needed.','正当な権利者からのご依頼は、確認のうえ速やかに検討し、必要な措置を講じます。','对于合法权利人的请求，我们将在核实后尽快审查并采取必要措施。']];
 const en={},ja={},zh={};for(const [k,e,j,z] of T){en[k]=e;ja[k]=j;zh[k]=z;}I18N.register('en',en);I18N.register('ja',ja);I18N.register('zh-CN',zh);}
