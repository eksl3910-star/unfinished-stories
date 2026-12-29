-- error and stall reports from the game (they used to live only in the Worker log). Only the newest 1000 are kept.
CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, at INTEGER NOT NULL, data TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS reports_at ON reports(at);
