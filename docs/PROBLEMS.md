# Ewing sarcoma • reproducible questions

[Live questions](https://until-cured-contributions.rainer-schoo-3713.chatgpt.site/problems?lang=en) • [Français](https://until-cured-contributions.rainer-schoo-3713.chatgpt.site/problems?lang=fr)

Public reference calculations for aggregate data. Inspect the sources and instructions for each question on the live page. No personal health information, clinical guidance, endorsement or patient benefit is implied. The X directory links public professional handles to relevant literature. Check identities and conflicts again before contact. An X reply confers no review rights.

## Reproduce

Run `node inbox-test.mjs` with Node 24 and `python3 optimal.py` for an independent integer enumeration of the trial-design problem. Verifier code is also at /verify9.js. For fresh databases use schema.sql, for an existing v8 database apply 0005_cases.sql then 0006_reproductions.sql once. From v9 apply only 0006_reproductions.sql. Then apply 0007_accounts.sql for account-linked runs. See the root README for deployment. Configure the trusted gateway and owner as described in JOURNAL.md. Do not trust visitor-supplied identity headers.

Anonymous clients may GET /v9/status?id=relapse (or imaging, survival) and POST JSON to /v9/check?id=relapse with version 1 and values as a flat array in the order specified on the problem page. Return at least six decimal places for nonintegers. Absolute tolerance 0.00000501, integer thresholds must match exactly. Numbers only, no code or patient records. The answer is public by design. A match proves arithmetic consistency only.

## Review

After a verified calculation a signed-in human may opt into filing a normalized result. Each signed-in account may record a reproduction once per question and version. These counts do not establish independence. One shared case per question and version, with filing, receipt and decisions separate. The council inbox is internal to the platform. No external notifications or institutional relationships are assumed. Verified scientists attest independence and absence of conflicts. The filer cannot review and two distinct scientists are required for a positive decision. Source links are screened for format and domain, the reviewers must verify contents. Pauses and resumptions are logged. Further milestones require documented external work and are never inferred from computational completion. The individual patient is never tracked.
