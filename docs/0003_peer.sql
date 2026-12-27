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
