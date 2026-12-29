-- 사이트에 들어온 기기(계정을 안 만들어도 센다). id 는 그 브라우저가 스스로 만든 무작위 번호이고, 다른 정보는 받지 않는다.
CREATE TABLE site (
  id       TEXT PRIMARY KEY,
  first_at INTEGER NOT NULL,
  at       INTEGER NOT NULL,             -- 마지막 접속(30분에 한 번만 온다)
  web      INTEGER NOT NULL DEFAULT 0,   -- 브라우저로 연 적 있음
  app      INTEGER NOT NULL DEFAULT 0,   -- 홈 화면 앱으로 연 적 있음
  acct     INTEGER NOT NULL DEFAULT 0    -- 게임 계정이 있음
) WITHOUT ROWID;
