-- 게임 속 'Apple 계정'(아이디@icloud.com 모양). 다른 기기에서 로그인해 진행 기록을 불러오기 위해 둔다.
-- 암호는 PBKDF2 해시만, 로그인 토큰도 SHA-256 해시만 저장한다. data 는 그 폰의 게임 저장값(JSON, 기기별 값 제외).
CREATE TABLE accounts (
  id         TEXT PRIMARY KEY,          -- 아이디(소문자). 화면에는 뒤에 @icloud.com 을 붙여 보인다
  salt       TEXT NOT NULL,
  hash       TEXT NOT NULL,
  token      TEXT NOT NULL,             -- 마지막 로그인 토큰의 SHA-256
  data       TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
