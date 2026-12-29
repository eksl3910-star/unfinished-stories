
function enFormat(text,t){
 const s=text.trim(),months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];let m;
 const count=n=>new Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1}).format(Number(n));
 if(s.endsWith('…')&&s.length>1){const base=s.slice(0,-1),translated=t(base);if(translated!==base)return translated+'…';}
 if((m=s.match(/^(.*?) · (.+)$/)))return (m[1]?t(m[1])+' · ':'· ')+t(m[2]);
 if((m=s.match(/^· (.+)$/)))return '· '+t(m[1]);
 if((m=s.match(/^(\d+)월 (\d+)일 \(([월화수목금토일])\) (오전|오후) (\d+:\d+)$/)))return ({월:'Mon',화:'Tue',수:'Wed',목:'Thu',금:'Fri',토:'Sat',일:'Sun'}[m[3]])+', '+months[Number(m[1])-1]+' '+m[2]+', '+m[5]+(m[4]==='오전'?' AM':' PM');
 if((m=s.match(/^(\d{4})년 (\d+)월$/)))return months[Number(m[2])-1]+' '+m[1];
 if((m=s.match(/^(\d+)일째$/)))return 'Day '+m[1];
 if((m=s.match(/^(\d+)개의 알림 더 보기$/)))return 'Show '+m[1]+' more notifications';
 if((m=s.match(/^(\d+)개의 요청 대기 중$/)))return m[1]+' pending requests';
 if((m=s.match(/^(집|본가)　(.+)$/)))return (m[1]==='집'?'Home':'Parents’ Home')+'　'+m[2];
 if(typeof playerId==='function'){
  const handle='@'+playerId(),key=s.replaceAll(handle,'{me}');
  if(key!==s&&I18N.catalogs.en[key]!==undefined)return I18N.catalogs.en[key].replaceAll('{me}',handle);
 }
 if((m=s.match(/^님 외 (\d+)명이 (.+)$/)))return ' and '+m[1]+' others '+t(m[2]);
 if((m=s.match(/^님 외 (\d+)명이?\s*$/)))return ' and '+m[1]+' others';
 if((m=s.match(/^님이 (.+)$/)))return ' '+t(m[1]);
 if((m=s.match(/^(\d+)개의 (메모|연락처|탭)$/))){const noun={메모:'note',연락처:'contact',탭:'tab'}[m[2]];return m[1]+' '+noun+(m[1]==='1'?'':'s');}
 if((m=s.match(/^(\d+)개$/)))return m[1]+' item'+(m[1]==='1'?'':'s');
 if((m=s.match(/^([\d,]+)원( × \d+)?$/)))return '₩'+m[1]+(m[2]||'');
 if((m=s.match(/^배달비 ([\d,]+)원$/)))return 'Delivery ₩'+m[1];
 if((m=s.match(/^([\d.]+\([\d,]+\)) · 최소주문 ([\d,]+)원 ·$/)))return m[1]+' · Min. ₩'+m[2]+' ·';
 if((m=s.match(/^게시물 ([\d.]+)(만)?개$/)))return count(Number(m[1])*(m[2]?10000:1))+' posts';
 if((m=s.match(/^리뷰 ([\d,]+)개$/)))return m[1]+' reviews';
 if((m=s.match(/^친구 (\d+)$/)))return 'Friends '+m[1];
 if((m=s.match(/^(\d+)번째 질문( -)?$/)))return 'Question '+m[1]+(m[2]?' -':'');
 if((m=s.match(/^서비스 (\d+)페이지$/)))return 'Services Page '+m[1];
 if((m=s.match(/^(\d{4})년$/)))return m[1];
 if((m=s.match(/^오늘, (\d+)월 (\d+)일$/)))return 'Today, '+months[Number(m[1])-1]+' '+m[2];
 if((m=s.match(/^(\d{4}-\d{2}-\d{2}) (오전|오후) (\d+:\d+)$/)))return m[1]+' '+m[3]+(m[2]==='오전'?' AM':' PM');
 if((m=s.match(/^(오전|오후) (\d+)시$/)))return m[2]+(m[1]==='오전'?' AM':' PM');
 if((m=s.match(/^오늘 (오전|오후) (\d+:\d+)에 업데이트됨$/)))return 'Updated today at '+m[2]+(m[1]==='오전'?' AM':' PM');
 if((m=s.match(/^(오전|오후) (\d+:\d+) 업데이트$/)))return 'Updated '+m[2]+(m[1]==='오전'?' AM':' PM');
 if((m=s.match(/^오늘 (\d+:\d+)까지 배터리 사용량이 평소보다 높았습니다\.$/)))return 'Battery usage was higher than usual today by '+m[1]+'.';
 if((m=s.match(/^● 하루 종일　● (\d+:\d+)까지 일일 사용량$/)))return '● All day　● Daily usage until '+m[1];
 if((m=s.match(/^(\d+)일 전 배터리 사용량$/)))return 'Battery usage '+m[1]+' day'+(m[1]==='1'?'':'s')+' ago';
 if((m=s.match(/^화면 실행이 (\d+)분 늘어남$/)))return 'Screen activity increased by '+m[1]+' minutes';
 if((m=s.match(/^마지막 충전량: (\d+)%$/)))return 'Last Charged to '+m[1]+'%';
 if((m=s.match(/^(\d+)일째\. 숫자 세는 거 귀찮다고 했는데 결국 내가 제일 열심히 세고 있음\.$/)))return 'Day '+m[1]+'. Said counting days was a hassle, but here I am counting harder than anyone.';
 if((m=s.match(/^▷ ([\d.]+)만$/)))return '▷ '+count(Number(m[1])*10000);
 if((m=s.match(/^(\d+) · (.+)$/)))return m[1]+' · '+t(m[2]);
 if((m=s.match(/^(.+) · 조회수 ([\d.]+)(만)?회 · (\d+)(개월|년|일|주|시간) 전$/)))return t(m[1])+' · '+count(Number(m[2])*(m[3]?10000:1))+' views · '+t(m[4]+m[5]+' 전');
 if((m=s.match(/^구독자 ([\d.]+)(만)?명$/)))return count(Number(m[1])*(m[2]?10000:1))+' subscribers';
 if((m=s.match(/^"(.+)"에 대한 결과 없음$/)))return 'No results for “'+m[1]+'”';
 if((m=s.match(/^(.+) 정보$/)))return t(m[1])+' Info';
 if((m=s.match(/^(.+) 탭 닫기$/)))return 'Close '+t(m[1])+' Tab';
 if((m=s.match(/^(.+) 찜$/)))return 'Save '+t(m[1]);
 if((m=s.match(/^(.+) 받기$/)))return 'Get '+t(m[1]);
 if((m=s.match(/^'(.+)' 접근 권한 필요$/)))return 'Access Required for '+t(m[1]);
 if((m=s.match(/^(\d+)(초|분|시간)$/))){const n=Number(m[1]),unit={초:'second',분:'minute',시간:'hour'}[m[2]];return n+' '+unit+(n===1?'':'s');}
 if(s.includes('\n'))return text.split('\n').map(t).join('\n');
 if((m=s.match(/^《(.*)》$/)))return '《'+t(m[1])+'》';
 if((m=s.match(/^(\d+)월 (\d+)일 (오전|오후) (\d+:\d+)$/)))return months[Number(m[1])-1]+' '+m[2]+', '+m[4]+(m[3]==='오전'?' AM':' PM');
 if((m=s.match(/^(\d{2}\/\d{2}) (오전|오후) (\d+:\d+)$/)))return m[1]+' '+m[3]+(m[2]==='오전'?' AM':' PM');
 if((m=s.match(/^(어제|오늘)　›$/)))return t(m[1])+' ›';
 if((m=s.match(/^\[국외발신\]\s*(.+)$/)))return '[International] '+t(m[1]);
 if((m=s.match(/^Apple 계정 코드: (\d+)\. 공유하지 마십시오\.$/)))return 'Your Apple Account code is '+m[1]+'. Do not share it.';
 if((m=s.match(/^(\d+)은\(는\) X의 인증 코드입니다\.$/)))return m[1]+' is your X verification code.';
 if((m=s.match(/^\[OK캐쉬백\] 앱 인증번호 \[(\d+)\] 를 입력해주세요\.$/)))return '[OK Cashbag] Enter the app verification code ['+m[1]+'].';
 if((m=s.match(/^주문번호: (\d+)$/)))return 'Order number: '+m[1];
 if((m=s.match(/^(?:(\d+)년 )?(\d+)월 (\d+)일(?: ([월화수목금토일])요일)?$/)))return (m[4]?({월:'Monday',화:'Tuesday',수:'Wednesday',목:'Thursday',금:'Friday',토:'Saturday',일:'Sunday'}[m[4]])+', ':'')+months[Number(m[2])-1]+' '+m[3]+(m[1]?', '+m[1]:'');
 if((m=s.match(/^([월화수목금토일])요일$/)))return ({월:'Monday',화:'Tuesday',수:'Wednesday',목:'Thursday',금:'Friday',토:'Saturday',일:'Sunday'}[m[1]]);
 if((m=s.match(/^(\d+)월$/)))return months[Number(m[1])-1]||text;
 if((m=s.match(/^(오전|오후)\s*(\d+:\d+)(.*)$/)))return m[2]+(m[1]==='오전'?' AM':' PM')+t(m[3]);
 if((m=s.match(/^(\d+(?:\.\d+)?)(천|만)$/)))return m[2]==='천'?m[1]+'K':new Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1}).format(Number(m[1])*10000);
 if((m=s.match(/^(\d+)(분|시간|일|주|개월|년)( 전)?$/))){const n=Number(m[1]),unit=({분:'minute',시간:'hour',일:'day',주:'week',개월:'month',년:'year'}[m[2]]);return n+' '+unit+(n===1?'':'s')+(m[3]?' ago':'');}
 if((m=s.match(/^(\d+)개의 항목$/)))return m[1]+' item'+(m[1]==='1'?'':'s');
 if((m=s.match(/^댓글 (\d+)개 모두 보기$/)))return 'View all '+m[1]+' comment'+(m[1]==='1'?'':'s');
 if((m=s.match(/^엔딩 (\d+) \/ (\d+)$/)))return 'Endings '+m[1]+' / '+m[2];
 if((m=s.match(/^사진 (\d+)장$/)))return m[1]+' photo'+(m[1]==='1'?'':'s');
 if((m=s.match(/^배터리 (\d+)%$/)))return 'Battery '+m[1]+'%';
 if((m=s.match(/^(.+) 폴더$/)))return t(m[1])+' folder';
 if((m=s.match(/^(.+) 위젯$/)))return t(m[1])+' widget';
 if((m=s.match(/^(@[\w.]+ · )(.*)$/)))return m[1]+t(m[2]);
 if((m=s.match(/^(.+)에게 전화(?:하기)?$/)))return 'Call '+t(m[1]);
 if((m=s.match(/^(.+)에게 답장하기$/)))return 'Reply to '+t(m[1]);
 if((m=s.match(/^(.+) 프로필$/)))return ['내','나'].includes(m[1])?'Your profile':t(m[1])+"'s profile";
 if((m=s.match(/^(.+) 게시물$/)))return t(m[1])+"'s post";
 if((m=s.match(/^출처: (.+)$/)))return 'Source: '+m[1];
 if(typeof state!=='undefined'&&state.name&&s.includes(state.name)){
  const key=s.replaceAll(state.name,'{name}'),dict=I18N.catalogs.en;
  if(dict[key])return dict[key].replaceAll('{name}',state.name);
  if((m=key.match(/^\{name\}의 (.+)$/)))return state.name+"'s "+t(m[1]);
  if(key==='{name} 프로필 사진')return state.name+"'s profile photo";
  if(key==='이 iPhone은 Bluetooth 설정이 열려 있는 동안 ‘{name}’(으)로 인식 가능합니다.')return 'This iPhone is discoverable as “'+state.name+'” while Bluetooth Settings is open.';
 }
 if((m=s.match(/^([^:：\n]{1,24}): (.+)$/))){const a=t(m[1]),b=t(m[2]);if(!/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(a+b))return a+': '+b;}
 return text;
}
