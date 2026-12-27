CREATE TABLE reproductions10 (
 problem TEXT NOT NULL,
 version INTEGER NOT NULL,
 contributor TEXT NOT NULL,
 created INTEGER NOT NULL,
 PRIMARY KEY (problem,version,contributor)
);
