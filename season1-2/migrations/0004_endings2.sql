-- Story 2's endings, kept apart from story 1's (owner, 2026-11-12). Before this, a beat from story 2 overwrote the device's story 1 endings with [].
ALTER TABLE players ADD COLUMN endings2 TEXT NOT NULL DEFAULT '[]';
