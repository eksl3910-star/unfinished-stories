

(()=>{

const CLOSERS=[
 ['DH-102~0',0,[['대사 2239',[]],['대사 4618',['대사 4619','대사 4620']]]],
 ['DH-102~1',0,[['대사 4621',[]],['대사 4622',['대사 4623','대사 4624']]]],
 ['DH-102~2',0,[['대사 501',[]],['대사 4625',['대사 1008']]]],
 ['DH-102',3,[['대사 4626',[]],['대사 4627',['대사 4628']]]],
 ['DH-102~4',0,[['대사 4629',['ㅇㅋ 콜']],['대사 4630',[]]]],
 ['SY-104',0,[['대사 4631',['대사 4632']],['대사 2579',[]]]],
 ['SY-104',2,[['대사 4633',['대사 4634']],['대사 4635',[]]]],
 ['SY-104',3,[['대사 4636',['대사 4637']],['됐어',[]]]],
 ['KY-102~0',0,[['대사 4638',['대사 4639']],['대사 4640',[]]]],
 ['KY-102~0',1,[['대사 4641',['대사 4642']],['대사 4643',[]]]],
 ['KY-102~1',0,[['대사 4644',['대사 4645']],['ㅇㅇ',[]]]],
 ['KY-102~1',1,[['대사 4646',[]],['대사 4647',['대사 4648']]]],
 ['KY-102~2',0,[['대사 4649',['대사 4650']],['ㅎㅎ',[]]]],
 ['KY-102~3',0,[['대사 4651',['대사 4652']],['대사 4653',[]]]],
 ['KY-102~3',1,[['대사 4654',['ㅋㅋㅋㅋ 꺼져']],['ㅋㅋㅋ 미안',[]]]],
 ['KY-102~4',0,[['대사 4655',['대사 4656']],['ㅋㅋ 몰라',[]]]],
 ['YJ-103',0,[['대사 2476',['대사 4657']],['대사 4658',[]]]],
 ['YJ-103',2,[['대사 4659',[]],['대사 4660',['뭘']]]],
 ['YJ-103',3,[['대사 4661',['응']],['대사 797',[]]]],
 ['YJ-103',4,[['대사 2579',[]],['대사 4662',['알아','대사 4663']]]]];
for(const [sid,i,opts] of CLOSERS){const n=STORY_NODES[sid],c=n?.choices?.[i];if(!c||c.next)continue;const id=sid+'~c'+i;
 STORY_NODES[id]={conv:n.conv,lines:[],small:true,choices:opts.map(([t,r])=>({t,r,fx:{}}))};c.next=id;c.delay=1;}

{const c=STORY_NODES['DH-106']?.choices?.[0];if(c){c.t='그래';c.more=['대사 4664'];c.r=[];}}

{const f0=stFire;stFire=function(ev){if(ev&&ev.id==='d0-notice'){const s=ST(),log=s.log?.sy||[],now=Date.now();
  const pending=typeof stPendingNode==='function'&&stPendingNode('sy'),last=Math.max(0,...log.map(l=>l.showAt||0));
  if(pending||now<last+40000)return;}return f0.apply(this,arguments);};}

if(typeof xDetail==='function'&&typeof xPage==='function'){const d0=xDetail;xDetail=function(id){const r=d0.apply(this,arguments);const b=S.querySelectorAll('.x-related button')[1];if(b){b.dataset.a='x-quotes';b.dataset.id=id;}return r;};
 const quotesOf=id=>{const p=xFind(id),all=xPosts().filter(q=>q.id!==id);let list=all.filter(q=>q.quoteMine===id||q.quote===id);
  if(!list.length&&p){const words=String(p.text).replace(/[#@"“”'‘’.,!?…()\[\]]/g,' ').split(/\s+/).filter(w=>w.length>=2&&/[가-힣A-Za-z]/.test(w)).slice(0,10);list=all.filter(q=>q.by!==p.by&&words.some(w=>String(q.text).includes(w))).slice(0,6);}return list;};
 extraActions['x-quotes']=id=>{const list=quotesOf(id);xPage(`<header class="x-top x-detail-top">${B('x-post',xi('back'),`data-id="${esc(id)}" aria-label="뒤로"`)}<h1>인용</h1><span></span></header><div class="content x-scroll">${list.length?list.map(xRow).join(''):'<div class="x-empty"><b>대사 4665</b></div>'}</div>`,{fab:false,tabbar:false});};}

setInterval(()=>{const s=typeof ST==='function'?ST():null;if(!s?.startedAt||s.ending||s.overnight||s.day!==3||s.ringing)return;
 const a=s.nodes?.['YJ-105']?.answeredAt;if(!a||Date.now()<a+30000)return;const busy=Object.values(s.log||{}).some(l=>l.some(x=>x.showAt>Date.now()));
 if(busy||typeof sdOvernight!=='function')return;sdOvernight();},2000);
})();
