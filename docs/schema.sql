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
