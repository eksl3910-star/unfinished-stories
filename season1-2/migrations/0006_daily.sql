-- Which devices were here on each day (owner, 2026-11-12: admin page graphs, "그날 접속한 사람").
-- day = days since 1970-01-01 in Korean time (KST). Only the last ~120 days are kept. Recorded from 2026-11-12 on; earlier days have no rows.
CREATE TABLE IF NOT EXISTS daily (day INTEGER NOT NULL, player TEXT NOT NULL, PRIMARY KEY (day, player));
