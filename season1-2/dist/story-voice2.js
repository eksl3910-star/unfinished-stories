

const ST_VOICE2={

 'KY-101':{lines:['야','대사 6551',{img:'assets/story/x-tip.webp'},'대사 6552','대사 6553'],c:[
  {t:'대사 5657',m:['대사 6554'],r:['대사 6555','대사 6556',X_TIP_LINK,'대사 6557'],then:[
   {t:'대사 6558',r:['대사 6559','대사 5660','대사 5662'],then:[
    {t:'대사 6560',r:['대사 6561']},
    {t:'대사 5654',r:['대사 6562','대사 6563']}]},
   {t:'대사 5656',r:['대사 1159']}]},
  {t:'대사 6564',r:['대사 5670','대사 5672',X_TIP_LINK],then:[
   {t:'대사 6565',r:['ㅇㅇ 너임','대사 5660','대사 5662']},
   {t:'대사 5668',r:['대사 5664','대사 5666']}]},
  {t:'봤어',m:['대사 5685'],r:['대사 5680','대사 5682','대사 5684'],then:[
   {t:'아직',r:['대사 6566','대사 5674']},
   {t:'대사 5679',r:['읽어','대사 5678']}]}],
  add:[
  {t:'대사 5701',m:['대사 5703'],r:['대사 5695','대사 5697','대사 5699',X_TIP_LINK],fx:{X_LINK_SEEN:true,FRIEND_SUPPORT:1},then:[
   {t:'대사 6567',r:['대사 6568','대사 5687']},
   {t:'대사 5693',r:['대사 5689','대사 5691']}]},
  {t:'대사 6569',r:['ㅇㅋ','대사 5705',X_TIP_LINK,'대사 5707'],fx:{X_LINK_SEEN:true,PLAYER_BOUNDARY:1},cb:'대사 6570'}]},

 'SY-101':{lines:['봤어?','사진','대사 6571','대사 318'],c:[
  {t:'봤어',m:['대사 5800'],r:['대사 5797','대사 5798','대사 6572'],then:[
   {t:'대사 6573',r:['대사 6574','대사 5794'],then:[
    {t:'대사 5791',r:['ㅇㅇ 할게']},
    {t:'대사 5793',r:['대사 5792']}]},
   {t:'대사 5793',r:['대사 5796']}]},
  {t:'대사 5809',r:['그게','대사 5807','대사 5808'],then:[
   {t:'대사 5803',r:['대사 5802']},
   {t:'대사 5806',r:['…','대사 5804','대사 5805']}]},
  {t:'대사 5817',m:['대사 6575'],r:['대사 5815','대사 6332'],then:[
   {t:'대사 5812',r:['…','대사 5810','대사 5811']},
   {t:'대사 6576',r:['대사 5814']}]},
  {t:'대사 6335',m:['대사 6577'],r:['응','대사 5819']}],
  add:[
  {t:'대사 5825',r:['대사 1198','대사 5824'],fx:{SY_TRUST:3},then:[
   {t:'대사 5821',r:['대사 3480']},
   {t:'대사 5823',r:['대사 5822']}]}]},

 'SY-102':{lines:['대사 967','대사 5842','대사 5843','대사 5844'],c:[
  {t:'대사 6339',m:['대사 5830'],r:['아니','대사 5828','대사 6578']},
  {t:'대사 6579',r:['아니','대사 5833','대사 5834']},
  {t:'대사 5837',r:['아니','대사 5836']},
  {t:'대사 5840',r:['대사 938','대사 5838']}]},

 'SY-103':{lines:['대사 5860','대사 5862','대사 5864','대사 5865'],c:[
  {t:'대사 6580',r:['응','대사 5849'],then:[
   {t:'대사 5847',r:['대사 5845']},
   {t:'대사 5848',r:['알아']}]},
  {t:'대사 5852',r:['알아','대사 5851','대사 6581']},
  {t:'대사 6363',m:['대사 5855'],r:['내일','대사 5854']},
  {t:'대사 5856',r:['…','대사 938']}],
  add:[
  {t:'대사 5859',r:['대사 5858','너도'],fx:{SY_TRUST:3},cb:'대사 6582'}]},

 'DH-101':{lines:['야','대사 6583','대사 942','대사 6584'],c:[
  {t:'대사 6369',r:['대사 5536','대사 4148','대사 5539'],then:[
   {t:'왜?',r:['대사 5532','대사 5533']},
   {t:'대사 5535',r:['ㅇㅋ']}]},
  {t:'대사 6585',r:['대사 5546','대사 5548','대사 6586'],then:[
   {t:'대사 6587',r:['ㅇㅇ']},
   {t:'대사 5544',r:['대사 6588','대사 5542']}]},
  {t:'대사 5549',r:['ㅋㅋ 그치','대사 6589','대사 6376','대사 6590']},
  {t:'대사 4768'}],
  add:[
  {t:'대사 5562',r:['대사 6591','대사 6592','대사 5560'],fx:{DH_BOND:3},then:[
   {t:'대사 5554',r:['ㅇㅋ','대사 5553']},
   {t:'대사 5559',r:['대사 5556','대사 5557']}]}]},

 'YJ-101':{lines:['대사 4771','대사 670'],c:[
  {t:'대사 5983',m:['대사 5984'],r:['대사 6593','대사 5980','대사 5981']},
  {t:'대사 797',m:['대사 5991'],r:['대사 6386','대사 5987','대사 5989'],then:[
   {t:'아직',r:['대사 6594','대사 6388']},
   {t:'대사 5985',r:['ㅇㅋ 다행']}]},
  {t:'대사 6595',r:['대사 5993','대사 5995','대사 6596']},
  {t:'대사 5997',r:['응','대사 5996']}],
  add:[
  {t:'대사 6597',m:['대사 6598'],r:['대사 6003','대사 6599'],fx:{YJ_BOND:3,YJ_CALL:true},then:[
   {t:'대사 5999',r:['대사 5998']},
   {t:'대사 6600',r:['대사 6001','대사 6002']}]}]},

 'KY-102':{lines:['대사 6601','대사 5740','대사 5742','대사 6602'],c:[
  {t:'대사 5718'},
  {t:'대사 6398',r:['ㅇㅇ','대사 6603','대사 6604'],then:[
   {t:'대사 6605',r:['대사 5719','대사 6606']},
   {t:'대사 5721',r:['대사 6607','대사 6608']}]},
  {t:'대사 6609',r:['대사 5725','대사 6610'],then:[
   {t:'ㄱㅅ',r:['대사 5723']}]}],
  add:[
  {t:'대사 5733',m:['ㅋㅋ'],r:['대사 5732','대사 6611','대사 6612'],fx:{A_FOUND_SEEN:true,FRIEND_SUPPORT:1},then:[
   {t:'대사 5726',r:['ㅇㅇ 웃어']},
   {t:'대사 5731',r:['대사 5727','대사 5728','대사 5729']}]},
  {t:'대사 5739',r:['대사 6613','대사 6614'],fx:{A_FOUND_SEEN:true,PLAYER_BOUNDARY:1},then:[
   {t:'대사 5737',r:['ㅇㅋ']}]}]},

 'DH-102':{lines:['대사 5578','대사 5580'],c:[
  {t:'대사 5567',r:['대사 5563','대사 5564','대사 5566'],then:[
   {t:'ㄹㅇ',r:['대사 6615']}]},
  {t:'대사 6616',r:['대사 6617','대사 6618'],then:[
   {t:'대사 6619',r:['대사 6620','대사 6621']}]},
  {t:'대사 5569',r:['대사 5568','대사 6411'],then:[
   {t:'대사 6622',r:['대사 6623','대사 6624']}]},
  {t:'대사 5571',r:['ㅇㅋ','대사 6625']}],
  add:[
  {t:'대사 6626',m:['대사 6627'],r:['대사 6628','대사 6629','대사 5577'],fx:{DH_BOND:4},then:[
   {t:'대사 5575',r:['대사 5573','대사 5574']},
   {t:'대사 6630',r:['ㅇㅇ']}]}]},

 'YJ-102':{lines:['대사 6414','대사 6631'],c:[
  {t:'아직',m:['대사 6009'],r:['대사 6007','대사 6008'],then:[
   {t:'대사 6418',r:['대사 6004','대사 6419']},
   {t:'대사 4621',r:['대사 6006']}]},
  {t:'대사 6421',r:['대사 6011','대사 6013']},
  {t:'대사 6632',r:['대사 1274','대사 6014','대사 6016']},
  {t:'대사 6030',m:['대사 6424'],r:['대사 325']}]},

 'SY-104':{lines:['대사 6426','대사 6633'],c:[
  {t:'대사 5869',m:['대사 5870'],r:['아니','대사 6634'],then:[
   {t:'대사 5868',r:['대사 5867']}]},
  {t:'대사 5872',m:['대사 5873'],r:['맞아','대사 5871']},
  {t:'대사 6433',m:['대사 6635'],r:['ㅇㅇ','대사 6636','대사 5874']},
  {t:'대사 5878',r:['응','대사 5876']}]},

 'KY-103':{lines:['대사 5754','대사 5755','대사 5756'],c:[
  {t:'대사 5745',r:['대사 5743','대사 5744']},
  {t:'대사 6442'},
  {t:'대사 5748',r:['대사 5746','대사 5747']}],
  add:[
  {t:'대사 5752',m:['대사 5753'],r:['대사 5749','대사 5750','대사 5751'],fx:{FRIEND_SUPPORT:1}}]},

 'SMS-101':{add:[
  {t:'대사 6637',r:['대사 6638'],fx:{COMPANY_FORMAL_CHANNEL:true,PLAYER_BOUNDARY:1}}]},

 'SY-105':{lines:['대사 5908','대사 5910','대사 5912'],c:[
  {t:'대사 5887',m:['대사 6448'],r:['응','대사 5885'],then:[
   {t:'대사 5883',r:['대사 5880','대사 5881']}]},
  {t:'대사 5889',r:['안 해','대사 4869']},
  {t:'대사 6639',r:['대사 1048','대사 5892']},
  {t:'대사 2615',m:['대사 6640'],r:['…','대사 938','대사 5894']}],
  add:[
  {t:'대사 5904',m:['대사 5906'],r:['대사 5898','대사 5900','대사 5902'],fx:{SY_RESP:3,EVIDENCE:1},then:[
   {t:'보내',r:['대사 5896']},
   {t:'대사 6641',r:['…응','대사 938']}]}]},

 'DH-103':{lines:['야','대사 5596','대사 5598'],c:[
  {t:'대사 5585',r:['대사 6454','대사 5583'],then:[
   {t:'대사 6642',r:['대사 6643','대사 5581']}]},
  {t:'대사 6455',r:['대사 6456','대사 6644']},
  {t:'대사 5589',r:['대사 4885','대사 6645']},
  {t:'대사 5592'}],
  add:[
  {t:'대사 5594',r:['대사 6646','대사 6647','대사 6648'],fx:{DH_BOND:3,INFO_DRAFT_HINT:true}}]},

 'YJ-103':{c:[
  {t:'대사 6022',r:['대사 6018','대사 6019','대사 6021']},
  {},
  {t:'대사 6026',r:['ㅎㅎ','대사 322','대사 6649']},
  {}],
  add:[
  {t:'대사 6033',r:['대사 6650','대사 6031','대사 6651'],fx:{YJ_BOND:3,PRIVATE_RELEASE_WARNING_SEEN:true}}]},

 'DH-104':{c:[
  {t:'대사 5600',r:['대사 4623','대사 6652']},
  {t:'대사 6653',r:['대사 5602','대사 5604']},
  {t:'대사 6654',m:['대사 6655'],r:['대사 6656','대사 6657','대사 5606']},
  {}],
  add:[
  {t:'대사 5615',r:['대사 5610','대사 5612','대사 5613'],fx:{DH_BOND:4},cb:'대사 6658'}]},

 'DH-105':{add:[
  {t:'대사 6659',r:['아직','대사 6660'],fx:{INFO_DRAFT:true,DH_BOND:3}}]},

 'SY-107':{lines:()=>SV().INFO_DRAFT||SV().INFO_DRAFT_HINT?['대사 6661','대사 6662']:['대사 1074','대사 2588'],
  add:[
  {t:'대사 6663',r:['응','대사 5935','대사 5937'],fx:{SY_RESP:3,INFO_DENIAL_PLAN:true,DRAFT_FROM_SY:true}}]},

 'SY-108':{add:[
  {t:'대사 5952',r:['응','대사 5950'],fx:{SY_RESP:6,REQUEST_CORRECTION:true}}]},

 'KY-104':{add:[
  {t:'대사 6664',r:['대사 5766','대사 6665'],fx:{}}]},

 'YJ-105':{c:[
  {t:'대사 930',m:['대사 6666'],r:['대사 6036']},
  {t:'대사 6667',r:['대사 6038','대사 6039']},
  {},
  {t:'대사 6668',r:['전혀','대사 6669']}],
  add:[
  {t:'대사 6670',r:['대사 6043','대사 6671'],fx:{YJ_BOND:5}}]},

 'SMS-102':{add:[
  {t:'대사 6672',r:['대사 6673'],fx:{COMPANY_PRESSURE:3,SET_DEADLINE:true}}]},

 'KY-105':{add:[
  {t:'대사 6674',r:['대사 5784','대사 5786'],fx:{FRIEND_SUPPORT:1}}]},

 'DH-106':{add:[
  {t:'대사 6675',r:['대사 6676','대사 6677','대사 1121'],fx:{DH_BOND:4,DH_FUTURE_OPEN:true}}]},

 'YJ-106':{add:[
  {t:'대사 6678',r:['대사 1198','대사 6679'],fx:{YJ_BOND:5,YJ_FUTURE_OPEN:true}}]},

 'SY-110A':{add:[
  {t:'대사 6680',r:['응','대사 5706'],fx:{PLAYER_BOUNDARY:2}}]},

 'DH-107':{add:[
  {t:'대사 6681',r:['대사 6682','대사 6683','대사 5072'],fx:{DOHUN_DATE_ACCEPTED:true}}]},

 'YJ-107':{add:[
  {t:'대사 6684',r:['ㅎㅎ 역시','대사 6685'],fx:{YOUNGJAE_DATE_ACCEPTED:true}}]}
};
{
 const followUp=(sid,conv,c,then)=>{STORY_NODES[sid]={conv,lines:[],small:true,choices:then.map((y,j)=>{const ch={t:y.t,more:y.m||null,r:y.r||[],fx:{}};if(y.cb)ch.cb=y.cb;if(y.then)followUp(sid+'~'+j,conv,ch,y.then);return ch;})};c.next=sid;c.delay=1;};
 for(const [id,v] of Object.entries(ST_VOICE2)){const n=STORY_NODES[id];if(!n)continue;if(v.lines)n.lines=v.lines;
  v.c?.forEach((x,i)=>{const c=n.choices[i];if(!c||!x)return;if(x.t){c.t=x.t;c.more=x.m||null;}else if(x.m)c.more=x.m;if(x.r)c.r=x.r;if(x.cb)c.cb=x.cb;

   if(x.then&&(!c.next||c.next===id+'~'+i))followUp(id+'~'+i,n.conv,c,x.then);});
  v.add?.forEach(x=>{const c={t:x.t,more:x.m||null,r:x.r||[],fx:x.fx||{}};if(x.cb)c.cb=x.cb;n.choices.push(c);if(x.then)followUp(id+'~'+(n.choices.length-1),n.conv,c,x.then);});}}

