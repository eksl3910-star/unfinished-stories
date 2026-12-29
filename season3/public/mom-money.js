

(()=>{if(!window.TUS_LAB)return;
const MONEY=/배\s*고파|배\s*고프|배\s*고퍼|배고픔|돈\s*(좀\s*)?(줘|주세요|보내)|용돈/;
const won=n=>Number(n).toLocaleString('ko-KR')+'원';
const S0=()=>{const m=state.mom2||(state.mom2={sms:null,pay:[],last:-1});if(!Array.isArray(m.pay))m.pay=[];if(!Array.isArray(m.sent))m.sent=[];

 if(!Array.isArray(m.sms))m.sms=(state.smsLog?.mom||[]).map(t=>({me:true,t}));return m;};
const kpay=window.kpay={get:()=>Number(state.kpayBalance)||0,spend(n){if(kpay.get()<n)return false;state.kpayBalance=kpay.get()-n;save();return true;},add(n){state.kpayBalance=kpay.get()+n;save();}};
const day=()=>{try{return ST().day||0;}catch(e){return 0;}};
const nowMin=()=>{try{const m=stMinutes();if(m!=null)return m;}catch(e){}const d=new Date();return d.getHours()*60+d.getMinutes();};
const label=m=>typeof stLabel==='function'?stLabel(m):`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;
const tr=k=>{try{return I18N.t(k);}catch(e){return k;}};
const CHAT=['응 딸','대사 439','대사 440','대사 441','대사 442','대사 443','대사 444','대사 445'];
let typing=0;
function mirror(){const m=S0();state.smsLog=state.smsLog||{};state.smsLog.mom=m.sms.map(x=>x.t);}
function momSay(lines,then){const m=S0();clearTimeout(typing);let i=0;const step=()=>{m.sms.push({me:false,t:lines[i]});mirror();save();
  if(current==='sms'&&S.querySelector('#sms-content[data-mom]'))drawSms();else if(typeof floodBanner==='function'&&i===lines.length-1)floodBanner('messages','엄마',lines[i]);
  i++;if(i<lines.length)typing=setTimeout(step,1300);else if(then)typing=setTimeout(then,900);};typing=setTimeout(step,2200);}
function onText(t){const m=S0(),d=day();if(!MONEY.test(t.replace(/\s+/g,' '))){const prev=m.sms.filter(x=>!x.me).at(-1)?.t;const pool=CHAT.filter(x=>x!==prev);momSay([pool[Math.floor(Math.random()*pool.length)]]);return;}
 const today=m.pay.filter(p=>p.day===d).length;
 if(today>=2)return momSay(['대사 446','대사 447']);
 const amt=today?50000:100000;
 momSay(today?['대사 448','대사 449']:['대사 450','대사 451','대사 452'],()=>{
  m.pay.push({id:'p'+Date.now(),amt,day:d,min:nowMin(),got:false,note:today?'대사 453':'대사 454'});save();
  if(typeof floodBanner==='function')floodBanner('kakao','엄마',tr('대사 455')+' '+won(amt));
  if(current==='ordinary-chat'&&S.querySelector('.mom-pay-host'))extraActions['mom-chat']();});}

function drawSms(){const c=$('#sms-content');if(!c)return;c.dataset.mom='1';const m=S0();
 c.querySelectorAll('.sms-balloon.mine,.sms-balloon.mom-reply').forEach(n=>n.remove());
 c.insertAdjacentHTML('beforeend',m.sms.map(x=>`<div class="sms-balloon ${x.me?'mine':'mom-reply'}">${esc(x.t)}</div>`).join(''));c.scrollTop=99999;}
const smsBase=extraActions.sms;extraActions.sms=id=>{smsBase(id);if(id!=='mom')return;drawSms();const f=$('#sms-form');if(!f)return;const f2=f.cloneNode(true);f.replaceWith(f2);
 f2.addEventListener('submit',e=>{e.preventDefault();const inp=$('#sms-input'),t=inp.value.trim();if(!t)return;S0().sms.push({me:true,t});mirror();save();inp.value='';drawSms();onText(t);});};

const card=p=>`<div class="msg mom-pay-row"><span style="width:35px;flex-shrink:0"></span><div class="message-col"><div class="balloon-wrap"><div class="kp-card ${p.got?'got':''}"><div class="kp-top"><i class="kp-logo">pay</i><span>${p.got?'대사 456':'송금'}</span></div><b>${won(p.amt)}</b><small>${esc(p.note)}</small>${p.got?'':B('mom-pay-get','받기',`data-id="${p.id}" class="kp-get"`)}</div><span class="msg-time">${label(p.min)}</span></div></div></div>`;

const sentCard=p=>`<div class="msg me mom-pay-row"><div class="message-col"><div class="balloon-wrap"><div class="kp-card ${p.lines.length?'got':''}"><div class="kp-top"><i class="kp-logo">pay</i><span>${p.lines.length?'대사 456':'송금'}</span></div><b>${won(p.amt)}</b><small>엄마에게</small></div><span class="msg-time">${label(p.min)}</span></div></div></div>`;
const momLines=lines=>lines.map((t,i)=>`<div class="msg">${i?'<span style="width:35px;flex-shrink:0"></span>':avatar('me','sm')}<div class="message-col">${i?'':'<p class="sender">엄마</p>'}<div class="balloon-wrap"><div class="balloon">${esc(t)}</div><span class="msg-time"></span></div></div></div>`).join('');
const chatBase=extraActions['mom-chat'];extraActions['mom-chat']=function(){chatBase.apply(this,arguments);const sc=S.querySelector('.chat-scroll');if(!sc)return;sc.classList.add('mom-pay-host');const m=S0();
 const items=[...m.pay.map(p=>({p,in:true})),...m.sent.map(p=>({p,in:false}))].sort((a,b)=>a.p.day-b.p.day||a.p.min-b.p.min||(a.p.at||0)-(b.p.at||0));if(!items.length)return;
 let last=null,html='';for(const {p,in:inc} of items){if(p.day!==last){html+=`<div class="date-pill">${stDatePill(p.day)}</div>`;last=p.day;}
  html+=inc?momLines([p.amt>=100000?'대사 457':'대사 458'])+card(p):sentCard(p)+momLines(p.lines);}
 sc.insertAdjacentHTML('beforeend',html);sc.scrollTop=sc.scrollHeight;};

let amt=0;
const sendTo=()=>{current='kpay-send';amt=0;render(`<div class="app-page kps-page">${toolbar('송금','kakao-tab')}<div class="content"><p class="kps-h">대사 459</p><p class="kps-sub">친구</p>${B('kps-pick',`${avatar('me')}<span>엄마</span>`,'class="kps-row"')}</div></div>`,'white');};
const keypad=()=>{const bal=kpay.get(),over=amt>bal,ok=amt>0&&!over;
 render(`<div class="app-page kps-page">${toolbar('송금','kps-back')}<div class="content kps-amt-wrap"><div class="kps-to">${avatar('me','sm')}<b>엄마</b><span>님에게</span></div>
 <div class="kps-amt ${amt?'':'zero'} ${over?'over':''}">${amt?won(amt):'대사 460'}</div><p class="kps-bal">${over?'잔액이 부족해요':`<span>카카오페이머니</span> ${won(bal)}`}</p>
 <div class="kps-chips">${[[10000,'+1만'],[50000,'+5만'],[100000,'+10만'],[1000000,'+100만']].map(([v,t])=>B('kps-add',t,`data-id="${v}"`)).join('')}${B('kps-add','전액','data-id="all"')}</div>
 <div class="kps-pad">${['1','2','3','4','5','6','7','8','9','00','0','del'].map(k=>B('kps-key',k==='del'?'⌫':k,`data-id="${k}"`)).join('')}</div>
 ${B('kps-send','보내기',`class="kps-go" ${ok?'':'disabled'}`)}</div></div>`,'white');};
const MAX=999999999;
extraActions['kakao-pay-action']=(base=>id=>{if(id!=='transfer')return base(id);if(kpay.get()<=0)return base(id);sendTo();})(extraActions['kakao-pay-action']);
extraActions['kps-pick']=keypad;extraActions['kps-back']=sendTo;
extraActions['kps-add']=v=>{amt=v==='all'?kpay.get():Math.min(MAX,amt+Number(v));keypad();};
extraActions['kps-key']=k=>{amt=k==='del'?Math.floor(amt/10):Math.min(MAX,Number(String(amt||'')+k)||0);keypad();};
extraActions['kps-send']=()=>{if(!(amt>0)||!kpay.spend(amt))return keypad();const m=S0(),p={id:'s'+Date.now(),amt,day:day(),min:nowMin(),at:Date.now(),lines:[]};p.ans=answer(p);m.sent.push(p);save();
 render(`<div class="app-page kps-page"><div class="content kps-done"><i class="kps-check">✓</i><b>엄마님에게</b><strong>${won(p.amt)}</strong><span>보냈어요</span>${B('mom-chat','확인','class="kps-go"')}</div></div>`,'white');reply(p);};

const pick=a=>a[Math.floor(Math.random()*a.length)];
function answer(p){const m=S0(),today=m.sent.filter(x=>x.day===p.day&&x.id!==p.id).length,big=m.sent.filter(x=>x.amt>=1000000&&x.id!==p.id).length,sv=(()=>{try{return SV();}catch(e){return {};}})();
 if(today>=3)return pick([['대사 461','대사 462'],['대사 463','대사 464']]);
 if(today===2)return pick([['또?','대사 465','대사 466'],['대사 467','대사 468']]);
 if(p.amt>=1000000&&!big){const head=p.amt>=10000000?['딸','대사 469']:['딸?','대사 470'];
  if(sv.SUE_PAID)return [...head,'대사 471','대사 472','대사 473','대사 474','대사 475','대사 476','대사 477'];
  return [...head,'대사 478','대사 479','대사 480','대사 481'];}
 if(p.amt>=1000000)return pick([['대사 482','대사 483','대사 484'],['대사 485','대사 486']]);
 if(p.amt>=100000)return pick([['대사 487','대사 488','대사 489'],['대사 490','대사 491'],['대사 492','대사 493']]);
 if(p.amt>=10000)return pick([['대사 494','대사 495'],['대사 496','대사 497']]);
 return pick([['대사 498','대사 499'],['대사 500','대사 501']]);}
function reply(p){const lines=p.ans||(p.ans=answer(p));let i=p.lines.length;if(i>=lines.length)return;const step=()=>{p.lines.push(lines[i]);save();
  if(current==='ordinary-chat'&&S.querySelector('.mom-pay-host'))extraActions['mom-chat']();else if(typeof floodBanner==='function')floodBanner('kakao','엄마',lines[i]);
  i++;if(i<lines.length)setTimeout(step,1500+Math.min(2500,lines[i].length*90));};setTimeout(step,4000);}

setTimeout(()=>{try{for(const p of S0().sent)reply(p);}catch(e){}},3000);
extraActions['mom-pay-get']=id=>{const p=S0().pay.find(x=>x.id===id);if(!p||p.got)return;p.got=true;kpay.add(p.amt);extraActions['mom-chat']();
 const t=document.createElement('div');t.className='kp-toast';t.innerHTML=`<b>${esc(tr('대사 421'))}</b><span>${won(p.amt)} ${esc(tr('대사 456'))}</span><small>${esc(tr('잔액'))} ${won(kpay.get())}</small>`;S.querySelector('.chat-page')?.append(t);setTimeout(()=>t.remove(),2200);};
if(typeof chatRows==='function'){const rows0=chatRows;chatRows=function(){let h=rows0.apply(this,arguments);const m=S0(),p=[...m.pay,...m.sent].sort((a,b)=>a.day-b.day||a.min-b.min||(a.at||0)-(b.at||0)).at(-1);if(!p)return h;
 const mine=Array.isArray(p.lines),text=mine?(p.lines.at(-1)||'대사 455'):(p.got?'대사 457':'대사 455'),dot=!mine&&!p.got;
 return h.replace(/<button data-a="mom-chat"[^>]*>[\s\S]*?<\/button>/,()=>B('mom-chat',`${avatar('me')}<span class="chat-copy"><strong>엄마</strong><p>${esc(text)}</p></span><span class="chat-right">${esc(p.day===day()?label(p.min):stTimeLabel({day:p.day,past:true}))}${dot?'<span class="unread">1</span>':''}</span>`,'class="chat-row"'));};}

const css=document.createElement('style');css.textContent=`.sms-balloon.mom-reply{background:#e9e9eb;color:#000}
.kp-card{width:212px;border-radius:14px;overflow:hidden;background:#ffeb00;color:#191919;padding:12px 14px 0;font-size:13px}.kp-card.got{background:#fff6a8}
.kp-top{display:flex;align-items:center;gap:6px;font-weight:600}.kp-logo{font-style:normal;background:#191919;color:#ffeb00;font:800 10px/1 -apple-system,sans-serif;border-radius:5px;padding:3px 4px}
.kp-card b{display:block;font-size:20px;margin:10px 0 2px}.kp-card small{display:block;color:#5c5300;margin-bottom:12px}.kp-card.got small{margin-bottom:14px}
.kp-get{display:block;width:calc(100% + 28px);margin:0 -14px;height:42px;border:0;border-top:1px solid rgba(0,0,0,.08);background:#fff;color:#191919;font-weight:700;font-size:14px}
.kp-toast{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);z-index:9;background:rgba(25,25,25,.9);color:#fff;border-radius:16px;padding:16px 22px;text-align:center;display:grid;gap:4px;min-width:200px;animation:kp-in 2.2s ease forwards;pointer-events:none}
.kp-toast b{color:#ffeb00;font-size:13px}.kp-toast span{font-size:17px;font-weight:700}.kp-toast small{color:#bbb;font-size:12px}

.kps-page{background:#fff;color:#191919}.kps-page .content{padding:8px 20px 24px}.kps-h{font-size:22px;font-weight:700;margin:14px 0 22px}.kps-sub{font-size:13px;color:#8a8a8e;margin:0 0 6px}
.kps-row{display:flex;align-items:center;gap:12px;width:100%;padding:10px 0;background:none;border:0;font-size:16px;color:#191919;text-align:left}
.kps-amt-wrap{display:flex;flex-direction:column;min-height:calc(100% - 8px)}.kps-to{display:flex;align-items:center;gap:8px;margin:18px 0 6px;font-size:15px}.kps-to span{color:#8a8a8e}
.kps-amt{font-size:32px;font-weight:700;margin:14px 0 6px;word-break:break-all}.kps-amt.zero{color:#c7c7cc;font-size:26px}.kps-amt.over{color:#e5484d}.kps-bal{font-size:13px;color:#8a8a8e;margin:0 0 18px}
.kps-chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:auto}.kps-chips button{border:1px solid #e5e5ea;background:#fff;border-radius:999px;padding:7px 12px;font-size:13px;color:#191919}
.kps-pad{display:grid;grid-template-columns:repeat(3,1fr);margin:18px 0 10px}.kps-pad button{height:54px;border:0;background:none;font-size:22px;font-weight:500;color:#191919}
.kps-go{display:block;width:100%;height:52px;border:0;border-radius:12px;background:#ffeb00;color:#191919;font-size:16px;font-weight:700}.kps-go:disabled{background:#f2f2f7;color:#c7c7cc}
.kps-done{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:100%;text-align:center}.kps-done b{font-size:17px;font-weight:600;margin-top:14px}.kps-done strong{font-size:30px}.kps-done span{font-size:17px;color:#3a3a3c;margin-bottom:40px}
.kps-check{font-style:normal;width:64px;height:64px;border-radius:50%;background:#ffeb00;display:grid;place-items:center;font-size:30px;font-weight:700}
.msg.me .kp-card{background:#ffeb00}.msg.me .kp-card.got{background:#fff6a8}
@keyframes kp-in{0%{opacity:0;transform:translate(-50%,-44%)}10%,85%{opacity:1;transform:translate(-50%,-50%)}100%{opacity:0}}`;document.head.append(css);
if(typeof I18N!=='undefined'){const T=[["대사 459","대사 502","대사 503","대사 504"],["친구","友だち","好友","Friends"],["대사 505","さんへ","收","to"],["대사 460","대사 506","대사 507","How much?"],["잔액이 부족해요","대사 432","대사 433","Not enough balance"],["대사 508","대사 509","KakaoPay零钱","KakaoPay Money"],["전액","全額","全部","All"],["대사 510","送る","转账","Send"],["대사 511","대사 512","给妈妈","To Mom"],["대사 513","대사 514","대사 515","To Mom"],["대사 516","대사 517","대사 518","Sent"],["확인","確認","确定","OK"],["+1만","+1万","+1万","+10,000"],["+5만","+5万","+5万","+50,000"],["+10만","+10万","+10万","+100,000"],["+100만","+100万","+100万","+1,000,000"],["대사 461","대사 519","대사 520","Okay, that’s really enough!"],["대사 462","대사 521","대사 522","대사 523"],["대사 463","대사 524","대사 525","대사 526"],["대사 464","대사 527","대사 528","No more today, haha"],["또?","また？","又转？","Again?"],["대사 465","대사 529","대사 530","대사 531"],["대사 466","대사 532","대사 533","대사 534"],["대사 467","대사 535","대사 536","Wait, what’s the occasion?"],["대사 468","대사 537","대사 538","대사 539"],["딸","ねえ","闺女","Sweetie"],["대사 469","대사 540","대사 541","대사 542"],["딸?","娘？","闺女？","Sweetie?"],["대사 470","대사 543","대사 544","What is this money?"],["대사 471","대사 545","대사 546","Is it that lawsuit…"],["대사 472","대사 547","赢了吗？","Did you win?"],["대사 473","대사 548","대사 549","대사 550"],["대사 474","대사 551","대사 552","I’ll take this"],["대사 475","대사 553","대사 554","대사 555"],["대사 476","대사 556","대사 557","대사 558"],["대사 477","대사 559","대사 560","What a devoted daughter"],["대사 478","대사 561","대사 562","Nothing’s wrong, right?"],["대사 479","대사 563","대사 564","대사 565"],["대사 480","대사 566","대사 567","…Thank you, though"],["대사 481","대사 568","대사 569","대사 570"],["대사 482","대사 571","대사 572","Another big sum…"],["대사 483","대사 573","대사 574","대사 575"],["대사 484","대사 576","대사 577","대사 578"],["대사 485","대사 579","대사 580","대사 581"],["대사 486","대사 582","대사 583","대사 584"],["대사 487","대사 585","대사 586","Oh my, what’s this?"],["대사 488","대사 587","대사 588","Thank you, sweetie"],["대사 489","대사 589","대사 590","대사 591"],["대사 490","대사 592","대사 593","대사 594"],["대사 491","대사 595","대사 596","대사 597"],["대사 492","대사 598","대사 599","I’m fine, you know…"],["대사 493","대사 600","대사 601","대사 602"],["대사 494","대사 603","대사 604","Lol what is this"],["대사 495","대사 605","대사 606","대사 607"],["대사 496","대사 608","대사 609","대사 610"],["대사 497","대사 611","대사 612","대사 613"],["대사 498","대사 614","대사 615","What is this lol"],["대사 499","대사 616","대사 617","You’re joking, right?"],["대사 500","대사 618","대사 619","대사 620"],["대사 501","대사 621","대사 622","Lol thanks"],['엄마','대사 623','妈妈','Mom'],['응 딸','うん、娘','嗯，闺女','Yes, sweetie'],['대사 439','대사 624','대사 625','Have you eaten?'],['대사 440','대사 626','知道啦~','Okay~'],
 ['대사 441','대사 627','대사 628','Mom’s out grocery shopping'],['대사 442','대사 629','대사 630','Okay, don’t push yourself'],['대사 443','대사 631','대사 632','대사 633'],
 ['대사 444','대사 634','대사 635','Haha, got it'],['대사 445','대사 636','대사 637','Mom misses you too'],['대사 446','대사 638','대사 639','That’s it for today!'],
 ['대사 447','대사 640','대사 641','대사 642'],
 ['대사 448','대사 643','대사 644','대사 645'],['대사 449','대사 646','대사 647','대사 648'],
 ['대사 450','대사 649','대사 650','대사 651'],['대사 451','대사 652','대사 653','대사 654'],['대사 452','대사 655','看看KakaoTalk','Check KakaoTalk'],
 ['대사 455','대사 656','KakaoPay转账','KakaoPay transfer'],['송금','送金','转账','Transfer'],['받기','대사 657','领取','Receive'],['대사 456','대사 658','已领取','Received'],['대사 421','대사 509','KakaoPay零钱','KakaoPay Money'],['잔액','残高','余额','Balance'],
 ['대사 454','대사 659','대사 660','Buy yourself a meal'],['대사 453','대사 661','省着花','Spend it wisely'],['대사 457','대사 662','대사 663','Get yourself something tasty'],['대사 458','대사 664','대사 665','대사 666']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}
})();
