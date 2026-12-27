# Until Cured • Research log and sharing

[Research log](https://untilcured.org/#journal) · [Five-minute challenge](https://untilcured.org/#challenge) · [Invite](https://untilcured.org/#invite)

The Pages frontend reads GET /v8/journal on the contribution service. The digest is computed from accepted, public versions only. It shows verbatim sentences and declared limitations, with links to the complete records. Article title keywords and repeated source URLs can flag work to check. They cannot establish that two populations overlap. No inference of efficacy or patient benefit is made.

A deterministic coordinator proposes one scoped documentation check per revision using the public bibliography and recorded limitations. With no accepted work it can suggest a bibliography check only. No private material enters the public digest. A separate daily read-only AI analysis for the project owner uses only the accepted public mirror journal8. It cannot publish or grant access.

Verified scientists sign in on the contribution service. A scientist who authored an included version is ineligible. A recorded decision requires an explicit declaration and public rationale. Holding a proposal permits another suggestion. Releasing it activates a source-bound assignment for once-mode web clients with source access. Local clients retain their original fixed allowlist. Returned work enters private review. Public release still requires explicit permission, moderation and the existing V6 review process. Withdrawal removes the original from the mirror and suspends dependent assignments. Public work may already have been copied under its licence.

Followed public task IDs and last-seen statuses stay in this browser. No contact list, referral identifier, automated messages or automatic social posting. Only a public link is assembled for sharing. A copied invitation is never part of a research submission. Do not copy private receipts into a post.

## Testing

Use Node 24 and Python 3.10+ in docs. Run node inbox-test.mjs and python3 donor_test.py. The tests use an in-memory database, simulated roles, and synthetic records. For an existing V6 database apply 0004_journal.sql once, or use schema.sql for a fresh database. Configure the owner hash only in the trusted deployment environment. The gateway must strip incoming identity headers and inject authenticated identity. The public source omits the hosted owner identifier.
