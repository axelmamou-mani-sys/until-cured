CREATE TABLE run_owners11(
 run_id TEXT PRIMARY KEY, member TEXT NOT NULL, contact_digest TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX owners11 ON run_owners11(member);
