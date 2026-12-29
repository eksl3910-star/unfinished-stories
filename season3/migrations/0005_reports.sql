-- 게임에서 난 오류와 이야기 멈춤 신고. 전에는 Workers 로그에만 남아 지난 것을 볼 수 없었다. 종류마다 최근 1,000건만 남긴다(worker/stats.js)
CREATE TABLE IF NOT EXISTS reports (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL,       -- error·rejection·img·stall·worker-error·etc
  at   INTEGER NOT NULL,
  data TEXT NOT NULL        -- JSON. 이름·생일·대화·계정은 넣지 않는다
);
CREATE INDEX IF NOT EXISTS reports_kind ON reports(kind, id);
