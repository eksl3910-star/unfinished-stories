/* 전자소송 (in-game): a court e-filing site opened from the NAVER app. Searching 전자소송 / 소송 / 고소 / 명예훼손 / 손해배상 / 소장
   shows it as a site result. The player signs in with 간편인증 (no password or ID number is ever asked), writes a 소장 against
   the agency, attaches evidence from Photos (screenshots of X posts, the agency notice, the tip photo, the couple photos),
   pays the fees and files. 나의 사건 shows the case; with weak evidence a 보정명령 asks for more, and evidence can be added.
   The story side (story-ending-sue.js) reads SV().SUE_FILED / SUE_SCORE. */
(()=>{if(!window.TUS_SUE)return; /* 소송 엔딩: 테스터 모드에서만 (lab.js) */
const css=`.ec2{background:#f3f5f8;color:#1c1c1e}.ec2 .ec-url{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:6px;justify-content:center;padding:8px 12px;background:#fff;border-bottom:1px solid #e3e6eb;font-size:13px;color:#3c3c43}
.ec2 .ec-url svg{width:12px;height:12px}.ec2 .ec-top{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:#173a6a;color:#fff}
.ec2 .ec-brand{display:flex;flex-direction:column;line-height:1.15}.ec2 .ec-brand small{font-size:11px;opacity:.8}.ec2 .ec-brand b{font-size:20px;letter-spacing:-.3px}
.ec2 .ec-user{font-size:12px;opacity:.9;text-align:right}.ec2 .ec-body{padding:14px 14px 120px}.ec2 h2{font-size:17px;margin:4px 2px 12px}.ec2 h3{font-size:14px;margin:16px 2px 8px;color:#173a6a}
.ec2 .ec-card{background:#fff;border-radius:12px;padding:14px;margin-bottom:10px;box-shadow:0 1px 2px rgba(0,0,0,.05)}
.ec2 .ec-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ec2 .ec-grid button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:14px;border:0;border-radius:12px;background:#fff;text-align:left;font-size:15px;font-weight:700;color:#1c1c1e;box-shadow:0 1px 2px rgba(0,0,0,.05)}
.ec2 .ec-grid button small{font-size:11.5px;font-weight:400;color:#6e6e73}.ec2 .ec-notice{font-size:12.5px;color:#6e6e73;line-height:1.5}
.ec2 .ec-btn{display:block;width:100%;text-align:center!important;height:46px;margin-top:10px;border:0;border-radius:10px;background:#1f5fbf;color:#fff;font-size:15.5px;font-weight:700}.ec2 .ec-btn.sub{background:#e8edf5;color:#173a6a}.ec2 .ec-btn:disabled{opacity:.4}
.ec-err{margin:8px 2px 0;color:#d6404a;font-size:13px;min-height:1px}.ec2 textarea::placeholder{color:#9aa3ad}
.ec2 label.ec-opt{display:flex;gap:10px;align-items:flex-start;padding:10px 2px;border-top:1px solid #eef0f3;font-size:14.5px;line-height:1.4}.ec2 label.ec-opt:first-of-type{border-top:0}.ec2 label.ec-opt input{margin-top:3px;width:18px;height:18px;accent-color:#1f5fbf;flex:none}
.ec2 .ec-row{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid #eef0f3;font-size:14px}.ec2 .ec-row:first-child{border-top:0}.ec2 .ec-row span{color:#6e6e73}.ec2 .ec-row b{text-align:right}
.ec2 select,.ec2 textarea{width:100%;box-sizing:border-box;border:1px solid #d1d5db;border-radius:8px;padding:10px;font:inherit;font-size:14px;background:#fff;color:#1c1c1e}.ec2 textarea{min-height:150px;line-height:1.5}
.ec2 .ec-steps{display:flex;gap:4px;margin:0 0 12px}.ec2 .ec-steps i{flex:1;height:4px;border-radius:2px;background:#d6dbe3}.ec2 .ec-steps i.on{background:#1f5fbf}
.ec2 .ec-pics{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}.ec2 .ec-pic{position:relative;aspect-ratio:1;border:0;padding:0;border-radius:6px;overflow:hidden;background:#dfe3ea}
.ec2 .ec-pic .photo-fill,.ec2 .ec-pic img{width:100%;height:100%;object-fit:cover}.ec2 .ec-pic i{position:absolute;right:5px;top:5px;width:22px;height:22px;border-radius:50%;border:2px solid #fff;background:rgba(0,0,0,.25);color:#fff;font:700 12px/18px sans-serif;font-style:normal;text-align:center}
.ec2 .ec-pic.on i{background:#1f5fbf}.ec2 .ec-ev{font-size:13px;padding:7px 0;border-top:1px solid #eef0f3;display:flex;gap:8px}.ec2 .ec-ev b{color:#173a6a;flex:none}.ec2 .ec-ev small{color:#6e6e73;font-size:12px}
.ec2 .ec-status{display:inline-block;padding:3px 8px;border-radius:6px;font-size:12px;font-weight:700;background:#e8edf5;color:#173a6a}.ec2 .ec-status.warn{background:#fff1e0;color:#b25c00}
.ec2 .ec-tl{font-size:13.5px}.ec2 .ec-tl div{display:flex;gap:10px;padding:7px 0;border-top:1px solid #eef0f3}.ec2 .ec-tl div:first-child{border-top:0}.ec2 .ec-tl span{color:#6e6e73;flex:none;width:86px}
.ec2 .ec-wait{display:flex;flex-direction:column;align-items:center;gap:10px;padding:26px 8px;text-align:center;font-size:14px}.ec2 .ec-wait i{width:28px;height:28px;border:3px solid #d6dbe3;border-top-color:#1f5fbf;border-radius:50%;animation:ecspin .8s linear infinite}
@keyframes ecspin{to{transform:rotate(360deg)}}.nv-site{display:block;width:100%;text-align:left;border:0;background:#fff;padding:14px 16px;border-bottom:8px solid #f2f3f5}.nv-site small{display:block;color:#03aa5a;font-size:12.5px;margin-bottom:3px}.nv-site b{display:block;font-size:17px;color:#0c43b7;margin-bottom:4px}.nv-site span{font-size:13.5px;color:#555;line-height:1.45}
@media (prefers-color-scheme:dark){.nv-site{background:#1c1c1e;border-bottom-color:#000}.nv-site b{color:#7aa7ff}.nv-site span{color:#c7c7cc}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const SUE_RE=/전자\s*소송|소송|고소|명예\s*훼손|손해\s*배상|소장|법원|電子\s*訴訟|訴訟|訴状|告訴|名誉\s*毀損|損害\s*賠償|裁判所|电子\s*诉讼|诉讼|起诉|名誉\s*损害|损害\s*赔偿|法院|e-?\s*filing|lawsuit|\bsue\b|\bcourts?\b|ecfs|scourt/i;  
const DEF='플레디스 엔터테인먼트 주식회사';
const sv=()=>SV();
/* numbers inside sentences are written per language here; plain sentences go through the page translation */
const LOC=()=>typeof I18N!=='undefined'?I18N.locale:'ko',tr=k=>{try{return typeof I18N!=='undefined'?I18N.t(k):k;}catch(e){return k;}};
const exhibit=n=>({ja:`甲第${n}号証`,'zh-CN':`原告证据${n}`,en:`Exhibit P-${n}`}[LOC()]||`갑 제${n}호증`);
const cnt=n=>({ja:`${n}件`,'zh-CN':`${n}件`,en:String(n)}[LOC()]||`${n}건`);
const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/></svg>';
let draft=null,picked=[],appendMode=false;
/* what a picture proves, and how much */
function classify(id){const sh=(window.stShots?.()||[]).find(x=>x.id===id);
 if(sh){const html=String(sh.html||'');if(/사생|私生|プライバシー|privacy|stalker/i.test(html)&&/(플레디스|PLEDIS)/i.test(html))  /* a capture keeps the language it was read in: the notice counts in English, Japanese and Chinese too */return ['소속사 공지 캡처',2,'notice'];if(sh.app==='x')return ['X(트위터) 게시물 캡처',1,'x'];if(sh.app==='weverse')return ['위버스 공지 캡처',1,'weverse'];if(sh.app==='instagram'||sh.app==='igprofile')return ['인스타그램 화면 캡처',1,'ig'];if(sh.app==='chat'||sh.app==='kakao')return ['카카오톡 대화 캡처',1,'kakao'];return ['화면 캡처',0,'shot'];}
 if(id==='PHOTO-007')return ['유포된 제보 사진',1,'tip'];if(/^PHOTO-00[1-6]$/.test(id))return ['교제 사실을 보여 주는 사진',1,'couple'];return ['사진',0,'photo'];}
function score(ids){let s=0,x=0,c=0;const seen=new Set();for(const id of ids){const [,v,k]=classify(id);if(k==='x'){if(x<2){x++;s+=v;}continue;}if(k==='couple'){if(!c){c++;s+=v;}continue;}if(k==='notice'||k==='tip'||k==='weverse'){if(seen.has(k))continue;seen.add(k);}s+=v;}return s;}
function head(){const u=sv().ECFS_LOGIN?esc(state.name||'')+({ko:' 님',ja:' 様'}[LOC()]||''):'';return `<div class="ec-url">${LOCK}ecfs.scourt.go.kr</div><div class="ec-top"><div class="ec-brand"><small>대한민국 법원</small><b>전자소송</b></div><div class="ec-user">${u}</div></div>`;}
function page(inner){nvPage('ec2',head()+`<div class="ec-body">${inner}</div>`,nvBrowserBar());}
function steps(n){return `<div class="ec-steps">${[1,2,3,4].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`;}
const money=n=>n.toLocaleString('ko-KR')+'원';
/* ── pages */
function home(){page(`<div class="ec-card"><p class="ec-notice">전자소송은 인터넷으로 소장 등 서류를 제출하고 사건 기록을 열람할 수 있는 서비스입니다. 24시간 제출할 수 있으며 인지액이 10% 감액됩니다.</p></div>
 <div class="ec-grid">${B('ecfs-go','서류제출<small>소장 작성 · 제출</small>','data-id="form"')}${B('ecfs-go','나의 사건<small>진행 상황 · 기록 열람</small>','data-id="cases"')}${B('ecfs-go','송달문서 확인<small>법원이 보낸 문서</small>','data-id="cases"')}${B('ecfs-go','납부 안내<small>인지액 · 송달료</small>','data-id="fees"')}</div>
 ${sv().ECFS_LOGIN?'':B('ecfs-go','로그인','data-id="login" class="ec-btn"')}`);}
function login(next){page(`<h2>로그인</h2><div class="ec-card"><p class="ec-notice">전자소송을 이용하려면 본인 인증이 필요합니다. 휴대폰 간편인증을 선택해 주세요.</p>
 ${['카카오톡','네이버','PASS'].map(p=>B('ecfs-auth',`${p} 간편인증`,`data-id="${p}|${next||'home'}" class="ec-btn sub"`)).join('')}</div>`);}
function auth(v){const [p,next]=String(v).split('|');if(p==='카카오톡')return kakaoAuth(next);page(`<div class="ec-card ec-wait"><i></i><b>${esc(p)} 앱으로 인증 요청을 보냈습니다.</b><span class="ec-notice">휴대폰에서 인증을 완료하면 자동으로 로그인됩니다.</span></div>`);
 setTimeout(()=>{if(current!=='naver'||!S.querySelector('.ec2'))return;sv().ECFS_LOGIN=Date.now();save();go(next||'home',false);},1700);}
let kaTimer=0;
/* the page that waits for the KakaoTalk signature; it is also where NAVER opens again after the player went to KakaoTalk to sign */
function kaWait(){page(`<div class="ec-card ec-wait"><i></i><b>${esc(tr('카카오톡으로 인증 요청을 보냈습니다.'))}</b><span class="ec-notice">${esc(tr('카카오톡에서 인증을 완료한 뒤 아래 버튼을 눌러 주세요.'))}</span></div>${B('ecfs-kakao-done','인증 완료','class="ec-btn"')}<p class="ec-err" id="ec-err"></p>`);}
function kakaoAuth(next){const s=sv();s.ECFS_KAKAO_REQ={at:Date.now(),clock:typeof stMinutes==='function'?stMinutes():null,next:next||'home'};delete s.ECFS_KAKAO_SIGNED;save();
 kaWait();
 clearTimeout(kaTimer);kaTimer=setTimeout(()=>{try{if(typeof floodBanner==='function')floodBanner('kakao',tr('카카오톡 지갑'),tr('[카카오 인증서] 전자서명 요청이 도착했습니다.'));const el=document.getElementById('flood-banner');if(el)el.dataset.ecfsWallet='1';}catch(e){}},1500);}
extraActions['ecfs-kakao-done']=()=>{const s=sv();if(!s.ECFS_KAKAO_SIGNED){const e=$('#ec-err');if(e)e.textContent=tr('카카오톡에서 인증을 먼저 완료해 주세요.');return;}
 const next=s.ECFS_KAKAO_REQ?.next||'home';s.ECFS_LOGIN=Date.now();delete s.ECFS_KAKAO_REQ;save();
 /* the signed-in page takes the login page's place in the history, so going away and back reopens it rather than the login */
 const top=nvStack[nvStack.length-1];if(top&&top[0]==='ecfs'&&top[1]==='login')nvStack.pop();go(next);};
window.ecfsKakaoNext=()=>sv().ECFS_KAKAO_REQ?.next||'home';
function form(){if(!sv().ECFS_LOGIN)return login('form');draft=draft||{kind:'손해배상(기)',def:DEF,claims:[0,0,0],text:''};
 const name=state.name||'원고';const text=draft.text||'';const CAUSE=tr(`1. 피고는 2026년 10월 31일 공식 채널에 "아티스트를 따라다닌 사생팬"이라는 취지의 공지를 게시하며 원고를 특정할 수 있는 사진을 함께 언급하였습니다.\n2. 원고는 아티스트를 따라다닌 사실이 없으며, 공지 이후 원고의 신상과 사진이 X(트위터) 등에서 퍼져 극심한 피해를 입었습니다.\n3. 원고는 정정을 여러 차례 요구하였으나 피고는 이를 거부하였습니다.\n4. 이에 피고의 명예훼손에 대한 손해배상과 정정 보도문 게시를 구합니다.`);
 page(`${steps(1)}<h2>소장 작성</h2>
 <div class="ec-card"><h3 style="margin-top:0">사건 정보</h3><select id="ec-kind" aria-label="사건 종류">${['손해배상(기)','정정보도 등 청구'].map(k=>`<option value="${k}" ${draft.kind===k?'selected':''}>${k}</option>`).join('')}</select>
 <div class="ec-row" style="margin-top:8px"><span>원고</span><b>${esc(name)}</b></div><div class="ec-row"><span>피고</span><b>${esc(draft.def)}</b></div><div class="ec-row"><span>관할 법원</span><b>서울중앙지방법원</b></div></div>
 <div class="ec-card"><h3 style="margin-top:0">청구 취지</h3>${['피고는 원고에게 30,000,000원 및 이에 대한 지연손해금을 지급하라.','피고는 공식 채널에 정정 보도문을 게시하라.','소송비용은 피고가 부담한다.'].map((t,i)=>`<label class="ec-opt"><input type="checkbox" data-c="${i}" ${draft.claims[i]?'checked':''}><span>${t}</span></label>`).join('')}</div>
 <div class="ec-card"><h3 style="margin-top:0">청구 원인</h3><textarea id="ec-text" aria-label="청구 원인" placeholder="${esc(tr('청구 원인을 입력해 주세요.'))}">${esc(text)}</textarea><p class="ec-err" id="ec-err"></p></div>
 ${B('ecfs-next-ev','다음 · 증거 첨부','class="ec-btn"')}`);
 {const ta=$('#ec-text');if(ta&&!ta.value){const start=()=>typeCause(ta,CAUSE);ta.addEventListener('pointerdown',start);ta.addEventListener('focus',start);}}}
function typeCause(ta,full){if(ta.dataset.typing||ta.value)return;ta.dataset.typing='1';ta.readOnly=true;ta.blur();let i=0;
 const step=()=>{if(!document.body.contains(ta))return;i=Math.min(full.length,i+(full[i]===' '||full[i]==='\n'?1:2));ta.value=full.slice(0,i);ta.scrollTop=ta.scrollHeight;if(draft)draft.text=ta.value;
  if(i<full.length)setTimeout(step,28+Math.random()*30);else{ta.readOnly=false;delete ta.dataset.typing;}};step();}
function readForm(){if(!draft)return;const k=$('#ec-kind'),t=$('#ec-text');if(k)draft.kind=k.value;if(t)draft.text=t.value;S.querySelectorAll('.ec2 [data-c]').forEach(c=>{draft.claims[Number(c.dataset.c)]=c.checked?1:0;});}
/* the evidence grid uses the small copies (assets/story/t), loaded as they scroll in, like Photos: full pictures for every photo at once
   made phones run out of memory and reload the page (players: 증거 넣으려고 하면 튕겨요) */
const thumb=id=>image(id).replace(/<img src="([^"]*assets\/story\/)([\w-]+\.webp)"/,(m,a,b)=>`<img src="${a}t/${b}" onerror="this.onerror=null;this.src='${a}${b}'"`).replace(/<img /g,'<img loading="lazy" decoding="async" ');
const evList=all=>all.length?all.map((id,i)=>{const p=photoData.find(x=>x.id===id)||{};return `<div class="ec-ev"><b>${exhibit(i+1)}</b><span><span>${esc(classify(id)[0])}</span>${p.date?` <small>${esc(p.date)}${p.time?' '+esc(p.time):''}</small>`:''}</span></div>`;}).join(''):'<p class="ec-notice">아직 첨부한 증거가 없습니다.</p>';
function evidence(){const list=photoData.filter(p=>!state.deleted.includes(p.id));const done=appendMode?(sv().SUE_ITEMS||[]):[];
 const all=[...done,...picked.filter(id=>!done.includes(id))];
 page(`${steps(appendMode?3:2)}<h2>${appendMode?'증거 보완':'증거 첨부'}</h2>
 <div class="ec-card"><p class="ec-notice">주장을 뒷받침하는 사진·캡처를 선택하세요. 선택한 순서대로 갑 제○호증 번호가 붙습니다.</p></div>
 <div class="ec-pics">${list.map(p=>{const on=all.includes(p.id),n=all.indexOf(p.id)+1;return B('ecfs-pick',`${thumb(p.id)}<i>${on?n:''}</i>`,`data-id="${esc(p.id)}" class="ec-pic ${on?'on':''}" aria-label="${esc(p.date||'')} ${esc(p.time||'')}" ${done.includes(p.id)?'disabled':''}`);}).join('')}</div>
 <h3><span>첨부한 증거</span> <span class="ec-evcnt">${cnt(all.length)}</span></h3><div class="ec-card ec-evlist">${evList(all)}</div>
 ${appendMode?B('ecfs-append-send','증거 보완 제출',`class="ec-btn" ${picked.length?'':'disabled'}`):B('ecfs-go','다음 · 비용 납부',`data-id="fees" class="ec-btn" ${picked.length?'':'disabled'}`)}${B('ecfs-go',appendMode?'나의 사건으로':'이전',`data-id="${appendMode?'cases':'form'}" class="ec-btn sub"`)}`);}
function fees(){if(!sv().ECFS_LOGIN)return login('fees');if(!draft||!picked.length)return page(`<h2>납부 안내</h2><div class="ec-card"><p class="ec-notice">인지액은 소가에 따라, 송달료는 당사자 수에 따라 정해집니다. 소장을 작성하면 납부할 금액이 계산됩니다.</p></div>${B('ecfs-go','소장 작성','data-id="form" class="ec-btn"')}`);
 const stamp=Math.round((30000000*0.0045+5000)*0.9/100)*100,serve=2*15*5500;
 page(`${steps(3)}<h2>비용 납부</h2><div class="ec-card"><div class="ec-row"><span>소가</span><b>30,000,000원</b></div><div class="ec-row"><span>인지액 (전자소송 10% 감액)</span><b>${money(stamp)}</b></div><div class="ec-row"><span>송달료 (당사자 2명 × 15회분)</span><b>${money(serve)}</b></div><div class="ec-row"><span>합계</span><b>${money(stamp+serve)}</b></div></div>
 <div class="ec-card"><p class="ec-notice">가상계좌로 납부한 뒤 납부 확인을 누르면 소장이 제출됩니다.</p><div class="ec-row"><span>가상계좌</span><b><span>신한은행</span> 562-${String(Date.now()).slice(-6)}-${String(stamp).slice(0,2)}</b></div></div>
 ${B('ecfs-submit','납부 확인 및 소장 제출','class="ec-btn"')}${B('ecfs-go','이전','data-id="ev" class="ec-btn sub"')}`);}
function done(){const s=sv();page(`${steps(4)}<div class="ec-card" style="text-align:center"><h2 style="margin:6px 0">소장이 접수되었습니다</h2><p class="ec-notice">사건 진행 상황은 나의 사건에서 확인할 수 있습니다.</p></div>
 <div class="ec-card"><div class="ec-row"><span>법원</span><b>서울중앙지방법원</b></div><div class="ec-row"><span>사건번호</span><b>${esc(s.SUE_CASE||'')}</b></div><div class="ec-row"><span>사건명</span><b>${esc(s.SUE_KIND||'손해배상(기)')}</b></div><div class="ec-row"><span>피고</span><b>${esc(DEF)}</b></div><div class="ec-row"><span>제출 증거</span><b>${cnt((s.SUE_ITEMS||[]).length)}</b></div></div>
 ${B('ecfs-go','나의 사건','data-id="cases" class="ec-btn"')}`);}
function cases(){if(!sv().ECFS_LOGIN)return login('cases');const s=sv();if(!s.SUE_FILED)return page(`<h2>나의 사건</h2><div class="ec-card"><p class="ec-notice">진행 중인 사건이 없습니다.</p></div>${B('ecfs-go','소장 작성','data-id="form" class="ec-btn"')}`);
 const weak=(s.SUE_SCORE||0)<3,t=stLabel?(m=>stLabel(m)):(()=>''),won=!!s.SUE_SMS;const at=s.SUE_FILED_CLOCK!=null?stLabel(s.SUE_FILED_CLOCK):'';
 const rows=[['소장 접수',at],['인지·송달료 납부 확인',at],weak?['보정명령','증거 보완 필요']:['소장 부본 송달','피고에게 송달'],...(s.SUE_APPENDED?[['증거 보완서 제출','']]:[]),...(won?[['판결 선고',s.SUE_SMS_CLOCK!=null?stLabel(s.SUE_SMS_CLOCK):''],['판결서 송달','']]:[])].map(([a,b])=>`<div><span>${esc(b||'')}</span><b>${esc(a)}</b></div>`).join('');
 page(`<h2>나의 사건</h2><div class="ec-card"><div class="ec-row"><span>사건번호</span><b>${esc(s.SUE_CASE)}</b></div><div class="ec-row"><span>사건명</span><b>${esc(s.SUE_KIND||'손해배상(기)')}</b></div><div class="ec-row"><span>상태</span><b><span class="ec-status ${weak&&!won?'warn':''}">${won?'판결 선고 (원고 승)':weak?'보정명령':'진행 중'}</span></b></div></div>
 ${won?`<h3>주문</h3><div class="ec-card"><p>1. 피고는 원고에게 20,000,000원 및 이에 대한 지연손해금을 지급하라.</p><p>2. 피고는 이 판결 확정일부터 7일 이내에 피고의 공식 커뮤니티에 정정 보도문을 게시하라.</p><p>3. 소송비용은 피고가 부담한다.</p></div>`:''}<h3>진행 내용</h3><div class="ec-card ec-tl">${rows}</div>
 <h3>제출한 증거</h3><div class="ec-card">${(s.SUE_ITEMS||[]).map((id,i)=>`<div class="ec-ev"><b>${exhibit(i+1)}</b><span>${esc(classify(id)[0])}</span></div>`).join('')}</div>
 ${weak?`<div class="ec-card"><p class="ec-notice">재판장 명령: 원고는 피고의 공지와 그로 인한 피해(게시물 확산 등)를 입증할 자료를 보완하여 제출하십시오.</p></div>${B('ecfs-append','증거 보완하기','class="ec-btn"')}`:''}`);}
function go(k,push=true){nvGo(['ecfs',k],push);}
/* a filed case is not filed again: the form and the fee page lead to 나의 사건 (players paid again and again and saw nothing change); more evidence goes through 증거 보완하기 */
function show(k){current='naver';if(sv().SUE_FILED&&(k==='form'||k==='fees'||(k==='ev'&&!appendMode)))k='cases';({home,login:()=>login(),form,ev:evidence,fees,done,cases})[k]?.();}
/* ── NAVER hooks: the site route, and the site at the top of matching searches */
const nvGo0=nvGo;nvGo=function(entry,push=true){if(entry&&entry[0]==='ecfs'){if(push)nvStack.push(entry);return show(entry[1]||'home');}return nvGo0.apply(this,arguments);};
/* opening NAVER again (from the home screen or the app switcher) puts the player back on the court site where they left it:
   players went to KakaoTalk to sign the login, came back and landed on the NAVER main page with no way back to the site.
   A KakaoTalk signature still waiting (also after a reload) reopens the waiting page with its 인증 완료 button. */
if(typeof extraRoutes!=='undefined'&&extraRoutes.naver){const nr0=extraRoutes.naver;extraRoutes.naver=function(){const top=nvStack[nvStack.length-1];
 if(sv().ECFS_KAKAO_REQ&&!sv().ECFS_LOGIN&&siteOpen()){if(!top||top[0]!=='ecfs')nvStack=[['home'],['ecfs','login']];current='naver';return kaWait();}
 if(top&&top[0]==='ecfs'&&siteOpen())return nvGo(top,false);
 return nr0.apply(this,arguments);};}


const siteOpen=()=>{const v=sv();return !!(v.SUE_INTENT||v.SUE_FILED);};
const res0=nvResults;nvResults=async function(q){if(!SUE_RE.test(String(q))||nvStory(q)||!siteOpen())return res0.apply(this,arguments);
 const r=await res0.apply(this,arguments);if(nvTab!=='all')return r;const body=S.querySelector('.nv-rbody');
 if(body&&!body.querySelector('.nv-site'))body.insertAdjacentHTML('afterbegin',`<h2 class="nv-sec">사이트</h2>${B('ecfs-go',`<small>ecfs.scourt.go.kr</small><b>대한민국 법원 전자소송</b><span>소장 등 소송 서류를 인터넷으로 제출하고, 사건 진행 상황과 기록을 확인할 수 있습니다.</span>`,'data-id="home" class="nv-site"')}`);return r;};
/* ── actions */
extraActions['ecfs-go']=k=>{if(S.querySelector('.ec2 #ec-kind'))readForm();if(k==='ev'){appendMode=false;}go(k);};
extraActions['ecfs-auth']=v=>auth(v);
extraActions['ecfs-next-ev']=()=>{readForm();const err=$('#ec-err');
 if(!draft||!draft.claims.some(Boolean)){if(err)err.textContent=tr('청구 취지를 하나 이상 선택해 주세요.');return;}
 if(!String(draft.text||'').trim()){if(err)err.textContent=tr('청구 원인을 입력해 주세요.');return;}
 appendMode=false;go('ev');};
extraActions['ecfs-pick']=id=>{const i=picked.indexOf(id);i>=0?picked.splice(i,1):picked.push(id);
 const grid=S.querySelector('.ec-pics');if(!grid){const sc=S.querySelector('.nv-scroll')?.scrollTop||0;evidence();const n=S.querySelector('.nv-scroll');if(n)n.scrollTop=sc;return;}
 const done=appendMode?(sv().SUE_ITEMS||[]):[],all=[...done,...picked.filter(x=>!done.includes(x))];
 grid.querySelectorAll('.ec-pic').forEach(b=>{const n=all.indexOf(b.dataset.id)+1;b.classList.toggle('on',n>0);const c=b.querySelector(':scope>i');if(c)c.textContent=n||'';});
 const l=S.querySelector('.ec-evlist');if(l)l.innerHTML=evList(all);const c=S.querySelector('.ec-evcnt');if(c)c.textContent=cnt(all.length);
 S.querySelectorAll('[data-a="ecfs-append-send"],[data-a="ecfs-go"][data-id="fees"]').forEach(b=>b.disabled=!picked.length);
 try{if(typeof I18N!=='undefined'&&I18N.locale!=='ko'&&I18N.apply)I18N.apply(S);}catch(e){}};
extraActions['ecfs-submit']=()=>{const s=sv();if(!picked.length)return;if(s.SUE_FILED){const add=picked.filter(id=>!(s.SUE_ITEMS||[]).includes(id));if(add.length){s.SUE_ITEMS=[...(s.SUE_ITEMS||[]),...add];s.SUE_SCORE=score(s.SUE_ITEMS);s.SUE_APPENDED=Date.now();save();}picked=[];go('cases');return;}s.SUE_FILED=Date.now();s.SUE_FILED_CLOCK=typeof stMinutes==='function'?stMinutes():null;s.SUE_KIND=draft?.kind||'손해배상(기)';s.SUE_ITEMS=picked.slice();s.SUE_SCORE=score(s.SUE_ITEMS);
 s.SUE_CASE=s.SUE_CASE||`2026가단${5000000+Math.floor(Math.random()*90000)+10000}`;s.SUE_CLAIMS=(draft?.claims||[]).slice();save();page(`<div class="ec-card ec-wait"><i></i><b>납부 확인 중입니다.</b></div>`);setTimeout(()=>{if(S.querySelector('.ec2'))go('done');},1300);};
extraActions['ecfs-append']=()=>{appendMode=true;picked=[];go('ev');};
extraActions['ecfs-append-send']=()=>{const s=sv();const add=picked.filter(id=>!(s.SUE_ITEMS||[]).includes(id));if(!add.length)return;s.SUE_ITEMS=[...(s.SUE_ITEMS||[]),...add];s.SUE_SCORE=score(s.SUE_ITEMS);s.SUE_APPENDED=Date.now();save();appendMode=false;picked=[];go('cases');};
window.ecfsScore=score;window.ecfsClassify=classify;
/* ── 카카오톡 간편인증: the request arrives as a message from 카카오톡 지갑 (카카오 인증서). 인증하기 there signs it, and back on the
   전자소송 page 인증 완료 logs in. The thread stays in the chat list. */
const WALLET_ICON='<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="12" fill="#ffe600"/><path d="M11 15.5h18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z" fill="#191919"/><path d="M12 15.5l12-4.5 1.5 4.5" fill="none" stroke="#191919" stroke-width="2" stroke-linejoin="round"/><circle cx="26" cy="22" r="1.8" fill="#ffe600"/></svg>';
const kaReq=()=>sv().ECFS_KAKAO_REQ||sv().ECFS_KAKAO_LAST;
const kaTime=()=>{const r=kaReq(),m=r?.clock;return m!=null&&typeof stLabel==='function'?stLabel(m):'';};
function walletChat(){const r=kaReq();if(!r)return;const done=!!sv().ECFS_KAKAO_SIGNED;closeOverlay?.();current='ordinary-chat';
 render(`<div class="app-page chat-page ec-wallet-page">${toolbar(tr('카카오톡 지갑'),'chat-back')}<div class="content chat-scroll" id="chat-scroll">
 <div class="date-pill">${typeof stDatePill==='function'?stDatePill(ST().day||0):''}</div>
 <div class="msg"><span class="avatar sm ec-wallet-av">${WALLET_ICON}</span><div class="message-col"><p class="sender">${esc(tr('카카오톡 지갑'))}</p><div class="balloon-wrap"><div class="ec-ka-card">
  <div class="ec-ka-top"><b>${esc(tr('카카오 인증서'))}</b></div><div class="ec-ka-body"><h4>${esc(tr('전자서명 요청'))}</h4>
  <p><span>${esc(tr('요청 기관'))}</span><b>${esc(tr('대한민국 법원 전자소송'))}</b></p><p><span>${esc(tr('요청 내용'))}</span><b>${esc(tr('본인 확인 (로그인)'))}</b></p><p><span>${esc(tr('요청 일시'))}</span><b>${esc(kaTime())}</b></p>
  <small>${esc(tr('본인이 요청하지 않았다면 인증하지 마세요.'))}</small></div>
  ${done?`<div class="ec-ka-done">${esc(tr('인증 완료'))}</div>`:B('ecfs-ka-sign','인증하기','class="ec-ka-btn"')}</div><span class="msg-time">${esc(kaTime())}</span></div></div></div></div></div>`);
 const sc=$('#chat-scroll');if(sc)sc.scrollTop=sc.scrollHeight;}
extraActions['ecfs-wallet']=walletChat;
extraActions['ecfs-ka-sign']=()=>{const s=sv();if(!s.ECFS_KAKAO_REQ||s.ECFS_KAKAO_SIGNED)return walletChat();
 /* the signing itself: a short check, then done */
 const b=S.querySelector('.ec-ka-btn');if(b){b.disabled=true;b.textContent=tr('인증 중…');}
 setTimeout(()=>{s.ECFS_KAKAO_SIGNED=Date.now();s.ECFS_KAKAO_LAST=s.ECFS_KAKAO_REQ;save();walletChat();
  const t=document.createElement('div');t.className='ec-ka-toast';t.textContent=tr('인증이 완료되었습니다. 요청한 화면으로 돌아가 주세요.');S.querySelector('.chat-page')?.append(t);setTimeout(()=>t.remove(),2600);},1100);};
/* the thread in the chat list: on top while the request waits, then where its time puts it */
if(typeof chatRows==='function'){const rows0=chatRows;chatRows=function(){const h=rows0.apply(this,arguments);if(!kaReq())return h;const un=!sv().ECFS_KAKAO_SIGNED;
 const row=B('ecfs-wallet',`<span class="avatar ec-wallet-av">${WALLET_ICON}</span><span class="chat-copy"><strong>${esc(tr('카카오톡 지갑'))}</strong><p>${esc(tr('[카카오 인증서] 전자서명 요청이 도착했습니다.'))}</p></span><span class="chat-right">${esc(kaTime())}${un?'<span class="unread">1</span>':''}</span>`,'class="chat-row"');return row+h;};}
/* tapping the notification opens that thread (not just KakaoTalk) */
{let openWallet=false;const fb0=floodBanner;floodBanner=function(){const r=fb0.apply(this,arguments);const el=document.getElementById('flood-banner');if(el){delete el.dataset.ecfsWallet;if(!el.dataset.ecfsHook){el.dataset.ecfsHook='1';el.addEventListener('click',()=>{openWallet=el.dataset.ecfsWallet==='1';},true);}}return r;};
 const kr0=extraRoutes.kakao;extraRoutes.kakao=function(){const r=kr0?kr0.apply(this,arguments):undefined;if(openWallet){openWallet=false;setTimeout(walletChat,60);}return r;};}
{const css=document.createElement('style');css.textContent=`.ec-wallet-av{background:none!important;overflow:hidden}.ec-wallet-av svg{width:100%!important;height:100%!important}
.ec-ka-card{width:236px;background:#fff;color:#191919;border-radius:14px;overflow:hidden;font-family:-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif}
.ec-ka-top{background:#ffe600;padding:10px 14px;font-size:13px}.ec-ka-body{padding:12px 14px 6px}.ec-ka-body h4{margin:0 0 10px;font-size:16px}
.ec-ka-body p{display:flex;justify-content:space-between;gap:10px;margin:0 0 6px;font-size:12.5px}.ec-ka-body p span{color:#888;flex-shrink:0}.ec-ka-body p b{text-align:right;font-weight:600}
.ec-ka-body small{display:block;color:#999;font-size:11.5px;margin:8px 0 4px}
.ec-ka-btn{display:block;width:calc(100% - 28px);margin:6px 14px 14px;height:42px;border:0;border-radius:10px;background:#191919;color:#fff;font-size:14.5px;font-weight:700;text-align:center}
.ec-ka-btn:disabled{opacity:.6}.ec-ka-done{margin:6px 14px 14px;height:42px;border-radius:10px;background:#f2f2f2;color:#888;font-size:14px;font-weight:600;display:grid;place-items:center}
.ec-ka-toast{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);z-index:9;width:76%;background:rgba(25,25,25,.9);color:#fff;border-radius:14px;padding:14px 16px;text-align:center;font-size:14px;line-height:1.45;pointer-events:none}`;document.head.append(css);}
if(typeof I18N!=='undefined'){const T=[['카카오톡 지갑','カカオトーク ウォレット','KakaoTalk钱包','KakaoTalk Wallet'],['카카오 인증서','カカオ認証書','Kakao认证书','Kakao Certificate'],['전자서명 요청','電子署名のリクエスト','电子签名请求','Signature request'],
 ['요청 기관','要請機関','请求机构','Requested by'],['대한민국 법원 전자소송','大韓民国 法院 電子訴訟','大韩民国法院电子诉讼','Courts of Korea e-Filing'],['요청 내용','要請内容','请求内容','Purpose'],['본인 확인 (로그인)','本人確認（ログイン）','身份验证（登录）','Identity check (sign-in)'],['요청 일시','要請日時','请求时间','Requested at'],
 ['본인이 요청하지 않았다면 인증하지 마세요.','ご自身で要請していない場合は認証しないでください。','如果不是本人请求，请不要认证。','If you didn’t request this, don’t sign it.'],['인증하기','認証する','认证','Sign'],['인증 중…','認証中…','认证中…','Signing…'],['인증 완료','認証完了','认证完成','Signed'],
 ['인증이 완료되었습니다. 요청한 화면으로 돌아가 주세요.','認証が完了しました。リクエストした画面に戻ってください。','认证已完成。请返回发起请求的页面。','Signed. Go back to the page that asked for it.'],['[카카오 인증서] 전자서명 요청이 도착했습니다.','[カカオ認証書] 電子署名のリクエストが届きました。','[Kakao认证书] 收到电子签名请求。','[Kakao Certificate] A signature request has arrived.'],
 ['카카오톡으로 인증 요청을 보냈습니다.','カカオトークに認証リクエストを送りました。','已向KakaoTalk发送认证请求。','We sent a sign-in request to KakaoTalk.'],['카카오톡에서 인증을 완료한 뒤 아래 버튼을 눌러 주세요.','カカオトークで認証を完了してから、下のボタンを押してください。','在KakaoTalk完成认证后，请点击下方按钮。','Sign it in KakaoTalk, then tap the button below.'],
 ['카카오톡에서 인증을 먼저 완료해 주세요.','先にカカオトークで認証を完了してください。','请先在KakaoTalk完成认证。','Please sign it in KakaoTalk first.'],['청구 원인을 입력해 주세요.','請求の原因を入力してください。','请输入请求原因。','Please write the cause of action.'],['청구 취지를 하나 이상 선택해 주세요.','請求の趣旨を一つ以上選んでください。','请至少选择一项请求事项。','Choose at least one claim.']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}
})();
