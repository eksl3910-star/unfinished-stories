// 서버가 보낼 수 있는 알림 이벤트. 실제 문구는 폰 안의 public/events.js 가 만든다(서버는 이벤트 이름만 보낸다).
// 두 파일의 키는 tools/verify.mjs 가 맞는지 확인한다.

export const OPEN_EVENTS = ['open1', 'open2'];          // 0시 예고편 두 줄
export const SETUP_EVENTS = ['setup', 'setup_late'];    // 개통 확인 알림(0시 전 / 후)

// 플레이 중 앱을 비우면 몇 분 뒤 오는 연락. 폰이 /api/arm 으로 예약한다.
export const NUDGE_EVENTS = [
  'jh_where',
  'jh_sleep',
  'jh_found1',
  'jh_found2',
  'dh_photo',
  'dh_wait',
  'sb_phone',
  'x_trend',
];

export const ALL_EVENTS = [...OPEN_EVENTS, ...SETUP_EVENTS, ...NUDGE_EVENTS];
