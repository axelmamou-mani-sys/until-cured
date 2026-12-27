CREATE TABLE submissions (
  ticket TEXT PRIMARY KEY,
  mission TEXT NOT NULL,
  contribution TEXT NOT NULL,
  source TEXT NOT NULL,
  limitations TEXT NOT NULL,
  assistance TEXT NOT NULL,
  created INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
);

CREATE TABLE activity (day TEXT NOT NULL, event TEXT NOT NULL, total INTEGER NOT NULL, PRIMARY KEY(day,event));
--> statement-breakpoint
ALTER TABLE submissions ADD COLUMN first_review INTEGER;

CREATE TABLE runs (
 id TEXT PRIMARY KEY, invite TEXT UNIQUE, control TEXT NOT NULL UNIQUE, client TEXT UNIQUE,
 mode TEXT NOT NULL, created INTEGER NOT NULL, expires INTEGER NOT NULL, stopped INTEGER,
 budget INTEGER NOT NULL, spent INTEGER NOT NULL DEFAULT 0, attempt TEXT, mission TEXT,
 started INTEGER, beat INTEGER, until_ts INTEGER, preferred TEXT
);
--> statement-breakpoint
CREATE INDEX running_missions ON runs(mission,until_ts);
--> statement-breakpoint
ALTER TABLE submissions ADD COLUMN run_id TEXT;
--> statement-breakpoint
ALTER TABLE submissions ADD COLUMN attempt TEXT;
--> statement-breakpoint
CREATE UNIQUE INDEX one_return ON submissions(attempt);
