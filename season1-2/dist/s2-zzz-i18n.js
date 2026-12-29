
(() => {
  if (window.TUS_STORY !== 2) return;
  const rows = [["안녕하세요", "こんにちは", "您好", "Hello"],
["네", "はい", "好", "Okay"],
["[사진]", "［写真］", "［照片］", "[Photo]"],
["ㅇㅇ…", "うん…", "嗯……", null],
["ㅇㅇ 그치", "うん、だよね", "嗯，就是啊", "yeah, exactly"],
["바로", "今すぐ", "现在就联系", "right now"],
["헐", "えっ", "啊？", "wait, what"],
["…그게", "…その", "……这个", "…well"],
["…알아", "…分かってる", "……我知道", "…I know"],
["ㅋㅋ…", "笑…", "哈哈……", "lol…"],
["그치", "だよね", "是啊", "yeah, I get it"],
["나중에", "あとで", "晚点吧", "later"],
["나는…", "俺は…", "我……", "I’m…"],
["ㅇ", null, "嗯", null],
["ㅇㅋㅇㅋ", "おけおけ", "行行", "ok ok"],
["먹어", "食べなよ", "吃点吧", "eat something"],
["…없어", "…聞いてない", "……没", "…no"],
["지금 통화 어려워서", "今は電話できないから", "现在不方便打电话", "I can’t really call right now"],
["톡으로 할게", "メッセージで話すね", "就发消息说吧", "I’ll text instead"],
["너는?", "そっちは？", "你呢？", "how about you?"],
["…미안", "…ごめん", "……对不起", "…sorry"],
["…ㅇㅋ", "…おけ", "……行", "…ok"],
["남자", "男だよ", "男的", "he’s a guy"],
["난 너 믿어", "私は信じるよ", "我相信你", "I believe you"],
["오", "おっ", "哦", "oh"],
["모르겠어", "分かんない", "不知道", "I don’t know"],
["조금", "少しだけ", "一点点", "a little"],
["잘게", "もう寝るね", "我去睡了", "I’m going to sleep"],
["ㅇㅇ 그래", "うん、そうしな", "嗯，好", "yeah, do that"],
["폰 꺼", "スマホ切りな", "把手机关了", "turn off your phone"],
["이제 상관없어", "もうどうでもいい", "现在无所谓了", "it doesn’t matter anymore"],
["ㅋㅋ 들킴", "笑　バレた", "哈哈，被发现了", "lol you caught me"],
["ㅋㅋ", "笑", "哈哈", "lol"],
["ㅋㅋ 진짜?", "笑　マジで？", "哈哈，真的？", "lol really?"],
["둘이", "二人で", "就咱俩", "just us"],
["폭로", "暴露", "公开真相", "The Exposé"],
["…진짜?", "…ほんと？", "……真的？", "…really?"],
["괜찮아", null, null, "I’m okay"],
["다행이다", "よかった", "那就好", "I’m glad"],
["사진 원본", "元の写真", "原图", "Original photo"],
["신유 열애설", "シンユの熱愛説", "申惟恋爱传闻", "Shinyu dating rumor"],
["소속사 입장", "所属事務所の見解", "经纪公司声明", "Agency statement"],
["엉","うん","嗯","Yeah."],
["미안해..","ごめん…","对不起……","I’m sorry…"],
["정환아","ジョンファン","正焕","Junghwan."],
["없어","聞いてない","没有","No."],
["하루 종일","終日","全天","All Day"],
["으","うぅ","唔","Ugh."],
["줄 거야","渡すよ","我会送他的","I’ll give it to him."],
["버릴까","捨てちゃおうかな","要不扔了吧？","Should I just throw it out?"],
["아니에요","いえいえ","您别这么说","Not at all."],
["[단체 셀카 사진]","［集合セルカ］","［集体自拍照］","[Group selfie]"],
["연락했는데","連絡はしたけど","我是联系他了，可是……","I messaged him, but…"],
["왜?","どうした？","怎么了？","What’s up?"],
["별로","別に","也没怎么说","Not really."],
["뭐","何","干嘛","What?"],
["늦었어","遅いよ","太晚了","It’s too late."],
["ㅡㅡ","むすっ","无语","-_-"],
["말해","言って","说","Tell me."],
["ㅎ","ふっ","呵","Heh."],
["ㅋㅋㅋㅋㅋ","（笑）","哈哈哈哈哈","Lmaooo."],
["연락하지 마","連絡しないで","别联系我","Don’t text me."],
["ㅇㅇㅇ","うんうん","嗯嗯","Yep yep."],
["ㅌㅅㅌ","テスト","测试","Test."],
["ㅇㅇㅇㅇㅇㅇ","うんうんうんうん","嗯嗯嗯嗯嗯嗯","Yeah yeah yeah."],
["ㅇㅇㅇㅇ","うんうんうん","嗯嗯嗯嗯","Yep yep yep."],
["말해","言って","说吧","Tell me."],
["[애칭]","[애칭]","[애칭]","[애칭]"],
["내가 듣는 애칭","呼ばれたいあだ名","对方叫我的昵称","What they call me"],
["내가 부르는 애칭","相手を呼ぶあだ名","我叫对方的昵称","What I call him"],
["애칭","あだ名","昵称","Nicknames"],
["다음 장면","次のシーン","下一幕","The Next Scene"],
["하나","一粒","一颗","One."],
["알아 ㅋㅋ","わかってるよ（笑）","知道啦哈哈","I know lol."],
["11시?","11時かな？","十一点吧？","Eleven, maybe?"],
["왜","なんで？","怎么了？","Why?"],
["그냥","別に","没什么","No reason."],
["너지?","君でしょ？","是你吧？","That’s you, isn’t it?"],
["몰라 ㅋㅋ","知らない（笑）","不知道哈哈","Who knows lol."],
["어디","どこ？","在哪儿？","Where?"],
["ㅇㅋ 7시 반","おけ、7時半","行，七点半","Okay, seven thirty."],
["쓰는 중","今書いてる","正在写","Working on it."],
["지난 대화 보기","過去のトークを見る","查看以往聊天","See older messages"],
["2년 후","2年後","两年后","Two Years Later"],
["[안내] 아티스트 관련 온라인 게시물에 대한 입장","【お知らせ】所属アーティストに関するオンライン投稿について","【公告】关于艺人相关网络帖文的声明","[Notice] Statement on online posts about our artist"],
["나흘을 버텼다.","四日間、耐えた。","我熬了四天。","I held on for four days."],
["예시 문장","事務所は訂正したよ","公司发更正了","The agency issued a correction."],
["응 기다릴게","うん、待ってる","嗯，我等你","Yeah. I’ll be waiting."],
["…다행이다","…よかった","……那就好","…That’s a relief."],
["재회 · 비밀 연애","再会・秘密の恋","复合 · 秘密恋爱","Reunion · A Secret Relationship"],
["그 뒤로 2년.","それから2年。","又过了两年。","Two years passed."],
["or ...","あるいは…","或者……","or…"],
["거짓말","嘘だ","骗人","Liar."],
["…그치","…だよな","……是啊","…Yeah."],
["유리","ユリ","宥利","Yuri"],
["다은","ダウン","多恩","Daeun"],
["민서","ミンソ","敏书","Minseo"],
["서연","ソヨン","书妍","Seoyeon"],
["네?","はい？","啊？","sorry?"],
["오후세시 연남","午後三時 延南","下午三点 延南","Ohusesi Yeonnam"],
["정리","まとめ","整理","summary"],
["2026년 7월 18일 (토) 오후 3:12","2026年7月18日（土）午後3:12","2026年7月18日（周六）下午3:12","Sat, Jul 18, 2026, 3:12 PM"],
["2026년 7월 18일 (토) 오후 8:40","2026年7月18日（土）午後8:40","2026年7月18日（周六）下午8:40","Sat, Jul 18, 2026, 8:40 PM"],
["2026년 1월 11일 (일) 오후 5:49","2026年1月11日（日）午後5:49","2026年1月11日（周日）下午5:49","Sun, Jan 11, 2026, 5:49 PM"],
["2026년 1월 12일 (월) 오전 12:08","2026年1月12日（月）午前12:08","2026年1月12日（周一）上午12:08","Mon, Jan 12, 2026, 12:08 AM"],
["10월 29일 (일) 오후 2:31","10月29日（日）午後2:31","10月29日（周日）下午2:31","Sun, Oct 29, 2:31 PM"],
["5월 16일 (화) 오후 10:02","5月16日（火）午後10:02","5月16日（周二）下午10:02","Tue, May 16, 10:02 PM"],
["2027년 4월 28일 (수) 오후 9:14","2027年4月28日（水）午後9:14","2027年4月28日（周三）下午9:14","Wed, Apr 28, 2027, 9:14 PM"],
["2027년 4월 28일 (수) 오후 9:40","2027年4月28日（水）午後9:40","2027年4月28日（周三）下午9:40","Wed, Apr 28, 2027, 9:40 PM"],
["위버스 공지","Weverse告知","Weverse公告","Weverse notice"],
["ㅋㅋㅋ 지인","ｗｗｗ知人","哈哈哈熟人","lol acquaintance"],
["3월ㅋㅋㅋ","3月ｗｗｗ","3月哈哈哈","March lol"],
["면접","面接","面试","interview"],
["최종 발표","最終発表","最终公布","final results"],
["2주년 💐","2周年 💐","两周年 💐","2nd anniversary 💐"],
["컴백 🎤","カムバック 🎤","回归 🎤","comeback 🎤"],
["제주 ✈️","済州 ✈️","济州 ✈️","Jeju ✈️"],
["팬미팅","ファンミーティング","粉丝见面会","fan meeting"],
["1000일 💐","1000日 💐","1000天 💐","1000 days 💐"],
["3주년 🎂","3周年 🎂","三周年 🎂","3rd anniversary 🎂"],
["치과","歯医者","牙科","dentist"],
["이사 📦","引っ越し 📦","搬家 📦","moving day 📦"],
["연차 🌿","有給 🌿","年假 🌿","day off 🌿"],
["케이크 찾기","ケーキを受け取る","取蛋糕","pick up the cake"],
["네일 💅","ネイル 💅","美甲 💅","nails 💅"],
["성탄절","クリスマス","圣诞节","Christmas"],
["신정","元日","元旦","New Year’s Day"],
["설날","旧正月","春节","Lunar New Year"],
["추석","秋夕","中秋","Chuseok"],
["월급날 💸","給料日 💸","发薪日 💸","payday 💸"],
["월급날","給料日","发薪日","payday"],
["목소리","声","声音","your voice"],
["신한카드","新韓カード","新韩卡","Shinhan Card"],
["버블 소트","バブルソート","泡泡排序","Bubble Sort"],
["컬러 퍼즐 · 게임","カラーパズル · ゲーム","彩色益智 · 游戏","Color Puzzle · Games"],
["Apple ID 암호","Apple IDのパスワード","Apple ID 密码","Apple ID Password"],
["플레이","プレイ","开始","Play"],
["케이크 드롭","ケーキドロップ","蛋糕掉落","Cake Drop"],
["디저트 퍼즐 · 게임","デザートパズル · ゲーム","甜点拼合 · 游戏","Dessert Puzzle · Games"],
["최고 점수","ベスト","最高分","Best"],
["이어 하기","続きから","继续","Continue"],
["게임 오버","ゲームオーバー","游戏结束","Game Over"],
["다시 하기","もう一度","再来一局","Play Again"],
["처음으로","最初へ","回到开头","Restart"],
["되돌리기","元に戻す","撤销","Undo"],
["클리어!","クリア！","过关！","Clear!"],
["레벨","レベル","关卡","Level"],
["더 알아보기","詳しく見る","了解更多","Learn More"],
["너도", "君もね", "你也是", "You too"],
["아", "あ", "啊", "Oh"],
["비공개 계정입니다 · 📍 오후세시 연남", "非公開アカウントです · 📍 午後三時 延南", "这是私密账号 · 📍 下午三点 延南", "This account is private · 📍 Ohusesi Yeonnam"],
["안 미안해해도 돼", "謝らなくていいよ", "不用觉得对不起我", "You don’t have to be sorry"],
["나도", "俺も", "我也是", "Me too"],
["스토리 보관함", "ストーリーズアーカイブ", "快拍归档", "Stories archive"],
["게시물 보관함", "投稿アーカイブ", "帖子归档", "Posts archive"],
["사진을 보냈습니다.", "写真を送信しました。", "发送了一张照片。", "Sent a photo."],
["다음 레벨", "次のレベル", "下一关", "Next Level"],
["히든 엔딩", "隠しエンディング", "隐藏结局", "Hidden Ending"],
["자동으로 설정", "自動設定", "自动设置", "Set Automatically"],
["시간대", "時間帯", "时区", "Time Zone"],
["속도", "速度", "速度", "Speed"],
["기기 목록", "デバイスリスト", "设备列表", "Device List"],
["연결 중…", "接続中…", "正在连接…", "Connecting…"],
["인기 급상승", "人気急上昇", "热门", "Trending"],
["조회", "表示", "浏览", "Views"],
["레이아웃", "レイアウト", "布局", "Layout"],
["부메랑", "ブーメラン", "回旋镖", "Boomerang"],
["레이블", "ラベル", "标签", "Label"],
["알람 레이블", "アラームのラベル", "闹钟标签", "Alarm label"],
["알람 시간", "アラームの時刻", "闹钟时间", "Alarm time"],
["장바구니", "カート", "购物车", "Cart"],
["갤러리", "ギャラリー", "相册", "Gallery"],
["채널 보기 ›", "チャンネルを見る ›", "查看频道 ›", "View channel ›"],
["스마트렌즈", "スマートレンズ", "智能镜头", "Smart Lens"],
["구입 항목", "購入済み", "已购项目", "Purchased"],
["일치하는 결과가 없습니다.", "一致する結果がありません。", "没有匹配的结果。", "No matching results."],
["검색어 또는 URL 입력", "検索またはURLを入力", "搜索或输入网址", "Search or type URL"],
["이 사진으로 검색", "この写真で検索", "用这张照片搜索", "Search with this photo"],
["댓글을 남겨보세요", "コメントを残してみましょう", "留下你的评论吧", "Leave a comment"],
["대화에 참여하세요...", "会話に参加…", "加入对话…", "Join the conversation..."],
["보관함에 추가", "ライブラリに追加", "添加到资料库", "Add to Library"],
["친구 추가", "友だち追加", "添加好友", "Add friend"],
["실행 취소", "取り消す", "撤销", "Undo"],
["저장됨", "保存済み", "已保存", "Saved"],
["말하지 못한 마음", "言えなかった気持ち", "没能说出口的心意", "What I Couldn’t Say"],
["가리기", "非表示", "隐藏", "Hide"]];

  const memoRows = [["회사", "会社", "公司", "work"],
["제주", "済州", "济州", "Jeju"],
["내년엔", "来年は", "明年", "next year"],
["이사", "引っ越し", "搬家", "move"],
["투어", "ツアー", "巡演", "tour"],
["그리고", "それから", "还有", "and"],
["7일", "7日", "7号", "the 7th"]];

  const nameTags = /\[(이름|애칭|내가 듣는 애칭|내가 부르는 애칭)\]/g;
  const nameRows = rows.filter(([source]) => source === "정환아" || /\[(이름|애칭|내가 듣는 애칭|내가 부르는 애칭)\]/.test(source));
  const namedCache = new Map();
  const defaultHim = { ja: "ジョンファン", "zh-CN": "正焕", en: "Junghwan" };
  const defaultPlayer = { ja: "あなた", "zh-CN": "你", en: "you" };
  let previousName, previousMe, previousHim;
  window.S2_TRANSLATE_NAME = (value, locale) => {
    if (typeof state === "undefined" || !window.S2_FILL_NAME) return undefined;
    const { name, s2NickMe, s2NickHim } = state;
    if (name !== previousName || s2NickMe !== previousMe || s2NickHim !== previousHim) {
      namedCache.clear();
      previousName = name;
      previousMe = s2NickMe;
      previousHim = s2NickHim;
    }
    if (!namedCache.has(locale)) {
      const column = ["ja", "zh-CN", "en"].indexOf(locale) + 1;
      const fullName = String(name || "").trim();

      const given = (/^[가-힣]{3,4}$/.test(fullName.replace(/\u2060/g, "")) ? fullName.slice(1) : fullName) || defaultPlayer[locale];
      const myNick = String(s2NickMe || "").trim() || given;
      const hisNick = String(s2NickHim || "").trim() || defaultHim[locale];
      const slots = { 이름: given, 애칭: myNick, "내가 듣는 애칭": myNick, "내가 부르는 애칭": hisNick };
      const named = new Map();
      for (const row of nameRows) {
        const source = row[0];
        const translated = source === "정환아" ? hisNick : row[column]?.replace(nameTags, (_, tag) => slots[tag]);
        if (!translated) continue;
        named.set(source, translated);
        const filled = window.S2_FILL_NAME(source);
        if (filled) named.set(filled, translated);
      }
      namedCache.set(locale, named);
    }
    const hit = namedCache.get(locale).get(value);
    if (hit !== undefined) return hit;

    if (name && value.includes(name)) {
      const keyed = I18N.catalogs[locale]?.[value.replaceAll(name, "{name}")];
      if (keyed !== undefined) return keyed.replaceAll("{name}", name);
    }
    return s2Dates(value, locale);
  };

  const WD = { 일: 0, 월: 1, 화: 2, 수: 3, 목: 4, 금: 5, 토: 6 };
  const WD_TEXT = { ja: "日月火水木金土", "zh-CN": ["周日", "周一", "周二", "周三", "周四", "周五", "周六"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] };
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function s2Dates(value, locale) {
    const stamp = value.match(/^(?:(\d{4})년 )?(\d{1,2})월 (\d{1,2})일 \(([일월화수목금토])\) (오전|오후) (\d{1,2}):(\d{2})$/);
    if (stamp) {
      const [, y, m, d, wdKo, ampm, h, mm] = stamp, wd = WD[wdKo], pm = ampm === "오후";
      if (locale === "ja") return `${y ? y + "年" : ""}${m}月${d}日（${WD_TEXT.ja[wd]}）${pm ? "午後" : "午前"}${h}:${mm}`;
      if (locale === "zh-CN") return `${y ? y + "年" : ""}${m}月${d}日（${WD_TEXT["zh-CN"][wd]}）${pm ? "下午" : "上午"}${h}:${mm}`;
      return `${WD_TEXT.en[wd]}, ${MONTHS[m - 1]} ${d}${y ? ", " + y : ""}, ${h}:${mm} ${pm ? "PM" : "AM"}`;
    }
    const ago = value.match(/^(\d+)(년|개월) 전$/);
    if (ago) {
      const n = +ago[1], year = ago[2] === "년";
      if (locale === "ja") return n + (year ? "年前" : "か月前");
      if (locale === "zh-CN") return n + (year ? "年前" : "个月前");
      return `${n} ${year ? "year" : "month"}${n === 1 ? "" : "s"} ago`;
    }
    return s2Screens(value, locale);
  }

  function s2Screens(value, locale) {
    const pick = (ja, zh, en) => locale === "ja" ? ja : locale === "zh-CN" ? zh : en;
    let m;
    if ((m = value.match(/^(\d+)개의 알림 더 보기$/))) return pick(`あと${m[1]}件の通知を表示`, `再显示${m[1]}条通知`, `Show ${m[1]} more notification${m[1] === "1" ? "" : "s"}`);
    if ((m = value.match(/^(@[\w.]+) 님에게 보내는 답글$/))) return pick(`返信先: ${m[1]}さん`, `回复 ${m[1]}`, `Replying to ${m[1]}`);
    if ((m = value.match(/^(@[\w.]+) 님 차단하기$/))) return pick(`${m[1]}さんをブロック`, `屏蔽 ${m[1]}`, `Block ${m[1]}`);
    if ((m = value.match(/^(@[\w.]+) 님을 차단했습니다\.$/))) return pick(`${m[1]}さんをブロックしました。`, `已屏蔽 ${m[1]}。`, `You blocked ${m[1]}.`);
    if ((m = value.match(/^(\d+)곡, (\d+)분$/))) return pick(`${m[1]}曲、${m[2]}分`, `${m[1]}首歌，${m[2]}分钟`, `${m[1]} song${m[1] === "1" ? "" : "s"}, ${m[2]} min`);
    if ((m = value.match(/^조회수 ([\d.,]+)(천|만)?회$/))) {
      const n = parseFloat(m[1].replace(/,/g, "")) * (m[2] === "만" ? 10000 : m[2] === "천" ? 1000 : 1);
      return pick(`${m[1]}${m[2] === "만" ? "万" : m[2] === "천" ? "千" : ""}回視聴`, `${m[1]}${m[2] === "만" ? "万" : m[2] === "천" ? "千" : ""}次观看`, `${n >= 1000 ? +(n / 1000).toFixed(1) + "K" : n} views`);
    }
    if ((m = value.match(/^'(.+)' 검색 결과가 없습니다\.$/))) return pick(`「${I18N.t(m[1])}」の検索結果はありません。`, `没有“${I18N.t(m[1])}”的搜索结果。`, `No results for “${I18N.t(m[1])}”.`);
    if ((m = value.match(/^'(.+)'에 대한 검색결과가 없습니다\.$/))) return pick(`「${I18N.t(m[1])}」の検索結果はありません。`, `没有“${I18N.t(m[1])}”的搜索结果。`, `No results for “${I18N.t(m[1])}”.`);
    if ((m = value.match(/^리뷰 작성 기간이 (\d+)일 남았습니다\.$/))) return pick(`レビュー投稿期間は残り${m[1]}日です。`, `评价期限还剩${m[1]}天。`, `${m[1]} day${m[1] === "1" ? "" : "s"} left to write a review.`);
    if ((m = value.match(/^아직 리뷰를 작성하지 않은 주문이 (\d+)건 있어요$/))) return pick(`まだレビューしていない注文が${m[1]}件あります`, `还有${m[1]}笔订单没有评价`, `${m[1]} order${m[1] === "1" ? "" : "s"} left to review`);
    if ((m = value.match(/^(맑음|흐림|구름 많음|비|눈) (-?[\d.]+°)$/)) && locale === "ja") return ({맑음: "晴れ",
흐림: "くもり",
비: "雨",
눈: "雪"})[m[1]] + " " + m[2];
    if ((m = value.match(/^(?:(\d{4})년 )?(\d{1,2})월 (\d{1,2})일(?: ([일월화수목금토])요일)?(?: (오전|오후))? (\d{1,2}):(\d{2})$/))) {
      const [, y, mo, d, wdKo, half, h, mm] = m, wd = WD[wdKo], pm = half === "오후";
      if (locale === "ja") return `${y ? y + "年" : ""}${mo}月${d}日${wdKo ? " " + WD_TEXT.ja[wd] + "曜日" : ""} ${half ? pm ? "午後" : "午前" : ""}${h}:${mm}`;
      if (locale === "zh-CN") return `${y ? y + "年" : ""}${mo}月${d}日${wdKo ? " " + WD_TEXT["zh-CN"][wd].replace("周", "星期") : ""} ${half ? pm ? "下午" : "上午" : ""}${h}:${mm}`;
      return `${wdKo ? WD_TEXT.en[wd] + ", " : ""}${MONTHS[mo - 1]} ${d}${y ? ", " + y : ""}, ${h}:${mm}${half ? pm ? " PM" : " AM" : ""}`;
    }
    if ((m = value.match(/^(?:(오전|오후) (\d{1,2}:\d{2}) )?(· )?(\d{4})\. (\d{1,2})\. (\d{1,2})\. · 조회$/))) {
      const pm = m[1] === "오후", time = m[1] ? pick((pm ? "午後" : "午前") + m[2], (pm ? "下午" : "上午") + m[2], m[2] + (pm ? " PM" : " AM")) + " " : "";
      return time + (m[3] || "") + pick(`${m[4]}年${m[5]}月${m[6]}日 · 表示`, `${m[4]}年${m[5]}月${m[6]}日 · 浏览`, `${MONTHS[m[5] - 1]} ${m[6]}, ${m[4]} · Views`);
    }
    if ((m = value.match(/^(\d{4})년 (\d{1,2})월에 가입함$/))) return pick(`${m[1]}年${m[2]}月に登録`, `${m[1]}年${m[2]}月加入`, `Joined ${MONTHS[m[2] - 1]} ${m[1]}`);
    if ((m = value.match(/^팔로워 ([\d.,]+)명$/))) return pick(`フォロワー${m[1]}人`, `${m[1]}位关注者`, `${m[1]} followers`);
    if ((m = value.match(/^(카카오톡) (\d[\d.]*)$/))) return pick("カカオトーク", "KakaoTalk", "KakaoTalk") + " " + m[2];
    if ((m = value.match(/^(.+)\u3000✓$/))) { const label = I18N.t(m[1]); if (label !== m[1]) return label + "\u3000✓"; }
    if ((m = value.match(/^(.+) 오픈채팅에 참여한 기록이 없습니다\.$/))) return pick("参加したオープンチャットはありません。", "没有参加过的公开聊天。", "You haven’t joined any open chats.");
    if ((m = value.match(/^(신유 [\dX-]+) 외 (\d+)명$/))) return pick(`${m[1].replace("신유", "シンユ")} 他${m[2]}人`, `${m[1].replace("신유", "申惟")} 等${+m[2] + 1}人`, `${m[1].replace("신유", "Shinyu")} and ${m[2]} others`);

    const me = typeof playerId === "function" ? "@" + playerId() : "";
    if (me.length > 1 && value.includes(me)) {
      if (!meRows) meRows = new Map(rows.filter(row => row[0].includes("{me}")).map(row => [row[0].replace(/\s+/g, " "), row]));
      const row = meRows.get(value.replaceAll(me, "{me}").replace(/\s+/g, " ").trim());
      const text = row?.[["ja", "zh-CN", "en"].indexOf(locale) + 1];
      if (text) return (value.includes("\n") ? text : text.replace(/\n/g, " ")).replaceAll("{me}", me);
    }
    return undefined;
  }
  let meRows;
  for (const [column, locale] of ['ja', 'zh-CN', 'en'].entries()) {
    const translations = Object.create(null);
    for (const row of rows) {
      const [source] = row;
      const translated = row[column + 1];
      if (translated === null) continue;
      translations[source] = translated;

      const lines = source.split('\n');
      const localized = translated.split('\n');
      if (lines.length > 1 && lines.length === localized.length) {
        lines.forEach((text, i) => {
          if (text && localized[i] && !Object.hasOwn(translations, text)) translations[text] = localized[i];
        });
      }
    }
    I18N.register(locale, translations);
    if (typeof ST_NOTES !== "undefined") {
      const memo = new Map(memoRows.map(row => [row[0], row[column + 1]])), whole = Object.create(null);
      for (const [id, , , text] of ST_NOTES) {
        if (!text || !text.split("\n").some(line => memo.has(line))) continue;
        whole[text] = text.split("\n").map(line => memo.get(line) ?? line).join("\n");
      }
      I18N.register(locale, whole);
    }
  }
  document.documentElement.dataset.s2Story = "";

  I18N.apply(document.querySelector(".glass"));
  window.S2_TRANSLATE_INTRO?.();
})();
