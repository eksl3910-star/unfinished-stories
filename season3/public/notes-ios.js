/* Notes, rebuilt like iOS 26 Notes: folders (메모 / 최근 삭제된 항목), pinned notes, search,
   rich-text editor with undo, share, more menu, keyboard toolbar (format, checklist, table, attach, markup),
   format panel (title/heading/subheading/body/mono, B I U S, highlight, lists, indent), drawing, delete → trash → restore. */
(()=>{
/* 시즌3: 메모를 고친 시각도 이야기 속 시각(s3-clock.js). 같은 분 안에서도 나중에 고친 메모가 위로 오게 초를 더한다 */
const noteNow=()=>window.s3Now?window.s3Now().getTime()+Date.now()%60000:Date.now();
const NM=()=>{state.notesMeta??={};const m=state.notesMeta;m.html??={};m.pinned??=[];m.trash??=[];m.edited??={};
 if(!m.seeded){m.seeded=true;const day=864e5,now=noteNow();
  [['seed-del-1','장볼 거\n우유\n계란\n두부\n키친타월',3],['seed-del-2','이번 주 할 일\n세탁소 맡기기\n도서관 책 반납\n치과 예약 전화',9],['seed-del-3','보고 싶은 영화\n- 다음 주 개봉하는 거\n- 친구가 추천한 거',17]]
   .forEach(([id,text,d])=>{state.notes[id]=text;m.trash.push({id,at:now-d*day});});save();}
 return m;};
/* 이야기 속 오늘(12월 24일 = 0). 메모 묶음(오늘·이전 7일·이전 30일)은 이 날을 기준으로 나눈다 */
const noteDay=()=>window.S3Clock?window.S3Clock.day():0;
const isTrashed=id=>NM().trash.some(t=>t.id===id);
/* 시즌3: 글에 적힌 ☐/☑ 줄은 메모 앱의 체크리스트로 보인다(누르면 체크). 목록 미리보기에서는 기호를 뺀다 */
const lineHTML=l=>{const m=l.match(/^([☐☑])\s*(.*)$/);return m?`<div class="ni-todo"><span class="ni-cb${m[1]==='☑'?' on':''}" contenteditable="false"></span>${m[2]||'&#8203;'}</div>`:`<div>${l||'<br>'}</div>`;};
const strip=h=>{const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('div,p,li,h1,h2,h3,br,tr').forEach(e=>e.append('\n'));return d.textContent.replace(/\n{3,}/g,'\n\n').trim();};
const textOf=n=>NM().html[n.id]!==undefined?strip(NM().html[n.id]):(state.notes[n.id]??n.text??'');
const displayText=n=>{const value=state.notes[n.id]??n.text??'',user=NM().edited[n.id]||NM().html[n.id]!==undefined||(state.notes[n.id]!==undefined&&!n.id.startsWith('seed-del-'));return user?value:trText(value);};
const trText=v=>{if(I18N.locale==='ko')return v;const all=I18N.t(v);return all!==v?all:v.split('\n').map(l=>l?I18N.t(l):l).join('\n');};
/* 예전 판은 메모를 열었다 닫기만 해도 그때 보이던 글을 '고친 메모'로 저장했다. 그 뒤로는 번역되지 않고 한국어로 남았다(일본 팬 2026-12-27).
   저장된 글이 원래 글(번역·바꾼 이름 포함)과 같으면 고친 적이 없는 것이니 지운다. 한 글자라도 고친 메모는 그대로 둔다 */
const plainNote=s=>String(s).replace(/[☐☑\u200b\u2060\s]/g,'');
const pristine=t=>esc(t).split('\n').map((l,i)=>i===0&&l?`<h1>${l}</h1>`:lineHTML(l)).join('');
const bareHTML=h=>{const t=document.createElement('template');t.innerHTML=h;return t.innerHTML.replace(/[\u200b\u2060\s]/g,'');};
const heal=()=>{const m=NM(),sw=window.TUS_CAST?.swap||(x=>x),day=864e5,now=noteNow();let hit=false;
 /* 삭제한 시각이 실제 날짜(2026년)로 적힌 기본 삭제 메모는 모두 '1일'로 보였다 → 이야기 속 날짜로 */
 for(const t of m.trash)if(now-t.at>31*day){t.at=now-({'seed-del-1':3,'seed-del-2':9,'seed-del-3':17}[t.id]||0)*day;hit=true;}
 /* 예전 판에서 영구 삭제했거나 쓰다 만 메모는 껐다 켠 뒤 빈 메모로 남았다 */
 for(const n of detailAllNotes())if(state.notes[n.id]===''&&m.html[n.id]===undefined&&!m.edited[n.id]&&!isTrashed(n.id)){if(n.text)(state.notesGone??=[]).push(n.id);else delete state.notes[n.id];hit=true;}
 /* 고친 글이 원래 모양(체크·서식까지)과 똑같으면 고친 적이 없는 것 */
 for(const n of detailAllNotes()){const h=m.html[n.id];if(h===undefined||!n.text)continue;const src=[n.text];if(n.id==='n-cafe')src.push(n.text.replace('정환이는 시럽','신유는 시럽'));
  const b=bareHTML(h);if(src.some(t=>[t,trText(t)].some(x=>bareHTML(pristine(x))===b||bareHTML(pristine(sw(x)))===b))){delete m.html[n.id];delete m.edited[n.id];delete state.notes[n.id];hit=true;}}
 for(const n of detailAllNotes()){const v=state.notes[n.id];if(!v||!n.text||m.html[n.id]!==undefined||m.edited[n.id])continue;
  const src=[n.text];if(n.id==='n-cafe')src.push(n.text.replace('정환이는 시럽','신유는 시럽'));/* 2026-12-27 에 바꾼 줄 */
  if(src.some(t=>[t,trText(t)].some(x=>plainNote(x)===plainNote(v)||plainNote(sw(x))===plainNote(v)))){delete state.notes[n.id];hit=true;}}
 if(hit)save();};
const htmlOf=n=>NM().html[n.id]??pristine(displayText(n));
const allNotes=()=>{const base=detailAllNotes();const extra=Object.keys(state.notes).filter(id=>id.startsWith('seed-del')&&!gone().has(id)&&!base.some(n=>n.id===id)).map(id=>({id,date:'',text:state.notes[id],offset:0}));return [...base,...extra];};
const live=()=>allNotes().filter(n=>!isTrashed(n.id));
const dateOf=n=>{const e=NM().edited[n.id];if(e){const d=new Date(e),t=new Date(noteNow());return d.toDateString()===t.toDateString()?d.toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'}):`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.`;}return n.date||'';};
const rowOf=n=>{const t=textOf(n).split('\n').map(l=>l.replace(/^[☐☑]\s*/,'')).filter(Boolean);return B('note',`<strong>${esc(t[0]||'새로운 메모')}</strong><small><b>${esc(dateOf(n))}</b> ${esc(t[1]||'추가 텍스트 없음')}</small>`,`class="note-row ni-row" data-id="${n.id}"`);};
let scope='notes',searchQ='';
/* ── list */
notes=function(){current='notes';heal();const q=searchQ.trim().toLowerCase();let list=live();if(q)list=list.filter(n=>I18N.matches(textOf(n),q,true));list.sort((a,b)=>(NM().edited[b.id]||0)-(NM().edited[a.id]||0)||(b.offset??99)-(a.offset??99));
 const pinned=list.filter(n=>NM().pinned.includes(n.id)),rest=list.filter(n=>!NM().pinned.includes(n.id));
 const groups=[['고정됨',pinned],['오늘',rest.filter(n=>NM().edited[n.id]>noteNow()-864e5||(n.offset??99)>=noteDay()&&!NM().edited[n.id])],['이전 7일',rest.filter(n=>!NM().edited[n.id]&&n.offset<noteDay()&&n.offset>=noteDay()-7)],['이전 30일',rest.filter(n=>!NM().edited[n.id]&&n.offset<noteDay()-7&&n.offset>=noteDay()-30)],...(()=>{/* 시즌3: 30일이 지난 메모는 아이폰처럼 올해는 달, 그 전은 연도로 묶는다 */const by=new Map();for(const n of rest.filter(n=>!NM().edited[n.id]&&n.offset<noteDay()-30)){const d=stDayDate(n.offset),k=d.getFullYear()<stDayDate(0).getFullYear()?d.getFullYear()+'년':d.getMonth()+1+'월';by.has(k)||by.set(k,[]);by.get(k).push(n);}return [...by];})(),['이전 메모',rest.filter(n=>NM().edited[n.id]&&NM().edited[n.id]<=noteNow()-864e5)]];
 render(`<div class="app-page ni-page"><header class="ni-head">${detailCircle('notes-folders','<img src="assets/ui/ios-back.png" alt="">','aria-label="폴더"')}<span></span>${detailCircle('ni-list-more',icon('more'),'aria-label="더 보기"')}</header>
 <h1 class="ni-title">메모</h1><p class="ni-count">${list.length}개의 메모</p><div class="content ni-list">${groups.filter(g=>g[1].length).map(([l,rows])=>`<section><h2>${l}</h2><div class="ni-card">${rows.map(rowOf).join('')}</div></section>`).join('')||'<p class="ni-empty">메모 없음</p>'}</div>
 <div class="ni-bottom"><label class="ni-search">${icon('search')}<input id="ni-q" placeholder="검색" value="${esc(searchQ)}" aria-label="검색"></label>${detailCircle('note-new',icon('edit'),'aria-label="새 메모"')}</div></div>`,'white');
 const qi=$('#ni-q');qi?.addEventListener('input',e=>{searchQ=e.target.value;const pos=e.target.selectionStart;notes();const n=$('#ni-q');n.focus();n.setSelectionRange(pos,pos);});};
extraRoutes.notes=notes;extraActions.notes=()=>{searchQ='';notes();};
extraActions['ni-list-more']=()=>sheet(`<h2>메모</h2>${B('notes-folders','폴더 보기','class="row"')}${B('note-new','새로운 메모','class="row"')}${B('dismiss','완료','class="cancel"')}`);
/* ── folders */
extraActions['notes-folders']=()=>{closeOverlay();current='notes';const tr=NM().trash.length;render(`<div class="app-page ni-page"><header class="ni-head">${detailCircle('home','<img src="assets/ui/ios-back.png" alt="">','aria-label="홈"')}<span></span>${B('ni-noop','편집','class="ni-text-btn"')}</header><h1 class="ni-title">폴더</h1><div class="content ni-list">
 <section><h2>iCloud</h2><div class="ni-card ni-folders">${B('notes',`<i class="ni-ico ni-folder"></i><span>메모</span><small>${live().length}</small><b>›</b>`,'class="ni-folder-row"')}${B('ni-trash',`<i class="ni-ico ni-bin"></i><span>최근 삭제된 항목</span><small>${tr}</small><b>›</b>`,'class="ni-folder-row"')}</div></section></div>
 <div class="ni-bottom ni-bottom-folders">${detailCircle('ni-noop','<i class="ni-ico ni-newfolder"></i>','aria-label="새로운 폴더"')}${detailCircle('note-new',icon('edit'),'aria-label="새 메모"')}</div></div>`,'white');};
extraActions['ni-noop']=()=>{};
/* ── recently deleted */
extraActions['ni-trash']=()=>{current='notes';const all=allNotes(),items=NM().trash.slice().sort((a,b)=>b.at-a.at).map(t=>({t,n:all.find(n=>n.id===t.id)||{id:t.id,text:state.notes[t.id]||''}}));
 render(`<div class="app-page ni-page"><header class="ni-head">${detailCircle('notes-folders','<img src="assets/ui/ios-back.png" alt="">','aria-label="폴더"')}<span></span>${items.length?B('ni-trash-edit','편집','class="ni-text-btn"'):'<span></span>'}</header><h1 class="ni-title">최근 삭제된 항목</h1>
 <p class="ni-trash-note">메모는 삭제하고 30일이 지나면 영구적으로 삭제됩니다.</p><div class="content ni-list">${items.length?`<div class="ni-card">${items.map(({t,n})=>{const lines=textOf(n).split('\n').filter(Boolean);const left=Math.min(30,Math.max(1,30-Math.floor((noteNow()-t.at)/864e5)));return B('ni-trash-open',`<strong>${esc(lines[0]||'새로운 메모')}</strong><small><b>${left}일</b> ${esc(lines[1]||'추가 텍스트 없음')}</small>`,`class="note-row ni-row" data-id="${n.id}"`);}).join('')}</div>`:'<p class="ni-empty">메모 없음</p>'}</div></div>`,'white');};
extraActions['ni-trash-open']=id=>sheet(`<h2>${esc((textOf(allNotes().find(n=>n.id===id)||{id}).split('\n')[0])||'새로운 메모')}</h2><p>최근 삭제된 메모는 복구해야 편집할 수 있습니다.</p>${B('ni-restore','복구',`data-id="${id}" class="row"`)}${B('ni-purge','삭제',`data-id="${id}" class="row"`)}${B('dismiss','취소','class="cancel"')}`);
extraActions['ni-trash-edit']=()=>sheet(`<h2>최근 삭제된 항목</h2>${B('ni-restore-all','모두 복구','class="row"')}${B('ni-purge-all','모두 삭제','class="row"')}${B('dismiss','취소','class="cancel"')}`);
extraActions['ni-restore']=id=>{NM().trash=NM().trash.filter(t=>t.id!==id);save();closeOverlay();extraActions['ni-trash']();};
extraActions['ni-restore-all']=()=>{NM().trash=[];save();closeOverlay();extraActions['ni-trash']();};
const purge=id=>{const m=NM();m.trash=m.trash.filter(t=>t.id!==id);m.pinned=m.pinned.filter(x=>x!==id);delete m.html[id];delete m.edited[id];if(id.startsWith('new'))delete state.notes[id];else state.notes[id]='';(state.notesGone??=[]).push(id);};
extraActions['ni-purge']=id=>{purge(id);save();closeOverlay();extraActions['ni-trash']();};
extraActions['ni-purge-all']=()=>{for(const t of [...NM().trash])purge(t.id);save();closeOverlay();extraActions['ni-trash']();};
const gone=()=>new Set(state.notesGone||[]);const baseAll=detailAllNotes;detailAllNotes=function(){return baseAll().filter(n=>!gone().has(n.id));};
/* ── editor */
let cur=null,editing=false,shown=null;/* 메모를 열었을 때의 글: 그대로면 저장하지 않는다 */
const ED=()=>$('#ni-ed');
const edHTML=e=>e.innerHTML.replace(/<mark class="ni-hit">(.*?)<\/mark>/g,'$1');/* '메모에서 찾기' 표시는 빼고 */
function persist(){const e=ED();if(!e||!cur)return;const h=edHTML(e);if(h===shown)return;NM().html[cur]=h;state.notes[cur]=strip(h);NM().edited[cur]=noteNow();save();shown=h;}
function topBar(){return `${detailCircle('ni-back','<img src="assets/ui/ios-back.png" alt="">','aria-label="메모 목록"')}<span class="ni-sp"></span>${editing?detailCircle('ni-undo','<i class="ni-ico ni-undo"></i>','aria-label="실행 취소"'):''}<span class="ni-pill">${B('ni-share','<i class="ni-ico ni-share"></i>','aria-label="공유"')}${B('ni-more',icon('more'),'aria-label="더 보기"')}</span>${editing?B('ni-done','<i class="ni-ico ni-check"></i>','class="ni-done" aria-label="완료"'):''}`;}
function paintTop(){const h=S.querySelector('.ni-ed-head');if(h)h.innerHTML=topBar();S.querySelector('.ni-ed-bottom')?.toggleAttribute('hidden',editing);S.querySelector('.ni-kbar')?.toggleAttribute('hidden',!editing);}
note=function(id){heal();const n=allNotes().find(x=>x.id===id)||{id,text:state.notes[id]||''};cur=id;activeUiNote=id;editing=false;current='note';visit('note:'+id);
 render(`<div class="app-page ni-editor"><header class="ni-ed-head"></header><div class="content ni-ed-scroll"><p class="ni-ed-date">${esc(dateOf(n))}</p><div id="ni-ed" class="ni-ed" contenteditable="true" spellcheck="false">${htmlOf(n)}</div>${(prefs.noteAttachments?.[id]||[]).map(p=>`<div class="ni-attach">${B('photo',image(p),`data-id="${p}"`)}</div>`).join('')}</div>
 <div class="ni-ed-bottom"><span class="ni-pill">${B('ni-check-list','<i class="ni-ico ni-checklist"></i>','aria-label="체크리스트"')}${B('ni-attach','<i class="ni-ico ni-clip"></i>','aria-label="첨부"')}${B('ni-markup','<i class="ni-ico ni-markup"></i>','aria-label="마크업"')}</span>${detailCircle('note-new',icon('edit'),'aria-label="새 메모"')}</div>
 <div class="ni-kbar" hidden><div class="ni-kbar-row">${B('ni-format','가<small>가</small>','class="ni-k-aa" aria-label="서식"')}${B('ni-check-list','<i class="ni-ico ni-checklist"></i>','aria-label="체크리스트"')}${B('ni-table','<i class="ni-ico ni-table"></i>','aria-label="표"')}${B('ni-attach','<i class="ni-ico ni-clip"></i>','aria-label="첨부"')}${B('ni-markup','<i class="ni-ico ni-markup"></i>','aria-label="마크업"')}${B('ni-done','<i class="ni-ico ni-kbd"></i>','aria-label="키보드 닫기"')}</div></div></div>`,'white');
 paintTop();const e=ED();const first=shown=edHTML(e);/* 바꾼 이름은 그린 바로 뒤에 들어간다(kk-custom.js) */setTimeout(()=>{if(shown===first&&ED()===e)shown=edHTML(e);},0);e.addEventListener('focus',()=>{editing=true;paintTop();placeKbar();});e.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==ED()&&!S.querySelector('.ni-kbar:hover')&&!O.querySelector('.ni-fmt')){editing=false;paintTop();}},150));
 e.addEventListener('input',()=>{persist();});e.addEventListener('click',ev=>{const c=ev.target.closest('.ni-cb');if(c){c.classList.toggle('on');persist();}});
 e.addEventListener('keydown',ev=>{if(ev.key==='Enter'){const li=getSel()?.closest?.('.ni-todo');if(li){ev.preventDefault();if(!li.textContent.trim()){li.outerHTML='<div><br></div>';}else{li.insertAdjacentHTML('afterend','<div class="ni-todo"><span class="ni-cb" contenteditable="false"></span>&#8203;</div>');caretEnd(li.nextElementSibling);}persist();}}});
 if(!textOf(n))setTimeout(()=>e.focus(),50);};
