CREATE TABLE IF NOT EXISTS daily (
      challenge TEXT, owner TEXT, name TEXT, milliseconds INTEGER, posted INTEGER,
      PRIMARY KEY(challenge, owner)
    );
CREATE INDEX IF NOT EXISTS daily_ranks ON daily(challenge, milliseconds, posted);
CREATE TABLE IF NOT EXISTS scores (
      id INTEGER PRIMARY KEY, name TEXT, identity TEXT UNIQUE, owner TEXT,
      level INTEGER, device TEXT, note TEXT, avatar INTEGER, posted INTEGER
    );
CREATE INDEX IF NOT EXISTS ranks ON scores(level DESC, posted, id);

CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT, page TEXT NOT NULL, name TEXT NOT NULL,
  body TEXT NOT NULL, owner TEXT NOT NULL, posted INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS comments_page ON comments(page, id DESC);
CREATE INDEX IF NOT EXISTS comments_owner ON comments(owner, posted);
