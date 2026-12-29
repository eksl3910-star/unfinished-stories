/* Display-only localization. Story IDs, Korean source data, saves and effects stay canonical. */
const I18N = (() => {
  const key='unfinished-language-v1', catalogs={ko:Object.create(null),ja:Object.create(null),'zh-CN':Object.create(null),en:Object.create(null)};
  let locale='ko';try { const stored=localStorage.getItem(key);if(['ja','zh-CN','en'].includes(stored))locale=stored; }catch{}
  const originals=new WeakMap(),missing=new Set();
   
  const SNS_TAIL={
    '회원님을 팔로우했습니다':{ja:'があなたをフォローしました',en:'followed you',zh:'关注了你'},
    '회원님을 팔로우하기 시작했습니다.':{ja:'があなたのフォローを始めました。',en:'started following you.',zh:'开始关注你了。'},
    '회원님의 게시물을 마음에 들어 합니다':{ja:'があなたのポストをいいねしました',en:'liked your post',zh:'赞了你的帖子'},
    '회원님의 게시물을 좋아합니다.':{ja:'があなたの投稿に「いいね！」しました。',en:'liked your post.',zh:'赞了你的帖子。'},
    '회원님의 게시물을 재게시했습니다':{ja:'があなたのポストをリポストしました',en:'reposted your post',zh:'转发了你的帖子'},
    '팔로우를 요청했습니다':{ja:'がフォローをリクエストしました',en:'requested to follow you',zh:'请求关注你'},
    '회원님을 팔로우하도록 요청했습니다.':{ja:'があなたへのフォローをリクエストしました。',en:'requested to follow you.',zh:'请求关注你。'}};
  function register(lang,entries){Object.assign(catalogs[lang]||(catalogs[lang]=Object.create(null)),entries);}
  function matches(value,query,fold=false){
    const values=Array.isArray(value)?value:[value],norm=v=>fold||locale==='en'?String(v??'').toLowerCase():String(v??'');
    const q=norm(query);
    return norm(values.map(v=>String(v??'')).join('')).includes(q)||(locale==='en'&&norm(values.map(t).join(' ')).includes(q));
  }
  function t(value){
    const text=String(value??'');if(locale==='ko'||!text)return text;
    const dict=catalogs[locale],trim=text.trim();
    // Player-authored identity is never a translation key.
    if(typeof state!=='undefined'&&[state.name,state.familyName].filter(Boolean).includes(trim))return text;
    if(locale==='zh-CN'&&trim==='정보'&&typeof current!=='undefined'&&current==='settings')return '关于本机';
    if(locale==='en'&&trim==='정보'&&typeof current!=='undefined'&&current==='settings')return 'About';
    const storyName=window.TUS_STORY===2?window.S2_TRANSLATE_NAME?.(trim,locale):undefined;
    if(storyName!==undefined)return text.replace(trim,()=>storyName);
    const hit=dict[trim];if(hit!==undefined)return text.replace(trim,hit);
    const s3=window.S3Tr?.find?.(trim);if(s3!==undefined)return text.replace(trim,()=>s3); // 시즌3: 숫자·이름이 끼는 문장(s3-i18n.js)
    

    const sns=trim.match(/^(@?[A-Za-z0-9_.]+)님(?: 외 (\d+)명)?이 (.+)$/),tail=sns&&SNS_TAIL[sns[3]];
    if(tail){const lang=locale==='zh-CN'?'zh':locale,[,who,n]=sns,w=tail[lang];
      if(w)return text.replace(trim,lang==='ja'?who+(n?'さんほか'+n+'人':'さん')+w:lang==='en'?who+(n?' and '+n+' others':'')+' '+w:who+(n?' 等'+n+'人':'')+' '+w);}
    if(locale==='en'){const translated=enFormat(text,t);if(translated===text&&/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(trim))missing.add(trim);return translated;}
    if(locale==='zh-CN'){const translated=zhFormat(text,t);
      if(translated===text){const dot=trim.match(/^(.*?)\s?· (.+)$/);if(dot){const a=dot[1]?t(dot[1]):'',b=t(dot[2]);if(a!==dot[1]||b!==dot[2])return text.replace(trim,(dot[1]?a+' · ':'· ')+b);}}
      if(translated===text&&/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(trim))missing.add(trim);return translated;}
    if(trim.includes('\n'))return text.split('\n').map(t).join('\n');
    const bracket=trim.match(/^(《)(.*)(》)$/);if(bracket)return bracket[1]+t(bracket[2])+bracket[3];
    const calendar=trim.match(/^(?:(\d+)년 )?(\d+)월 (\d+)일(?: ([월화수목금토일])요일)?$/);
    if(calendar)return (calendar[1]?calendar[1]+'年':'')+calendar[2]+'月'+calendar[3]+'日'+(calendar[4]?' '+({월:'月',화:'火',수:'水',목:'木',금:'金',토:'土',일:'日'}[calendar[4]])+'曜日':'');
    const n=trim.match(/^(\d+(?:\.\d+)?)(천|만|분|시간|일)$/);if(n)return n[1]+({천:'千',만:'万',분:'分',시간:'時間',일:'日'}[n[2]]);
    const items=trim.match(/^(\d+)개의 항목$/);if(items)return items[1]+'項目';
    const comments=trim.match(/^댓글 (\d+)개 모두 보기$/);if(comments)return 'コメント'+comments[1]+'件をすべて表示';
    const ending=trim.match(/^엔딩 (\d+) \/ (\d+)$/);if(ending)return 'エンディング '+ending[1]+' / '+ending[2];
    const meta=trim.match(/^(@[\w.]+ · )(.*)$/);if(meta)return meta[1]+t(meta[2]);
    // X substitutes {me} before rendering; the handle itself is never translated.
    if(typeof playerId==='function'){
      const handle='@'+playerId(),source=trim.replaceAll(handle,'{me}');
      if(source!==trim&&dict[source])return dict[source].replaceAll('{me}',handle);
    }
    const dates=trim.match(/^(\d+)월(?: (\d+)일)?$/);
    if(dates)return dates[1]+'月'+(dates[2]?dates[2]+'日':'');
    const age=trim.match(/^(\d+)(분|시간|일) 전$/);if(age)return age[1]+({분:'分',시간:'時間',일:'日'}[age[2]])+'前';
    const time=trim.match(/^(오전|오후)\s*(\d+:\d+)(.*)$/);if(time)return (time[1]==='오전'?'午前':'午後')+time[2]+t(time[3]);
    const count=trim.match(/^사진 (\d+)장$/);if(count)return '写真'+count[1]+'枚';
    const play=trim.match(/^▷ ([\d.]+)만$/);if(play)return '▷ '+play[1]+'万';
    const yt=trim.match(/^(\d+)(개월|주) 전$/);if(yt)return yt[1]+(yt[2]==='개월'?'か月':'週間')+'前';
    const rank=trim.match(/^(\d+) · (.+)$/);if(rank)return rank[1]+' ・ '+t(rank[2]);
    const posts=trim.match(/^게시물 ([\d.]+)(만)?개$/);if(posts)return posts[1]+(posts[2]?'万':'')+'件のポスト';
    const source=trim.match(/^출처: (.+)$/);if(source)return '出典：'+source[1];
    const prof=trim.match(/^(.+) 프로필$/);if(prof)return t(prof[1])+' のプロフィール';
    const won=trim.match(/^([\d,]+)원( × \d+)?$/);if(won)return won[1]+'ウォン'+(won[2]||'');
    const fee=trim.match(/^배달비 ([\d,]+)원$/);if(fee)return '配達料 '+fee[1]+'ウォン';
    const shop=trim.match(/^([\d.]+\([\d,]+\)) · 최소주문 ([\d,]+)원 ·$/);if(shop)return shop[1]+' ・最低注文 '+shop[2]+'ウォン ・';
    const stamp=trim.match(/^(\d{4}-\d{2}-\d{2}) (오전|오후) (\d+:\d+)$/);if(stamp)return stamp[1]+' '+(stamp[2]==='오전'?'午前':'午後')+stamp[3];
    const when=trim.match(/^(\d+)월 (\d+)일 (오전|오후) (\d+:\d+)$/);if(when)return when[1]+'月'+when[2]+'日 '+(when[3]==='오전'?'午前':'午後')+when[4];
    const hour=trim.match(/^(오전|오후) (\d+)시$/);if(hour)return (hour[1]==='오전'?'午前':'午後')+hour[2]+'時';
    const today=trim.match(/^오늘, (\d+)월 (\d+)일$/);if(today)return '今日、'+today[1]+'月'+today[2]+'日';
    const updated=trim.match(/^오늘 (오전|오후) (\d+:\d+)에 업데이트됨$/);if(updated)return '今日 '+(updated[1]==='오전'?'午前':'午後')+updated[2]+'に更新';
    const upd2=trim.match(/^(오전|오후) (\d+:\d+) 업데이트$/);if(upd2)return (upd2[1]==='오전'?'午前':'午後')+upd2[2]+' 更新';
    const year=trim.match(/^(\d{4})년$/);if(year)return year[1]+'年';
    const battery=trim.match(/^배터리 (\d+)%$/);if(battery)return 'バッテリー '+battery[1]+'%';
    const usedTo=trim.match(/^오늘 (\d+:\d+)까지 배터리 사용량이 평소보다 높았습니다\.$/);if(usedTo)return '今日 '+usedTo[1]+' までのバッテリー使用量は普段より多めでした。';
    const usedDay=trim.match(/^● 하루 종일　● (\d+:\d+)까지 일일 사용량$/);if(usedDay)return '● 終日　● '+usedDay[1]+' までの1日の使用量';
    const dayBattery=trim.match(/^(\d+)일 전 배터리 사용량$/);if(dayBattery)return dayBattery[1]+'日前のバッテリー使用量';
    const counts=trim.match(/^(\d+)개의 (메모|연락처|탭)$/);if(counts)return counts[1]+({메모:'件のメモ',연락처:'件の連絡先',탭:'個のタブ'}[counts[2]]);
    const pieces=trim.match(/^(\d+)개$/);if(pieces)return pieces[1]+'個';
    const reviews=trim.match(/^리뷰 ([\d,]+)개$/);if(reviews)return 'レビュー '+reviews[1]+'件';
    const friends=trim.match(/^친구 (\d+)$/);if(friends)return '友だち '+friends[1];
    const nth=trim.match(/^(\d+)번째 질문$/);if(nth)return nth[1]+'番目の質問';
    const servicePage=trim.match(/^서비스 (\d+)페이지$/);if(servicePage)return 'サービス '+servicePage[1]+'ページ';
    const views=trim.match(/^(.+) · 조회수 ([\d.]+)(만)?회 · (\d+)(개월|년|일|주|시간) 전$/);if(views)return t(views[1])+' ・ 再生回数'+views[2]+(views[3]?'万':'')+'回 ・ '+views[4]+({개월:'か月',년:'年',일:'日',주:'週間',시간:'時間'}[views[5]])+'前';
    const networkInfo=trim.match(/^(.+) 정보$/);if(networkInfo)return t(networkInfo[1])+' の情報';
    const closeTab=trim.match(/^(.+) 탭 닫기$/);if(closeTab)return t(closeTab[1])+' のタブを閉じる';
    const callTo=trim.match(/^(.+)에게 전화$/);if(callTo)return t(callTo[1])+'に電話';
    const replyTo=trim.match(/^(.+)에게 답장하기$/);if(replyTo)return t(replyTo[1])+'に返信する';
    const wish=trim.match(/^(.+) 찜$/);if(wish)return t(wish[1])+' をお気に入り';
    const getApp=trim.match(/^(.+) 받기$/);if(getApp)return t(getApp[1])+' を入手';
    const need=trim.match(/^'(.+)' 접근 권한 필요$/);if(need)return '「'+t(need[1])+'」へのアクセス許可が必要です';
    /* the player's own name inside a sentence: {name} in the dictionary, or a device or profile label */
    if(typeof state!=='undefined'&&state.name&&trim.includes(state.name)){
      const named=trim.replaceAll(state.name,'{name}');if(dict[named])return dict[named].replaceAll('{name}',state.name);
      const device=named.match(/^\{name\}의 (.+)$/);if(device)return state.name+'の'+t(device[1]);
      if(named==='{name} 프로필 사진')return state.name+' のプロフィール写真';
      if(named==='이 iPhone은 Bluetooth 설정이 열려 있는 동안 ‘{name}’(으)로 인식 가능합니다.')return 'このiPhoneは、Bluetooth設定を開いている間「'+state.name+'」として検出可能です。';
    }
     
    const dot=trim.match(/^(.*?)\s?· (.+)$/);
    if(dot){const a=dot[1]?t(dot[1]):'',b=t(dot[2]);if(a!==dot[1]||b!==dot[2])return text.replace(trim,(dot[1]?a+' · ':'· ')+b);}
    if(/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(trim))missing.add(trim);
    return text;
  }
  function apply(root){
    if(locale==='ko'||!root)return;
    function walk(node){
      if(node.nodeType===3){
        const old=originals.get(node),current=node.nodeValue;
        const source=old&&current===old.display?old.source:current,display=locale==='en'&&node.parentElement?.matches('#player-birth-day option')&&node.parentElement.value?node.parentElement.value:locale==='en'&&node.parentElement?.matches('.cal-wd span,.alarm-repeat label span')?({일:'Sun',월:'Mon',화:'Tue',수:'Wed',목:'Thu',금:'Fri',토:'Sat'}[source.trim()]||t(source)):t(source);
        if(display!==current){originals.set(node,{source,display});node.nodeValue=display;}
        return;
      }
      if(node.nodeType!==1||node.matches('script,style,[contenteditable="true"],[data-i18n-user],.i18n-language'))return;
      for(const attr of ['placeholder','aria-label','title','alt'])if(node.hasAttribute(attr)){
        const current=node.getAttribute(attr),display=t(current);if(display!==current)node.setAttribute(attr,display);
      }
      if(node.matches('textarea'))return;
      for(const child of node.childNodes)walk(child);
    }
    walk(root);
  }
  // Evidence recognition uses the canonical Korean text, even after its DOM was translated.
  function originalText(root){if(!root)return '';if(root.nodeType===3){const old=originals.get(root);return old&&root.nodeValue===old.display?old.source:root.nodeValue;}return Array.from(root.childNodes||[],originalText).join(' ');}
  function set(lang){if(!Object.hasOwn(catalogs,lang))return;try{localStorage.setItem(key,lang);localStorage.removeItem('s3.autoLang');sessionStorage.setItem('lang-switch','1');if(lang==='ja')sessionStorage.setItem('ja-picked','1');}catch{return;}location.reload();}
  return {get locale(){return locale;},t,register,apply,originalText,set,missing,catalogs,matches};
})();