extraRoutes.note=note;
/* 번역이 도착하기 전에 연 메모: 고치지 않았으면 번역된 글로 다시 그린다 */
addEventListener('s3-tr',()=>{try{const e=ED(),n=e&&cur&&current==='note'&&allNotes().find(x=>x.id===cur);if(n&&state.notes[cur]===undefined&&NM().html[cur]===undefined&&edHTML(e)===shown&&trText(n.text||'')!==e.innerText.trim())note(cur);}catch(x){}});
const getSel=()=>{const s=getSelection();if(!s?.rangeCount)return null;let n=s.anchorNode;return n?.nodeType===3?n.parentElement:n;};
const caretEnd=el=>{const r=document.createRange();r.selectNodeContents(el);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);};
let saved=null;const keep=()=>{const s=getSelection();if(s?.rangeCount&&ED()?.contains(s.anchorNode))saved=s.getRangeAt(0).cloneRange();};document.addEventListener('selectionchange',keep);
const restore=()=>{const e=ED();if(!e)return;e.focus();if(saved){const s=getSelection();s.removeAllRanges();s.addRange(saved);}};
const cmd=(c,v=null)=>{restore();document.execCommand(c,false,v);persist();};
function placeKbar(){const k=S.querySelector('.ni-kbar');if(!k)return;const vv=visualViewport;const off=vv?Math.max(0,innerHeight-vv.height-vv.offsetTop):0;k.style.bottom=off?off+6+'px':'';}
visualViewport?.addEventListener('resize',placeKbar);visualViewport?.addEventListener('scroll',placeKbar);
extraActions['ni-back']=()=>{persist();const e=ED();if(e&&!strip(e.innerHTML)&&cur?.startsWith('new')){delete state.notes[cur];delete NM().html[cur];save();}notes();};
extraActions['ni-done']=()=>{persist();editing=false;ED()?.blur();getSelection()?.removeAllRanges();paintTop();};
extraActions['ni-undo']=()=>cmd('undo');
extraActions['note-new']=()=>{const id='new'+Date.now().toString(36);state.notes[id]='';NM().edited[id]=noteNow();save();note(id);};
extraActions['ni-share']=()=>{persist();const text=state.notes[cur]||'';sheet(`<h2>${esc(text.split('\n')[0]||'새로운 메모')}</h2>${B('ni-copy','복사','class="row"')}${navigator.share?B('ni-native-share','공유…','class="row"'):''}${B('dismiss','완료','class="cancel"')}`);};
extraActions['ni-copy']=()=>{navigator.clipboard?.writeText(state.notes[cur]||'').catch(()=>{});closeOverlay();};
extraActions['ni-native-share']=()=>{navigator.share?.({text:state.notes[cur]||''}).catch(()=>{});closeOverlay();};
extraActions['ni-more']=()=>{const pinned=NM().pinned.includes(cur);sheet(`<h2>메모</h2>${B('ni-find','메모에서 찾기','class="row"')}${B('ni-pin',pinned?'고정 해제':'고정','class="row"')}${B('ni-lines','줄 및 격자','class="row"')}${B('ni-delete','삭제','class="row ni-red"')}${B('dismiss','완료','class="cancel"')}`);};
extraActions['ni-pin']=()=>{const m=NM();m.pinned=m.pinned.includes(cur)?m.pinned.filter(x=>x!==cur):[...m.pinned,cur];save();closeOverlay();};
extraActions['ni-lines']=()=>{closeOverlay();S.querySelector('.ni-ed')?.classList.toggle('ni-grid');};
extraActions['ni-delete']=()=>{persist();const m=NM();m.trash=m.trash.filter(t=>t.id!==cur);m.trash.push({id:cur,at:noteNow()});m.pinned=m.pinned.filter(x=>x!==cur);save();closeOverlay();notes();};
extraActions['ni-find']=()=>{closeOverlay();sheet(`<h2>메모에서 찾기</h2><input id="ni-find-q" placeholder="검색" aria-label="찾을 단어" style="width:100%;padding:12px;border-radius:12px;border:0;background:rgba(120,120,128,.14);font-size:16px">${B('dismiss','완료','class="cancel"')}`);const i=$('#ni-find-q');i.focus();i.addEventListener('input',()=>{const e=ED();e.querySelectorAll('mark.ni-hit').forEach(m=>m.replaceWith(...m.childNodes));e.normalize();const q=i.value;if(!q)return;const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);const hits=[];let t;while((t=w.nextNode())){let k=t.data.indexOf(q);if(k>=0)hits.push([t,k]);}hits.reverse().forEach(([t,k])=>{const r=document.createRange();r.setStart(t,k);r.setEnd(t,k+q.length);const m=document.createElement('mark');m.className='ni-hit';r.surroundContents(m);});e.querySelector('mark.ni-hit')?.scrollIntoView({block:'center'});});};
/* checklist / table / attach / markup */
extraActions['ni-check-list']=()=>{const e=ED();if(!editing){e.focus();caretEnd(e);}restore();const line=getSel()?.closest?.('#ni-ed>div,#ni-ed>h1,#ni-ed>h2,#ni-ed>h3');if(line&&line.parentElement===e&&!line.classList.contains('ni-todo')&&line.tagName==='DIV'){line.classList.add('ni-todo');line.insertAdjacentHTML('afterbegin','<span class="ni-cb" contenteditable="false"></span>');}else if(line?.classList.contains('ni-todo')){line.classList.remove('ni-todo');line.querySelector('.ni-cb')?.remove();}else{document.execCommand('insertHTML',false,'<div class="ni-todo"><span class="ni-cb" contenteditable="false"></span>&#8203;</div>');}persist();};
extraActions['ni-table']=()=>cmd('insertHTML','<table class="ni-tbl"><tr><td><br></td><td><br></td></tr><tr><td><br></td><td><br></td></tr></table><div><br></div>');
extraActions['ni-attach']=()=>sheet(`<h2>첨부</h2>${B('ni-attach-photo','사진 선택','class="row"')}${B('ni-attach-file','파일 선택','class="row"')}${B('dismiss','취소','class="cancel"')}`);
extraActions['ni-attach-photo']=()=>{const lib=photoData.filter(p=>!state.deleted.includes(p.id)&&!(prefs.photoHidden||[]).includes(p.id)).slice(0,24);sheet(`<h2>사진</h2><div class="photo-grid">${lib.map(p=>B('ni-attach-add',image(p.id),`class="photo-thumb" data-id="${p.id}"`)).join('')}</div>${B('dismiss','취소','class="cancel"')}`);};
extraActions['ni-attach-add']=id=>{prefs.noteAttachments??={};prefs.noteAttachments[cur]=[...new Set([...(prefs.noteAttachments[cur]||[]),id])];savePrefs();closeOverlay();persist();note(cur);};
extraActions['ni-attach-file']=()=>{closeOverlay();sheet(`<h2>파일</h2>${FILE_RECORDS.filter(f=>!f.image).slice(0,8).map(f=>B('ni-attach-text',esc(f.name),`class="row" data-id="${f.id}"`)).join('')}${B('dismiss','취소','class="cancel"')}`);};
extraActions['ni-attach-text']=id=>{const f=FILE_RECORDS.find(x=>x.id===id);closeOverlay();if(f)cmd('insertHTML',`<div class="ni-file">📄 ${esc(f.name)}</div><div><br></div>`);};
extraActions['ni-markup']=()=>{O.hidden=false;O.className='overlay ni-draw-host';O.innerHTML=`<div class="ni-draw"><header>${B('dismiss','취소','class="ni-text-btn"')}<span></span>${B('ni-draw-undo','<i class="ni-ico ni-undo"></i>','class="ni-circle" aria-label="실행 취소"')}${B('ni-draw-done','완료','class="ni-text-btn ni-strong"')}</header><canvas id="ni-canvas"></canvas><nav>${['#000','#0a84ff','#34c759','#ffcc00','#ff3b30'].map((c,i)=>B('ni-pen',`<i style="background:${c}"></i>`,`data-id="${c}" class="${i?'':'on'}"`)).join('')}${B('ni-pen','<i class="ni-eraser"></i>','data-id="erase"')}</nav></div>`;
 const c=$('#ni-canvas'),r=c.getBoundingClientRect(),dpr=devicePixelRatio||1;c.width=r.width*dpr;c.height=r.height*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);x.lineCap=x.lineJoin='round';let pen='#000',down=false;const hist=[];
 const pt=e=>{const b=c.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top];};
 c.onpointerdown=e=>{down=true;hist.push(x.getImageData(0,0,c.width,c.height));c.setPointerCapture(e.pointerId);const [a,b]=pt(e);x.beginPath();x.moveTo(a,b);x.globalCompositeOperation=pen==='erase'?'destination-out':'source-over';x.strokeStyle=pen==='erase'?'#000':pen;x.lineWidth=pen==='erase'?22:4;};
 c.onpointermove=e=>{if(!down)return;const [a,b]=pt(e);x.lineTo(a,b);x.stroke();};c.onpointerup=()=>{down=false;};
 extraActions['ni-pen']=id=>{pen=id;O.querySelectorAll('[data-a="ni-pen"]').forEach(b=>b.classList.toggle('on',b.dataset.id===id));};
 extraActions['ni-draw-undo']=()=>{const h=hist.pop();if(h)x.putImageData(h,0,0);};
 extraActions['ni-draw-done']=()=>{const k=Math.min(1,640/c.width),s=document.createElement('canvas');s.width=Math.round(c.width*k);s.height=Math.round(c.height*k);s.getContext('2d').drawImage(c,0,0,s.width,s.height);const url=s.toDataURL('image/png');closeOverlay();O.className='overlay';if(!hist.length)return;
  /* 그림은 이제 껐다 켜도 남는다. 너무 쌓이면 게임 진행 저장까지 막히므로(기기·계정 저장 한도), 자리가 없으면 넣지 않고 알린다 */
  let room=JSON.stringify(NM().html).length+url.length<6e5;if(room)try{localStorage.setItem('ni-room',url+url);}catch{room=false;}try{localStorage.removeItem('ni-room');}catch{}
  if(!room)return sheet(`<h2>저장 공간이 부족합니다</h2><p>그림이 든 메모를 지우면 새 그림을 넣을 수 있습니다.</p>${B('dismiss','확인','class="cancel"')}`);
  cmd('insertHTML',`<img class="ni-sketch" src="${url}" alt="그림"><div><br></div>`);};};
