-- 1 once this device has actually started the story (past the start screen, notice and first unlock). Devices from before this column stay 0 until they send a beat again.
ALTER TABLE players ADD COLUMN started INTEGER NOT NULL DEFAULT 0;
