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

ALTER TABLE submissions ADD COLUMN public_author TEXT;
--> statement-breakpoint
CREATE TABLE members6 (
 member TEXT PRIMARY KEY, role TEXT NOT NULL DEFAULT 'community', requested TEXT, field TEXT, evidence TEXT,
 verified INTEGER, reviewer TEXT, created INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE papers6 (
 paper TEXT PRIMARY KEY, ticket TEXT NOT NULL UNIQUE, mission TEXT NOT NULL, version INTEGER NOT NULL, author TEXT NOT NULL, created INTEGER NOT NULL,
 decision TEXT, reason TEXT, decided INTEGER, chair TEXT, UNIQUE(mission,version)
);
--> statement-breakpoint
CREATE TABLE reports6 (
 paper TEXT NOT NULL, member TEXT NOT NULL, role TEXT NOT NULL, verdict TEXT NOT NULL,
 reason TEXT NOT NULL, source TEXT NOT NULL, ai INTEGER NOT NULL, created INTEGER NOT NULL, visible INTEGER NOT NULL DEFAULT 0,
 PRIMARY KEY(paper,member)
);
--> statement-breakpoint
CREATE TABLE events6 (
 actor TEXT NOT NULL, action TEXT NOT NULL, target TEXT NOT NULL, at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX accepted_once6 ON papers6(mission) WHERE decision='accepted';

CREATE TABLE journal8 (
 paper TEXT PRIMARY KEY, mission TEXT NOT NULL, accepted INTEGER NOT NULL,
 contribution TEXT NOT NULL, limitations TEXT NOT NULL, source TEXT NOT NULL, reason TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE direction8 (
 id TEXT PRIMARY KEY, revision TEXT NOT NULL, inputs TEXT NOT NULL, kind TEXT NOT NULL,
 pmid TEXT NOT NULL, verdict TEXT NOT NULL, reason TEXT NOT NULL, actor TEXT NOT NULL, decided INTEGER NOT NULL,
 UNIQUE(revision,kind,pmid)
);
--> statement-breakpoint
CREATE UNIQUE INDEX one_release8 ON direction8(revision) WHERE verdict='release';

CREATE TABLE cases9(
 id TEXT NOT NULL, seq INTEGER NOT NULL, actor TEXT NOT NULL, action TEXT NOT NULL,
 created INTEGER NOT NULL, data TEXT NOT NULL, PRIMARY KEY(id,seq)
);

CREATE TABLE reproductions10 (
 problem TEXT NOT NULL,
 version INTEGER NOT NULL,
 contributor TEXT NOT NULL,
 created INTEGER NOT NULL,
 PRIMARY KEY (problem,version,contributor)
);
--> statement-breakpoint
CREATE TABLE run_owners11(
 run_id TEXT PRIMARY KEY, member TEXT NOT NULL, contact_digest TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX owners11 ON run_owners11(member);
