-- Which season each device opened (owner, 2026-11-12: "시즌2 누른 사람이랑 시즌1 누른 사람 구분").
-- at1/at2 = last beat from that season's page (0 = never opened it), st1/st2 = 1 once that season's story has started.
ALTER TABLE players ADD COLUMN at1 INTEGER NOT NULL DEFAULT 0;
ALTER TABLE players ADD COLUMN at2 INTEGER NOT NULL DEFAULT 0;
ALTER TABLE players ADD COLUMN st1 INTEGER NOT NULL DEFAULT 0;
ALTER TABLE players ADD COLUMN st2 INTEGER NOT NULL DEFAULT 0;
-- What can be told from before: a device last seen before season 2 opened (2026-11-11 00:00 KST) or with a season 1 ending played season 1;
-- a device with a season 2 ending played season 2. Others seen since then stay unknown until their next beat.
UPDATE players SET at1 = last_at, st1 = CASE WHEN endings != '[]' THEN 1 ELSE started END WHERE endings != '[]' OR last_at < 1794322800000;
UPDATE players SET at2 = last_at, st2 = 1 WHERE endings2 != '[]';