/* format panel */
extraActions['ni-format']=()=>{keep();O.hidden=false;O.className='overlay ni-fmt-host';O.innerHTML=`<div class="ni-fmt"><header><b>서식</b>${B('ni-fmt-close','<i class="ni-ico ni-x"></i>','class="ni-circle" aria-label="닫기"')}</header>
 <div class="ni-fmt-styles">${[['h1','제목'],['h2','머리말'],['h3','부제목'],['div','본문'],['pre','모노스페이스']].map(([t,l])=>B('ni-block',l,`data-id="${t}" class="ni-st-${t}"`)).join('')}</div>
 <div class="ni-fmt-row">${[['bold','<b>B</b>'],['italic','<i>I</i>'],['underline','<u>U</u>'],['strikeThrough','<s>S</s>']].map(([c,l])=>B('ni-cmd',l,`data-id="${c}"`)).join('')}${B('ni-hl','<i class="ni-ico ni-pen"></i>','aria-label="형광펜"')}</div>
 <div class="ni-fmt-row">${B('ni-cmd','<i class="ni-ico ni-bullets"></i>','data-id="insertUnorderedList" aria-label="글머리 기호"')}${B('ni-cmd','<i class="ni-ico ni-dashes"></i>','data-id="dash" aria-label="대시 목록"')}${B('ni-cmd','<i class="ni-ico ni-numbers"></i>','data-id="insertOrderedList" aria-label="번호 목록"')}${B('ni-cmd','<i class="ni-ico ni-outdent"></i>','data-id="outdent" aria-label="내어쓰기"')}${B('ni-cmd','<i class="ni-ico ni-indent"></i>','data-id="indent" aria-label="들여쓰기"')}</div></div>`;};
extraActions['ni-fmt-close']=()=>{closeOverlay();O.className='overlay';restore();};
extraActions['ni-block']=t=>{cmd('formatBlock',t==='div'?'div':t);};
extraActions['ni-cmd']=c=>{if(c==='dash'){cmd('insertUnorderedList');const ul=getSel()?.closest?.('ul');ul?.classList.add('ni-dash');persist();return;}cmd(c);};
extraActions['ni-hl']=()=>{restore();const s=getSel();const on=s?.closest?.('mark.ni-mark');if(on){on.replaceWith(...on.childNodes);persist();return;}const sel=getSelection();if(!sel.rangeCount||sel.isCollapsed)return;const r=sel.getRangeAt(0);const m=document.createElement('mark');m.className='ni-mark';try{r.surroundContents(m);}catch{m.append(r.extractContents());r.insertNode(m);}persist();};
})();
