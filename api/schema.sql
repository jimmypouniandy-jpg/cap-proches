-- Cap Proches : base de l'espace famille (Cloudflare D1)
CREATE TABLE IF NOT EXISTS families (
  id TEXT PRIMARY KEY, code TEXT UNIQUE NOT NULL, parent_name TEXT,
  tz TEXT DEFAULT 'Indian/Reunion', check_time TEXT DEFAULT '08:00', alert_time TEXT DEFAULT '10:00',
  created INTEGER
);
CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY, family_id TEXT NOT NULL, name TEXT, role TEXT NOT NULL,
  token TEXT UNIQUE NOT NULL, push TEXT, created INTEGER
);
CREATE TABLE IF NOT EXISTS posts (
  id TEXT PRIMARY KEY, family_id TEXT NOT NULL, author_id TEXT, kind TEXT, text TEXT,
  media_key TEXT, media_type TEXT, created INTEGER
);
CREATE INDEX IF NOT EXISTS posts_fam ON posts(family_id, created);
CREATE TABLE IF NOT EXISTS checks (
  family_id TEXT NOT NULL, day TEXT NOT NULL, at INTEGER, alerted INTEGER DEFAULT 0,
  PRIMARY KEY (family_id, day)
);
CREATE TABLE IF NOT EXISTS reminders (
  id TEXT PRIMARY KEY, family_id TEXT NOT NULL, author_id TEXT, title TEXT, at INTEGER,
  done_at INTEGER, notified INTEGER DEFAULT 0, repeat TEXT, created INTEGER
);
CREATE INDEX IF NOT EXISTS rem_fam ON reminders(family_id, at);
CREATE TABLE IF NOT EXISTS config (k TEXT PRIMARY KEY, v TEXT);
CREATE TABLE IF NOT EXISTS tresors (
  id TEXT PRIMARY KEY, family_id TEXT NOT NULL, author_id TEXT, kind TEXT, title TEXT, to_name TEXT,
  open_at INTEGER, event TEXT, text TEXT, media_key TEXT, media_type TEXT, opened INTEGER DEFAULT 0, created INTEGER,
  data TEXT, parent_id TEXT
);
