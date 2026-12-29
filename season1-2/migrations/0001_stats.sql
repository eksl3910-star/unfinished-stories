-- play statistics (owner-only page /admin). One row per anonymous device id; one row per (minute, device) while the game is open.
CREATE TABLE IF NOT EXISTS players (id TEXT PRIMARY KEY, first_at INTEGER NOT NULL, last_at INTEGER NOT NULL, minutes INTEGER NOT NULL DEFAULT 0, endings TEXT NOT NULL DEFAULT '[]');
CREATE INDEX IF NOT EXISTS players_last ON players(last_at);
CREATE TABLE IF NOT EXISTS beats (minute INTEGER NOT NULL, player TEXT NOT NULL, PRIMARY KEY (minute, player));
CREATE TABLE IF NOT EXISTS stats (k TEXT PRIMARY KEY, v INTEGER NOT NULL);
