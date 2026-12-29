-- 푸시 구독. 서버에는 구독 정보·시간대·언어만 둔다(닉네임·생일·플레이 기록은 폰 안에만).
CREATE TABLE subs (
  id         TEXT PRIMARY KEY,          -- 서버가 만든 무작위 토큰. 폰이 arm/test 요청에 쓴다
  endpoint   TEXT NOT NULL UNIQUE,
  p256dh     TEXT NOT NULL,
  auth       TEXT NOT NULL,
  tz         TEXT NOT NULL,
  lang       TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  test_at    INTEGER NOT NULL DEFAULT 0
);

-- 보낼 알림. state 0=대기, 1=큐에 넣음(batch 로 묶임), 2=보냄
-- kind: open(0시 오프닝) / nudge(앱을 비우면 오는 연락, 사용자당 대기 1개)
CREATE TABLE pushes (
  id     INTEGER PRIMARY KEY AUTOINCREMENT,
  sub_id TEXT NOT NULL,
  event  TEXT NOT NULL,
  kind   TEXT NOT NULL,
  due_at INTEGER NOT NULL,
  state  INTEGER NOT NULL DEFAULT 0,
  batch  INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX pushes_due   ON pushes(state, due_at);
CREATE INDEX pushes_batch ON pushes(batch, id);
CREATE INDEX pushes_sub   ON pushes(sub_id, kind, state);

-- 잠금화면의 "0시 대기 중 N명"
CREATE TABLE counters (k TEXT PRIMARY KEY, n INTEGER NOT NULL);
INSERT INTO counters (k, n) VALUES ('waiting', 0);