document.addEventListener('DOMContentLoaded',()=>{

 let choosing=false;
 const ch0=stChoose;stChoose=function(id,idx){const s=ST(),node=STORY_NODES[id],ch=node?.choices[idx],prev=node&&s.callback?.[node.conv];choosing=true;let r;try{r=ch0.call(this,id,idx);}finally{choosing=false;}
  if(node&&ch&&s.nodes[id]?.choice===idx){s.callback=s.callback||{};if(ch.cb)s.callback[node.conv]=ch.cb;else if(node.small&&prev)s.callback[node.conv]=prev;save();}return r;};
 const dv0=stDeliver;stDeliver=function(id){const s=ST(),node=STORY_NODES[id],prev=node?.small&&s.callback?.[node.conv];const r=dv0.call(this,id);if(prev){s.callback=s.callback||{};s.callback[node.conv]=prev;save();}return r;};

 const FREE={
  sb:{trust:[['대사 6686','대사 6687'],['대사 6688','대사 6689']],dismiss:[['ㅇㅋ','대사 6690'],['ㅇㅇ 쉬어']],angry:[['대사 6691','대사 6692'],['욕해','대사 6693']],scold:[['대사 6694','대사 6695'],['대사 6696','대사 6697']],sigh:[['대사 6698','대사 6699'],['대사 6700','대사 6701']],sad:[['ㅠㅠ','대사 6702'],['대사 6703','대사 6704']],love:[['대사 6705','나도 ㅋㅋ']],sorry:[['대사 6706','대사 6707']],thanks:[['대사 6708'],['대사 6709']],laugh:[['ㅋㅋㅋㅋ','대사 6710'],['대사 6711']],news:[['대사 6712','대사 6713'],['대사 6714','대사 6715']],ask:[['몰라 ㅠ','대사 6716'],['흠','대사 6717']],hi:[['왜 ㅋㅋ'],['ㅇㅇ 안 잠']]},
  sy:{trust:[['응','대사 6718'],['대사 6719','대사 6720']],dismiss:[['대사 1239','대사 6721'],['응','대사 6722']],angry:[['대사 6723','대사 6724'],['응','대사 6725']],scold:[['대사 6726','대사 6727'],['응','대사 6728']],sigh:[['…','대사 6700'],['대사 6701']],sad:[['대사 6729','대사 6730'],['…','대사 6731']],love:[['…나도'],['대사 6732']],sorry:[['대사 4636','대사 6733'],['대사 6734']],thanks:[['대사 6735'],['대사 6736']],laugh:[['ㅋㅋ','대사 6737'],['ㅋㅋ 다행']],news:[['대사 6738','대사 6739'],['대사 6740','대사 6741']],ask:[['대사 6742','대사 6743'],['대사 6744','대사 6745']],hi:[['대사 6746'],['대사 6747']]},
  dh:{trust:[['대사 6748','대사 6749'],['대사 6750','대사 6751']],dismiss:[['ㅇㅋ','대사 6752'],['대사 6753']],angry:[['ㄹㅇ','대사 6754'],['대사 6755','대사 6756']],scold:[['대사 6757'],['대사 6758']],sigh:[['대사 6759','대사 6760'],['대사 6761','대사 6762']],sad:[['야','대사 6763','대사 6764'],['대사 4619','대사 6765']],love:[['?? ㅋㅋ','대사 6766'],['대사 6767','대사 6768']],sorry:[['뭐가 ㅋㅋ','대사 6769'],['대사 6770']],thanks:[['ㅇㅇ','대사 6771'],['대사 6772']],laugh:[['ㅋㅋㅋ','대사 6773'],['ㅋㅋ 뭔데']],news:[['대사 6774','대사 6775'],['대사 6776','대사 6777']],ask:[['음','대사 6778'],['대사 6779']],hi:[['왜'],['ㅇㅇ 안 잠']]},
  yj:{trust:[['응','대사 6780'],['대사 6781','대사 6782']],dismiss:[['대사 325','대사 6783'],['응','대사 6784']],angry:[['대사 6785','대사 6786'],['대사 6787','대사 6788']],scold:[['대사 6789','대사 6790'],['맞아','대사 6791']],sigh:[['대사 6792','대사 6793'],['응','대사 6794']],sad:[['대사 6795','대사 6796'],['대사 6041','대사 6797']],love:[['ㅎㅎ…','대사 6798'],['대사 6799']],sorry:[['대사 2756','대사 6800'],['대사 6501']],thanks:[['대사 6801'],['대사 6802']],laugh:[['ㅎㅎ','대사 6803'],['대사 6804']],news:[['대사 6805','대사 6806'],['대사 6807','대사 6808']],ask:[['음','대사 6809','대사 6810'],['대사 6811']],hi:[['대사 6812'],['대사 6813']]}};
 const GAP={sb:1600,dh:2200,yj:2600,sy:3800};
 const kind=raw=>{const v=raw.replace(/\s+/g,' ').trim();
  if(/연락\s*하지\s*마|말\s*걸지\s*마|꺼져|닥쳐/.test(v)||v.length<=8&&/^(됐|그만|몰라|관둬|알아서)/.test(v))return'dismiss';
  if(/ㅅㅂ|ㅆㅂ|씨발|시발|존나|개빡|빡치|빡쳐|짜증|열받|화나|어이없|어이가 없/.test(v))return'angry';
  if(/처신|똑바로|정신\s*(좀\s*)?차려|잘\s*좀|제대로\s*(좀|해)|조심\s*(좀|해)|책임\s*(져|지)|가만(히)?\s*있지\s*마|하면\s*다야|그게\s*다야|그걸로\s*끝/.test(v))return'scold';
  if(/^(하+|후+|휴+|에휴|아+)\s*[.…~]*$|^[.…]+$/.test(v))return'sigh';
  if(/ㅠ|ㅜ|힘들|슬퍼|슬프|울고|울었|눈물|우울|무서|무섭|불안|지쳐|지친|잠이\s*안|못\s*자/.test(v))return'sad';
  if(/사랑|보고\s*싶|좋아해|좋아한다/.test(v))return'love';
  if(/미안|ㅈㅅ|죄송/.test(v))return'sorry';
  if(/고마|땡큐|ㄳ|감사/.test(v))return'thanks';
  if(/ㅋㅋ|ㅎㅎ/.test(v))return'laugh';
  if(/미쳤|미친/.test(v))return'angry';
  if(/^(안녕|하이|ㅎㅇ|자\?|자니)|뭐\s*해\s*\??$/.test(v))return'hi';
  if(/믿어|믿을|믿게|믿는/.test(v))return'trust';
  if(/회사|공지|기사|입장|소속사|발표|해명|정정|고소|변호사|사생/.test(v))return'news';
  if(/\?|뭐야|뭔데|어떻게|어떡|왜|언제|어디|진짜야|할\s*거야|하냐|했냐/.test(v))return'ask';
  return null;};
 const freeReply=(conv,text,kk)=>{const s=ST(),now=Date.now(),log=s.log?.[conv];if(!log||!s.startedAt||s.ending||s.overnight)return;
  for(let i=log.length-1;i>=0;i--)if(log[i].node==='free'&&log[i].showAt>now)log.splice(i,1);
  const scripted=log.filter(l=>l.who==='them'&&!l.past&&l.node!=='free');
  if(!scripted.length||scripted.some(l=>l.showAt>now)||stPendingNode(conv))return;
  if(conv==='sy'&&(SV().BREAKUP_STATED||SV().BREAKUP_CONFIRMED))return;
  const since=log.slice(log.indexOf(scripted.at(-1))+1).filter(l=>l.fk);
  if(since.length>=2||since.at(-1)?.fk.startsWith('dismiss'))return;
  const k=kk||kind(text),opts=k&&FREE[conv][k];if(!opts)return;
  const used=new Set(log.map(l=>l.fk).filter(Boolean)),j=opts.findIndex((_,j)=>!used.has(k+j));if(j<0)return;
  let t=now+GAP[conv]+Math.random()*1500;opts[j].forEach((line,n)=>{ps0.call(null,conv,'them',line,t);const e=log.at(-1);e.node='free';if(!n)e.fk=k+j;t+=900+line.length*90;});
  save();stRefresh?.(true);};

 const understand=body=>{try{body={...body,locale:I18N.locale};if(body.opts&&I18N.locale!=='ko')body.opts=body.opts.map(I18N.t);const ac=new AbortController();setTimeout(()=>ac.abort(),3500);
  return fetch('/api/understand',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:ac.signal}).then(r=>r.ok?r.json():null).catch(()=>null);}catch(e){return Promise.resolve(null);}};
 const typed=(conv,text)=>{const s=ST(),log=s.log[conv],entry=log.at(-1),last=()=>log.at(-1)===entry||!log.slice(log.indexOf(entry)+1).some(l=>l.who==='me');
  const p=stPendingNode(conv);
  if(p){if(!s.startedAt||s.ending)return;const node=STORY_NODES[p],vis=node.choices.map((c,i)=>[c,i]).filter(([c])=>!c.hide);
   understand({mode:'choice',text,opts:vis.map(([c])=>[c.t,...(c.more||[])].join(' '))}).then(a=>{
    if(!(a?.pick>=0)||!vis[a.pick]||stPendingNode(conv)!==p||!last())return;const at=log.indexOf(entry);if(at<0)return;log.splice(at,1);
    const [ch,i]=vis[a.pick],t=ch.t,m=ch.more;ch.t=text;ch.more=null;try{stChoose(p,i);}finally{ch.t=t;ch.more=m;}});return;}
  if(kind(text))return freeReply(conv,text);
  understand({mode:'intent',text}).then(a=>{if(a?.kind&&last())freeReply(conv,text,a.kind);});};
 const ps0=stPush;stPush=function(conv,who,text,showAt,day){const r=ps0.apply(this,arguments);
  if(who==='me'&&!choosing&&typeof text==='string'&&FREE[conv])typed(conv,text);
  return r;};
});
