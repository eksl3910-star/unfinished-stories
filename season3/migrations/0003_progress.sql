-- 관리자 집계(worker/stats.js)용 요약. 진행 기록 원본(accounts.data)은 커서 집계할 때마다 읽으면 게임이 느려지므로,
-- 기록이 올라올 때 필요한 숫자만 따로 적어 둔다. 이름·생일·대화는 넣지 않는다.
CREATE TABLE progress (
  id       TEXT PRIMARY KEY,             -- accounts.id
  first_at INTEGER NOT NULL,             -- 계정을 만든 때
  at       INTEGER NOT NULL,             -- 마지막으로 기록이 올라온 때
  ch       INTEGER NOT NULL DEFAULT 0,   -- 지금 장(1~5), 0 = 이야기 밖
  best     INTEGER NOT NULL DEFAULT 0,   -- 가장 멀리 간 곳(0 시작 전, 1~5 장, 6 엔딩)
  endings  TEXT NOT NULL DEFAULT '[]',   -- 본 엔딩
  runs     INTEGER NOT NULL DEFAULT 0,   -- 끝까지 본 횟수
  lang     TEXT NOT NULL DEFAULT 'ko'
) WITHOUT ROWID;
-- 그날 접속한 사람(날짜 = 한국 시각 기준 1970-01-01 부터의 날수)
CREATE TABLE visits (day INTEGER NOT NULL, id TEXT NOT NULL, PRIMARY KEY (day, id)) WITHOUT ROWID;
