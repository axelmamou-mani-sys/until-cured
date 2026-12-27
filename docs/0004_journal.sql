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
