/* 예시 대본. 원래 이야기 대신 넣은 짧은 견본이다. 쓰는 모양은 public/s3-script.js 머리말 참고.
   대화방 아이디(jh, dh, eq, sb, mom, yj, bank)는 화면 코드가 그대로 쓰므로 이름만 바꾸고 아이디는 두는 편이 안전하다. */
// 새 버전이 올라오기 전에 켜 둔 화면이면(index.html 의 S3_BUILD 없음) 새로 연다. 두 번까지만
if (typeof document !== 'undefined' && !window.S3_BUILD && !(+sessionStorage.s3Old >= 2)) { sessionStorage.s3Old = (+sessionStorage.s3Old || 0) + 1; location.reload(); }
window.S3_STORY = {
  title: '예시 이야기',
  version: 'sample-1',
  jhCode: '1234',
  youtube: {},
  vars: { heart: 0 },
  linkClues: [],
  dhClues: [],
  threads: {
    dh: { name: '친구 B', app: '계산기', phone: 'second', style: 'secret' },
    eq: { name: '=', app: '계산기', phone: 'second', style: 'secret' },
    jh: { name: '친구 A', app: '카카오톡', phone: 'main', style: 'kakao' },
    sb: { name: '친구 C', app: '카카오톡', phone: 'main', style: 'kakao' },
    mom: { name: '가족', app: '카카오톡', phone: 'main', style: 'kakao' },
    yj: { name: '친구 D', app: '카카오톡', phone: 'main', style: 'kakao' },
    bank: { name: '은행', app: '카카오톡', phone: 'main', style: 'kakao' },
  },
  phones: {
    second: [
      { label: '메시지', glyph: '=', color: '#ff9f0a', threads: ['dh', 'eq'] },
      { label: '사진', glyph: '◐', color: '#ff375f', view: 'photos' },
      { label: '메모', glyph: '✎', color: '#ffd60a', view: 'notes' },
    ],
    main: [
      { label: '카카오톡', glyph: 'K', color: '#3c1e1e', threads: ['jh', 'sb', 'mom', 'yj', 'bank'] },
      { label: 'X', glyph: 'X', color: '#111', view: 'x' },
      { label: '사진', glyph: '◐', color: '#ff375f', view: 'photos' },
    ],
  },
  // 이야기가 시작되기 전의 대화. '# 날짜', '< 상대', '> 나'
  past: {
    jh: ['# 12월 20일 금요일 오후 9:15', '< 화요일에 시간 돼?', '> 응 저녁은 비어 있어'],
    dh: ['# 12월 21일 토요일 오후 3:00', '< 여기는 두 번째 휴대폰의 대화방이야'],
  },
  chapters: [
    {
      id: 'c1',
      title: '첫 번째 장',
      clock: '12월 24일 오후 5:52',
      beats: [
        { msg: 'jh', lines: ['안녕 이건 예시 메시지야', '답을 하나 골라 봐'] },
        {
          ask: 'jh',
          options: [
            { text: '반갑게 인사하기', say: '안녕! 잘 보여', fx: { add: { heart: 1 }, flag: 'friendly' }, reply: ['다행이다'] },
            { text: '짧게 답하기', say: '응', reply: ['그래'] },
          ],
        },
      ],
    },
    {
      id: 'c2',
      title: '두 번째 장',
      clock: '12월 24일 오후 8:10',
      beats: [
        { msg: 'jh', lines: ['두 번째 장이 시작됐어'] },
        { when: (q) => q.flag('friendly'), then: [{ msg: 'jh', lines: ['아까 인사해 줘서 고마워'] }], else: [{ msg: 'jh', lines: ['아까는 바빴나 보네'] }] },
        { ask: 'jh', options: [{ text: '이야기 끝내기', say: '이제 끝내자', reply: ['그래 또 봐'] }] },
        { ending: 'auto' },
      ],
    },
  ],
  // 위에서부터 when 이 참인 첫 결말이 나온다. 마지막 것은 항상 참이어야 한다
  endings: [
    { id: 'friendly', title: '반가운 결말', when: (q) => q.v.heart > 0, last: [{ msg: 'jh', lines: ['반가웠어'] }] },
    { id: 'plain', title: '보통 결말', when: () => true, last: [{ msg: 'jh', lines: ['잘 지내'] }] },
  ],
  art: [],
};
