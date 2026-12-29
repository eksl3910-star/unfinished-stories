-- Season 2 hidden ending S2-END-08 counts only once all three truths were met (owner, 2026-11-15). Which of them a device has met
-- (JSON array of 'cheat' / 'family' / 'crop'), for the admin page's "08 1개 / 2개 / 3개 깬 사람" (owner: "08 1번/2번/3번으로 나눠서").
ALTER TABLE players ADD COLUMN hid08 TEXT NOT NULL DEFAULT '[]';
