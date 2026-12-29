
(()=>{
const T=[['입장문_1차안.pdf','声明文_第1案.pdf','声明文_第1稿.pdf'],
['입장문_1차안_가림.pdf','声明文_第1案_黒塗り.pdf','声明文_第1稿_遮挡.pdf'],
['대외비','社外秘','对外保密'],
['내부 검토용 · 1차안','社内検討用 · 第1案','内部审核用 · 第1稿'],
['아티스트 관련 온라인 게시물에 대한 입장','アーティストに関するオンライン上の投稿についての見解','关于艺人相关网络帖子的立场'],
['문서번호','文書番号','文件编号'],
['작성','作成','撰写'],
['작성 일시','作成日時','撰写时间'],
['게시 예정','掲載予定','预计发布'],
['검토 요청','確認依頼','审核请求'],
['홍보팀 김수현','広報チーム キム・スヒョン','宣传组 金秀贤'],
['2026.11.01 (일) 20:04','2026.11.01 (日) 20:04','2026.11.01 (周日) 20:04'],
['위버스 공지 · 21:00','Weverseお知らせ · 21:00','Weverse 公告 · 21:00'],
['본인 확인','本人確認','本人确认'],
['금일 온라인상에서 확산 중인 당사 아티스트 TWS 신유 관련 사진 및 교제설에 대해 말씀드립니다.','本日オンライン上で拡散している当社アーティスト TWS シンユに関する写真および交際説についてお知らせいたします。','就今日在网上扩散的本公司艺人 TWS 申惟相关照片及交往传闻，特此说明。'],
['현재 확산 중인 아티스트의 교제설은 사실이 아닙니다. 사진 속 인물은 아티스트와 오래 알고 지낸 지인입니다.','現在拡散しているアーティストの交際説は事実ではありません。写真の人物はアーティストと長く付き合いのある知人です。','目前流传的艺人交往传闻并不属实。照片中的人物是与艺人相识多年的熟人。'],
['당사는 일반인의 사적인 사진이 본인의 동의 없이 유포되고 있는 상황을 엄중히 보고 있습니다. 아티스트와 사진 속 인물에 대한 추측성 게시물의 작성 및 유포를 자제해 주시기 바랍니다.','当社は、一般の方の私的な写真が本人の同意なく拡散されている状況を重く受け止めております。アーティストおよび写真の人物に関する憶測の投稿の作成・拡散はお控えください。','本公司严正关注普通人的私人照片在未经本人同意的情况下被传播的情况。请勿撰写及传播关于艺人和照片中人物的揣测性帖子。'],
['감사합니다.','ありがとうございます。','谢谢。'],
['확인','確認','确认'],
['본 문서는 내부 검토용으로 외부 유출 및 무단 전재를 금합니다. 문구는 검토 결과에 따라 변경될 수 있습니다.','本文書は社内検討用であり、外部への流出および無断転載を禁じます。文言は検討結果により変更される場合があります。','本文件仅供内部审核，禁止外泄及擅自转载。措辞可能根据审核结果变更。'],
['계정','アカウント','账户'],
['계정 비활성화','アカウントを一時停止','停用账户'],
['로그인','ログイン','登录'],
['다른 계정으로 전환','別のアカウントに切り替え','切换到其他账户'],
['취소','キャンセル','取消'],
['공유','共有','分享'],
['카카오톡','カカオトーク','KakaoTalk'],
['사진','写真','照片'],
['사진 없음','写真なし','没有照片'],
['사진 보내기','写真を送る','发送照片'],
['보내기','送信','发送'],
['앨범','アルバム','相簿'],
['사진 봤어','写真見たよ','看到照片了'],
['카메라','カメラ','相机'],
['위치','位置情報','位置'],
['접근이 거부되어 사용할 수 없습니다','アクセスが拒否されたため使用できません','访问被拒绝，无法使用'],
['공감 추가','リアクションを追加','添加表情回应'],
['처음부터 다시 하기','最初からやり直す','从头开始'],
['다시 하기','やり直す','重新开始']];
const ja={},zh={};for(const [ko,j,z] of T){ja[ko]=j;zh[ko]=z;for(const [i,line] of ko.split('\n').entries()){if(ko.includes('\n')){ja[line]=j.split('\n')[i];zh[line]=z.split('\n')[i];}}}

{const AT=[
 ['가상 홈 버튼 (AssistiveTouch)','仮想ホームボタン（AssistiveTouch）','虚拟主屏幕按钮 (AssistiveTouch)','Virtual Home button (AssistiveTouch)'],
 ['화면에 떠 있는 회색 버튼을 눌러 홈 화면으로 갈 수 있어요. 나중에 설정 → 손쉬운 사용에서 바꿀 수 있어요.','画面に浮かぶグレーのボタンを押すとホーム画面に戻れます。あとから 設定 → アクセシビリティ で変更できます。','点屏幕上的灰色悬浮按钮即可回到主屏幕。之后可以在 设置 → 辅助功能 中更改。','Tap the gray button on the screen to go to the home screen. You can change this later in Settings → Accessibility.'],
 ['갤럭시 등 안드로이드 휴대폰이라면 켜는 것을 권장해요. 나중에 설정 → 손쉬운 사용에서 바꿀 수 있어요.','Galaxyなど Android のスマートフォンならオンにするのがおすすめです。あとから 設定 → アクセシビリティ で変更できます。','如果你使用 Galaxy 等安卓手机，建议打开。之后可以在 设置 → 辅助功能 中更改。','Recommended if you are on a Galaxy or another Android phone. You can change it later in Settings → Accessibility.'],
 ['알림 센터','通知センター','通知中心','Notification Center'],
 ['제어 센터','コントロールセンター','控制中心','Control Center'],
 ['홈','ホーム','主屏幕','Home'],
 ['앱 전환','App スイッチャー','App 切换器','App Switcher'],
 ['스크린샷','スクリーンショット','截屏','Screenshot'],
 ['잠금 화면','ロック画面','锁定屏幕','Lock Screen'],

 ['암호를 잊으셨나요?','パスコードを忘れましたか？','忘记密码了吗？','Forgot your passcode?'],
 ['생일을 다시 입력하면 생일의 월·일 네 자리가 새 암호가 됩니다.','誕生日を入力し直すと、誕生日の月・日の4桁が新しいパスコードになります。','重新输入生日后，生日的月·日四位数字将成为新密码。','Enter your birthday again and its month and day (four digits) become your new passcode.'],
 ['생일 변경','誕生日を変更','更改生日','Change Birthday'],
 ['실제 긴급 통화는 휴대폰의 전화 앱에서 이용할 수 있습니다.','実際の緊急通話はスマートフォンの電話アプリで利用できます。','真实的紧急呼叫请使用手机自带的电话 App。','For real emergency calls, use your phone’s own Phone app.']];

 AT.push(['ㅇㅋ 콜','OK 乗った','好 成交','ok deal'],
['됐어','もういい','算了','forget it'],
['ㅋㅋㅋㅋ 꺼져','笑笑笑 うせろ','哈哈哈哈 滚','lmao get lost'],
['ㅋㅋㅋ 미안','笑 ごめん','哈哈 抱歉','lol sorry'],
['ㅋㅋ 몰라','笑 知らん','哈哈 不知道','lol idk'],
['뭘','何が','谢什么','for what'],
['괜찮아','大丈夫','没事','it’s okay'],
['알았어','わかった','知道了','okay'],
['알아','わかってる','我知道','I know'],
['그래도','それでも','即便如此','still'],
['그래','うん','好啊','yeah'],
['ㅇㅋ','OK','好','ok'],
['해피','ハッピー','圆满','Happy'],
['승소','勝訴','胜诉','Won the Case'],
['냈어?','出した？','交了？','you filed?'],
['사이트','サイト','网站','Sites'],
['대한민국 법원 전자소송','大韓民国裁判所 電子訴訟','大韩民国法院 电子诉讼','Korean Courts e-Filing'],
['소장 등 소송 서류를 인터넷으로 제출하고, 사건 진행 상황과 기록을 확인할 수 있습니다.','訴状などの訴訟書類をインターネットで提出し、事件の進行状況と記録を確認できます。','可在网上提交起诉状等诉讼文书，并查看案件进展和记录。','File complaints and other court papers online, and follow your case and its records.'],
['대한민국 법원','大韓民国裁判所','大韩民国法院','Korean Courts'],
['전자소송','電子訴訟','电子诉讼','e-Filing'],
['전자소송은 인터넷으로 소장 등 서류를 제출하고 사건 기록을 열람할 수 있는 서비스입니다. 24시간 제출할 수 있으며 인지액이 10% 감액됩니다.','電子訴訟は、インターネットで訴状などの書類を提出し、事件記録を閲覧できるサービスです。24時間提出でき、印紙代が10%減額されます。','电子诉讼是可在网上提交起诉状等文书并查阅案件记录的服务。可24小时提交，诉讼费减免10%。','e-Filing lets you submit complaints and other papers online and read your case records. You can file 24 hours a day, and court stamp fees are 10% lower.'],
['서류제출','書類提出','提交文书','Submit Papers'],
['소장 작성 · 제출','訴状の作成・提出','撰写·提交起诉状','Write & file a complaint'],
['나의 사건','マイ事件','我的案件','My Cases'],
['진행 상황 · 기록 열람','進行状況・記録閲覧','进展·查阅记录','Status & records'],
['송달문서 확인','送達文書の確認','查看送达文书','Served Documents'],
['법원이 보낸 문서','裁判所からの文書','法院发出的文书','Papers from the court'],
['납부 안내','納付案内','缴费指南','Fees'],
['인지액 · 송달료','印紙代・送達料','诉讼费·送达费','Stamp & service fees'],
['로그인','ログイン','登录','Log In'],
['전자소송을 이용하려면 본인 인증이 필요합니다. 휴대폰 간편인증을 선택해 주세요.','電子訴訟を利用するには本人認証が必要です。携帯の簡単認証を選んでください。','使用电子诉讼需要实名认证。请选择手机简易认证。','You need to verify your identity to use e-Filing. Choose a phone sign-in.'],
['카카오톡 간편인증','カカオトーク簡単認証','KakaoTalk简易认证','KakaoTalk sign-in'],
['휴대폰에서 인증을 완료하면 자동으로 로그인됩니다.','携帯で認証を完了すると自動でログインします。','在手机上完成认证后将自动登录。','Finish on your phone and you’ll be signed in automatically.'],
['소장 작성','訴状作成','撰写起诉状','Write a Complaint'],
['사건 정보','事件情報','案件信息','Case Details'],
['손해배상(기)','損害賠償（その他）','损害赔偿（其他）','Damages (other)'],
['정정보도 등 청구','訂正報道等請求','更正报道等请求','Correction claim'],
['원고','原告','原告','Plaintiff'],
['피고','被告','被告','Defendant'],
['관할 법원','管轄裁判所','管辖法院','Court'],
['서울중앙지방법원','ソウル中央地方裁判所','首尔中央地方法院','Seoul Central District Court'],
['플레디스 엔터테인먼트 주식회사','PLEDISエンターテインメント株式会社','PLEDIS娱乐株式会社','PLEDIS Entertainment Co., Ltd.'],
['청구 취지','請求の趣旨','诉讼请求','Relief Sought'],
['피고는 원고에게 30,000,000원 및 이에 대한 지연손해금을 지급하라.','被告は原告に対し、30,000,000ウォンおよびこれに対する遅延損害金を支払え。','被告应向原告支付30,000,000韩元及相应的迟延损害赔偿金。','The defendant shall pay the plaintiff KRW 30,000,000 plus late-payment damages.'],
['피고는 공식 채널에 정정 보도문을 게시하라.','被告は公式チャンネルに訂正文を掲載せよ。','被告应在官方渠道发布更正声明。','The defendant shall post a correction on its official channels.'],
['소송비용은 피고가 부담한다.','訴訟費用は被告の負担とする。','诉讼费用由被告承担。','Court costs shall be borne by the defendant.'],
['청구 원인','請求の原因','事实与理由','Grounds'],
['1. 피고는 2026년 10월 31일 공식 채널에 "아티스트를 따라다닌 사생팬"이라는 취지의 공지를 게시하며 원고를 특정할 수 있는 사진을 함께 언급하였습니다.\n2. 원고는 아티스트를 따라다닌 사실이 없으며, 공지 이후 원고의 신상과 사진이 X(트위터) 등에서 퍼져 극심한 피해를 입었습니다.\n3. 원고는 정정을 여러 차례 요구하였으나 피고는 이를 거부하였습니다.\n4. 이에 피고의 명예훼손에 대한 손해배상과 정정 보도문 게시를 구합니다.',
  '1. 被告は2026年10月31日、公式チャンネルに「アーティストを付け回した私生ファン」という趣旨の告知を掲載し、原告を特定できる写真に言及しました。\n2. 原告はアーティストを付け回した事実はなく、告知以降、原告の身元と写真がX（Twitter）などで拡散し、甚大な被害を受けました。\n3. 原告は訂正を何度も求めましたが、被告はこれを拒否しました。\n4. よって、被告の名誉毀損に対する損害賠償と訂正文の掲載を求めます。',
  '1. 被告于2026年10月31日在官方渠道发布公告，称有“跟踪艺人的私生饭”，并提及可识别原告身份的照片。\n2. 原告从未跟踪艺人。公告发布后，原告的个人信息和照片在X（推特）等平台扩散，遭受严重损害。\n3. 原告多次要求更正，被告均予拒绝。\n4. 为此，请求判令被告就名誉侵权赔偿损失并发布更正声明。',
  '1. On 31 October 2026 the defendant posted a notice on its official channels describing “a stalker fan who followed the artist,” referring to photos that identify the plaintiff.\n2. The plaintiff never followed the artist. After the notice, the plaintiff’s personal details and photos spread on X (Twitter) and elsewhere, causing serious harm.\n3. The plaintiff asked for a correction several times; the defendant refused.\n4. The plaintiff therefore seeks damages for defamation and the posting of a correction.'],
['다음 · 증거 첨부','次へ・証拠添付','下一步·附上证据','Next · Evidence'],
['증거 첨부','証拠添付','附上证据','Attach Evidence'],
['증거 보완','証拠補完','补充证据','Add Evidence'],
['주장을 뒷받침하는 사진·캡처를 선택하세요. 선택한 순서대로 갑 제○호증 번호가 붙습니다.','主張を裏付ける写真・キャプチャを選んでください。選んだ順に甲第○号証の番号が付きます。','请选择能支持主张的照片或截图。将按选择顺序编为原告证据○号。','Choose photos and screenshots that back up your claim. They are numbered as exhibits in the order you pick them.'],
['첨부한 증거','添付した証拠','已附证据','Exhibits attached:'],
['아직 첨부한 증거가 없습니다.','まだ添付した証拠はありません。','尚未附上证据。','No exhibits yet.'],
['소속사 공지 캡처','事務所告知のキャプチャ','经纪公司公告截图','Screenshot of the agency notice'],
['X(트위터) 게시물 캡처','X（Twitter）投稿のキャプチャ','X（推特）帖子截图','Screenshot of X (Twitter) posts'],
['위버스 공지 캡처','Weverse告知のキャプチャ','Weverse公告截图','Screenshot of a Weverse notice'],
['인스타그램 화면 캡처','Instagram画面のキャプチャ','Instagram页面截图','Instagram screenshot'],
['카카오톡 대화 캡처','カカオトークのトークキャプチャ','KakaoTalk聊天截图','KakaoTalk chat screenshot'],
['화면 캡처','画面キャプチャ','屏幕截图','Screenshot'],
['유포된 제보 사진','拡散された情報提供写真','被传播的爆料照片','The leaked tip photo'],
['교제 사실을 보여 주는 사진','交際の事実を示す写真','能证明交往事实的照片','Photo showing the relationship'],
['사진','写真','照片','Photo'],
['증거 보완 제출','証拠補完を提出','提交补充证据','Submit Added Evidence'],
['다음 · 비용 납부','次へ・費用納付','下一步·缴费','Next · Pay Fees'],
['나의 사건으로','マイ事件へ','返回我的案件','Back to My Cases'],
['이전','前へ','上一步','Back'],
['인지액은 소가에 따라, 송달료는 당사자 수에 따라 정해집니다. 소장을 작성하면 납부할 금액이 계산됩니다.','印紙代は訴額に、送達料は当事者の数によって決まります。訴状を作成すると納付額が計算されます。','诉讼费按诉讼标的额、送达费按当事人人数确定。撰写起诉状后将计算应缴金额。','Stamp fees depend on the claim amount and service fees on the number of parties. They are worked out once you write the complaint.'],
['비용 납부','費用納付','缴纳费用','Pay Fees'],
['소가','訴額','诉讼标的额','Claim amount'],
['인지액 (전자소송 10% 감액)','印紙代（電子訴訟10%減額）','诉讼费（电子诉讼减免10%）','Stamp fee (10% e-Filing discount)'],
['송달료 (당사자 2명 × 15회분)','送達料（当事者2名×15回分）','送达费（当事人2人×15次）','Service fee (2 parties × 15)'],
['합계','合計','合计','Total'],
['가상계좌로 납부한 뒤 납부 확인을 누르면 소장이 제출됩니다.','仮想口座で納付してから「納付確認」を押すと訴状が提出されます。','通过虚拟账户缴费后点击“确认缴费”即可提交起诉状。','Pay into the virtual account, then tap confirm and the complaint is filed.'],
['가상계좌','仮想口座','虚拟账户','Virtual account'],
['납부 확인 및 소장 제출','納付確認と訴状提出','确认缴费并提交起诉状','Confirm Payment & File'],
['납부 확인 중입니다.','納付を確認しています。','正在确认缴费。','Checking your payment.'],
['소장이 접수되었습니다','訴状が受理されました','起诉状已受理','Your complaint has been filed'],
['사건 진행 상황은 나의 사건에서 확인할 수 있습니다.','事件の進行状況はマイ事件で確認できます。','可在“我的案件”中查看案件进展。','Follow the case under My Cases.'],
['법원','裁判所','法院','Court'],
['사건번호','事件番号','案件编号','Case no.'],
['사건명','事件名','案由','Case'],
['제출 증거','提出証拠','已交证据','Exhibits'],
['진행 중인 사건이 없습니다.','進行中の事件はありません。','没有进行中的案件。','No open cases.'],
['상태','状態','状态','Status'],
['보정명령','補正命令','补正命令','Order to amend'],
['진행 중','進行中','进行中','In progress'],
['진행 내용','進行内容','进展记录','Timeline'],
['소장 접수','訴状受理','起诉状受理','Complaint filed'],
['인지·송달료 납부 확인','印紙代・送達料の納付確認','诉讼费·送达费缴纳确认','Fees paid'],
['증거 보완 필요','証拠補完が必要','需要补充证据','More evidence needed'],
['소장 부본 송달','訴状副本の送達','送达起诉状副本','Copy served'],
['피고에게 송달','被告に送達','已送达被告','Served on the defendant'],
['증거 보완서 제출','証拠補完書の提出','提交证据补充书','Added evidence submitted'],
['제출한 증거','提出した証拠','已提交的证据','Submitted exhibits'],
['재판장 명령: 원고는 피고의 공지와 그로 인한 피해(게시물 확산 등)를 입증할 자료를 보완하여 제출하십시오.','裁判長命令：原告は、被告の告知とそれによる被害（投稿の拡散など）を立証する資料を補完して提出すること。','审判长命令：原告应补充提交能证明被告公告及由此造成损害（如帖子扩散等）的材料。','Order of the presiding judge: the plaintiff shall submit further material proving the defendant’s notice and the harm it caused (such as posts spreading it).'],
['증거 보완하기','証拠を補完する','补充证据','Add Evidence'],
['신한은행','新韓銀行','新韩银行','Shinhan Bank'],
['개인정보처리방침','プライバシーポリシー','隐私政策','Privacy Policy'],
['날씨 조회를 위해 위도·경도를 소수 둘째 자리로 반올림하여 Open-Meteo에 전송합니다. 날씨 지도를 열면 같은 좌표가 OpenStreetMap에도 전송됩니다. 나의 찾기를 열면 현재 위치 주변 지도를 불러오기 위해 그 지역의 지도 이미지를 Esri(ArcGIS)에 요청합니다. 실제 기기나 사람의 위치를 조회·공유하지 않으며, 좌표는 저장하지 않습니다.',
  '天気の取得のため、緯度・経度を小数第2位に丸めてOpen-Meteoに送信します。天気の地図を開くと、同じ座標がOpenStreetMapにも送信されます。「探す」を開くと、現在地周辺の地図を表示するため、その地域の地図画像をEsri（ArcGIS）に要求します。実際の端末や人の位置を取得・共有することはなく、座標は保存しません。',
  '查询天气时，经纬度会四舍五入至小数点后两位后发送给Open-Meteo。打开天气地图时，同一坐标也会发送给OpenStreetMap。打开“查找”时，为显示当前位置周边的地图，会向Esri（ArcGIS）请求该地区的地图图片。不会查询或共享真实设备或人员的位置，也不会保存坐标。',
  'To retrieve weather, your latitude and longitude are rounded to two decimal places and sent to Open-Meteo. Opening the weather map also sends those coordinates to OpenStreetMap. Opening Find My requests map images of the area around your current location from Esri (ArcGIS). It does not locate or share the location of real devices or people, and coordinates are not saved.'],
['인용','引用','引用','Quotes'],
['아직 인용이 없습니다','まだ引用はありません','还没有引用','No quotes yet']);
 const ja2={},zh2={},en2={};for(const [k,j,z,e] of AT){ja2[k]=j;zh2[k]=z;en2[k]=e;}
 I18N.register('ja',ja2);I18N.register('zh-CN',zh2);I18N.register('en',en2);}

if(typeof STORY_NEWS!=='undefined'&&typeof stDayDate==='function'){const jaNews={},rep={},out={};
 const num=v=>String(v).replace(/^([\d.]+)천$/,'$1千').replace(/^([\d.]+)만$/,'$1万');
 for(const n of STORY_NEWS){try{const d=stDayDate(n.day||0),date=`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')} ${n.time}`;
  if(rep[n.reporter])jaNews[`${n.reporter} · 입력 ${date}`]=`${rep[n.reporter]} · 入力 ${date}`;
  if(out[n.outlet]){jaNews[`ⓒ ${n.outlet}, 무단전재 및 재배포 금지`]=`ⓒ ${out[n.outlet]}　無断転載・再配布禁止`;jaNews[`ⓒ ${n.outlet}, 무단 전재 및 재배포 금지`]=`ⓒ ${out[n.outlet]}　無断転載・再配布禁止`;}
  if(Array.isArray(n.comments)){jaNews['댓글 '+n.comments.length*137]='コメント '+n.comments.length*137;for(const c of n.comments)if(c&&c[1]!==undefined)jaNews['👍 '+c[1]]='👍 '+num(c[1]);}}catch(e){}}
 I18N.register('ja',jaNews);}

{const JA=Object.assign({},typeof JA_UI!=='undefined'?JA_UI:{},typeof JA_APPS!=='undefined'?JA_APPS:{},typeof JA_LAST!=='undefined'?JA_LAST:{}),jaShops={};
 for(const n of ['BHC 연희점','바다품은굴 본점','방어한상 마포점','노랑통닭 망원점','엽기떡볶이 합정점','연어한판'])if(typeof JA[n]==='string')jaShops[n+' ›']=JA[n]+' ›';I18N.register('ja',jaShops);}

if(typeof ZH_CN!=='undefined')for(const k of Object.keys(zh))if(ZH_CN[k]!==undefined)delete zh[k];
I18N.register('ja',ja);I18N.register('zh-CN',zh);

if(typeof zhFormat==='function'){const zf0=zhFormat;const ap=h=>h==='오전'?'上午':'下午';const unit={개월:'个月',년:'年',일:'天',주:'周',시간:'小时',분:'分钟'};
 zhFormat=function(text,t){const out=zf0(text,t);if(out!==text)return out;const s=text.trim();let m;
  if((m=s.match(/^(.+) · 조회수 ([\d.]+)(만)?회 · (\d+)(개월|년|일|주|시간|분) 전$/)))return t(m[1])+' · '+m[2]+(m[3]?'万':'')+'次观看 · '+m[4]+unit[m[5]]+'前';
  if((m=s.match(/^(\d+)(개월|주|년) 전$/)))return m[1]+unit[m[2]]+'前';
  if((m=s.match(/^(\d+)(분|시간|일) 전$/)))return m[1]+unit[m[2]]+'前';
  if((m=s.match(/^([\d.]+\([\d,]+\)) · 최소주문 ([\d,]+)원 ·$/)))return m[1]+' · 最低起送 '+m[2]+'韩元 ·';
  if((m=s.match(/^배달비 ([\d,]+)원$/)))return '配送费 '+m[1]+'韩元';
  if((m=s.match(/^([\d,]+)원( × \d+)?$/)))return m[1]+'韩元'+(m[2]||'');
  if((m=s.match(/^(\d+)개의 (메모|연락처|탭)$/)))return m[1]+({메모:'条备忘录',연락처:'个联系人',탭:'个标签页'}[m[2]]);
  if((m=s.match(/^(\d+)개$/)))return m[1]+'个';
  if((m=s.match(/^(\d{4})년$/)))return m[1]+'年';
  if((m=s.match(/^(\d+)월 (\d+)일 (오전|오후) (\d+:\d+)$/)))return m[1]+'月'+m[2]+'日 '+ap(m[3])+m[4];
  if((m=s.match(/^(오전|오후) (\d+)시$/)))return ap(m[1])+m[2]+'点';
  if((m=s.match(/^오늘, (\d+)월 (\d+)일$/)))return '今天，'+m[1]+'月'+m[2]+'日';
  if((m=s.match(/^게시물 ([\d.]+)(만)?개$/)))return m[1]+(m[2]?'万':'')+'条帖子';
  if((m=s.match(/^리뷰 ([\d,]+)개$/)))return '评价 '+m[1]+'条';
  if((m=s.match(/^친구 (\d+)$/)))return '好友 '+m[1];
  if((m=s.match(/^(\d+)번째 질문$/)))return '第'+m[1]+'个问题';
  if((m=s.match(/^구독자 ([\d.]+)(만)?명$/)))return '订阅者 '+m[1]+(m[2]?'万':'');
  if((m=s.match(/^(.+) 프로필$/)))return t(m[1])+' 的主页';
  if((m=s.match(/^출처: (.+)$/)))return '出处：'+m[1];
  if((m=s.match(/^(맑음|흐림|구름 많음|비|눈) (-?[\d.]+°)$/)))return ({맑음:'晴',
'흐림':'阴',
비:'雨',
눈:'雪'}[m[1]])+' '+m[2];
  if((m=s.match(/^(\d+) · (.+)$/)))return m[1]+' · '+t(m[2]);

  if((m=s.match(/^(.+ 기자) · 입력 (.+)$/)))return t(m[1])+' · 发布 '+m[2];
  if((m=s.match(/^ⓒ (.+), 무단 ?전재 및 재배포 금지$/)))return 'ⓒ '+t(m[1])+'，未经许可禁止转载及传播';
  if((m=s.match(/^댓글 ([\d,]+)$/)))return '评论 '+m[1];
  if((m=s.match(/^👍 (.+)$/)))return '👍 '+t(m[1]);

  if((m=s.match(/^(\d+)월 (\d+)일 \(([일월화수목금토])\) (오전|오후) (\d+:\d+)$/)))return m[1]+'月'+m[2]+'日 (周'+({일:'日',월:'一',화:'二',수:'三',목:'四',금:'五',토:'六'}[m[3]])+') '+ap(m[4])+m[5];

  if((m=s.match(/^(.+)님 외 ([\d,]+)명$/)))return m[1]+' 等'+m[2]+'人';
  if((m=s.match(/^새 메시지 · (\d+)(일|시간|분|주)$/)))return '新消息 · '+m[1]+unit[m[2]];
  if((m=s.match(/^'(.+)' 접근 권한 필요$/)))return '需要“'+t(m[1])+'”的访问权限';

  if((m=s.match(/^(.+) ›$/))&&!/[›]/.test(m[1])){const a=t(m[1]);if(a!==m[1])return a+' ›';}

  if((m=s.match(/^"(.+)"에 대한 결과 없음$/)))return '没有“'+m[1]+'”的结果';
  if((m=s.match(/^(.+)의 (AirPods Pro|iPad|iPhone|Apple Watch|MacBook)$/)))return m[1]+'的'+m[2];
  if((m=s.match(/^(.+)에게 답장하기$/)))return '回复'+t(m[1]);
  if((m=s.match(/^(.+)에게 전화$/)))return '给'+t(m[1])+'打电话';

  if(!s.startsWith('{me}')){const k='{me} '+s,r=t(k);if(r!==k&&!/[가-힣]/.test(r))return r.replace(/^\{me\}\s*/,'');}

  if((m=s.match(/^([^:：\n]{1,24}): (.+)$/))){const a=t(m[1]),b=t(m[2]);if(!/[가-힣]/.test(a+b))return a+'：'+b;}
  return text;};}

if(typeof enFormat==='function'){const ef0=enFormat;const ap=h=>h==='오전'?'AM':'PM';const day={일:'Sun',월:'Mon',화:'Tue',수:'Wed',목:'Thu',금:'Fri',토:'Sat'};const mon=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 enFormat=function(text,t){const s=text.trim();let m;

  if((m=s.match(/^([\d.]+\([\d,]+\)) · 최소주문 ([\d,]+)원 ·$/)))return m[1]+' · Min. ₩'+m[2]+' ·';
  if((m=s.match(/^(오전|오후) (\d+:\d+) · (.+)$/))){const a=t('· '+m[3]),b=t(m[3]);const note=/[가-힣]/.test(b)&&!/[가-힣]/.test(a)?a.replace(/^·\s*/,''):b;return m[2]+' '+ap(m[1])+' · '+note;}
  if((m=s.match(/^(.+) ›$/))&&!/[›]/.test(m[1])){const a=t(m[1]);if(a!==m[1])return a+' ›';}
  if((m=s.match(/^(.+) 기자 · 입력 (.+)$/)))return 'By '+t(m[1]+' 기자').replace(/^(Reporter |By )/,'').replace(/ reporter$/i,'')+' · '+m[2];
  if((m=s.match(/^ⓒ (.+), 무단 ?전재 및 재배포 금지$/)))return '© '+t(m[1])+'. All rights reserved.';
  if((m=s.match(/^댓글 ([\d,]+)$/)))return m[1]+' comments';
  if((m=s.match(/^👍 ([\d.]+)천$/)))return '👍 '+m[1]+'K';
  if((m=s.match(/^👍 ([\d.]+)만$/)))return '👍 '+String(Math.round(Number(m[1])*100)/10)+'K';
  if((m=s.match(/^(\d+)월 (\d+)일 \(([일월화수목금토])\) (오전|오후) (\d+:\d+)$/)))return day[m[3]]+', '+mon[Number(m[1])-1]+' '+m[2]+' · '+m[5]+' '+ap(m[4]);
  if((m=s.match(/^(.+)님 외 ([\d,]+)명$/)))return m[1]+' and '+m[2]+' others';
  if((m=s.match(/^새 메시지 · (\d+)(일|시간|분|주)$/)))return 'New message · '+m[1]+({일:'d',시간:'h',분:'m',주:'w'}[m[2]]);
  if((m=s.match(/^(.+)의 (AirPods Pro|iPad|iPhone|Apple Watch|MacBook)$/)))return m[1]+'’s '+m[2];
  if((m=s.match(/^(맑음|흐림|구름 많음|비|눈) (-?[\d.]+°)$/)))return ({맑음:'Clear',
'흐림':'Cloudy',
비:'Rain',
눈:'Snow'}[m[1]])+' '+m[2];
  if((m=s.match(/^(.+) · 조회수 ([\d.]+)(만)?회 · (\d+)(개월|년|일|주|시간|분) 전$/))){const c=new Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1}).format(Number(m[2])*(m[3]?10000:1)),u={개월:'month',년:'year',일:'day',주:'week',시간:'hour',분:'minute'}[m[5]];return t(m[1])+' · '+c+' views · '+m[4]+' '+u+(m[4]==='1'?'':'s')+' ago';}
  return ef0(text,t);};}
})();
