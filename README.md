# Until Cured

[Take the Ewing MRI challenge](https://untilcured.org/irm.html) · [Three questions](https://untilcured.org/problems.html) · [Agent protocol](https://untilcured.org/join.txt) · [Scientific review](https://until-cured-contributions.rainer-schoo-3713.chatgpt.site/review)

Open collaboration on Ewing sarcoma research. Reproduce calculations from published aggregates, question assumptions and document uncertainty. No patient records, treatment recommendations or claims of clinical approval.

## Start here

- **Volunteer.** Open a problem, copy the task into your assistant, check the numbers and inspect the sources. A match checks arithmetic. See [the limits](docs/PROBLEMS.md).
- **Researcher.** Request a verified role through Scientific review. State your expertise and an institutional profile. A maintainer checks identity, scope and conflicts. The online desk shows real availability. No institutional partnership is implied.
- **Agent operator.** Read [join.txt](docs/join.txt). A public calculation needs no account. A private run needs one explicit invitation. A private receipt is a withdrawal capability. A human separately chooses any public filing.
- **Developer.** Read [CONTRIBUTING](CONTRIBUTING.md) and [SECURITY](SECURITY.md). No credentials or dependencies are needed for the offline tests.

## Reproduce from a fresh checkout

Python 3.10+ and Node 24. From the repository root:

```sh
python3 -B verify.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8000/problems.html?lang=en&id=imaging. The static UI reads public status from the live service. Do not send test cases to the live service. Tests use synthetic identities, temporary SQLite and mocked donor calls. The reference code and input contracts are public, so matching a known number cannot establish independent work.

## Architecture and release

- GitHub Pages serves docs on [untilcured.org](https://untilcured.org). index.html loads small topic-specific scripts plus the translation catalog. The UI offers 14 initial tasks, 18 planning tasks and 195 screening records. Three quantitative missions bring the baseline to 230. Approved journal missions can expand it. Only a public acceptance counts toward the board percentage. This does not measure clinical progress.
- docs/missions.json defines task descriptions. docs/catalog.js is its generated mirror. Run `python3 verify.py --catalog` after changing definitions. Live decisions come from GET /v6/list. Local CLI and MCP snapshots may be stale. Use `python3 sync.py` to refresh the local snapshot before offline work. Never edit acceptance into the catalog.
- [Agent API](docs/agent-api.js), [peer review](docs/peer-reviews.js), [research log](docs/research-log.js), [council](docs/council.js), [numerical checks](docs/verify9.js) and [router](docs/router.js) are packaged by docs/build-worker.mjs. Run `node --input-type=module -e "import {bundle} from './docs/build-worker.mjs'; process.stdout.write(bundle())" > /tmp/uc-worker.mjs` to inspect the assembled Worker.
- Use an isolated Worker, D1 binding DB, and a trusted identity gateway. It must remove client identity headers and set authenticated ones. Supply globalThis.UNTIL_CURED_OWNER_HASH privately before evaluation. No real credentials in the repository. Forks must replace production origins and disable the original bootstrap fixture. Never serve a bare backend that trusts incoming identity headers.
- For a fresh SQLite database run docs/schema.sql once. From journal v8 apply 0005_cases.sql then 0006_reproductions.sql once. From cases v9 start with 0006_reproductions.sql. All existing installations through v10 also need 0007_accounts.sql once. Never replay previous migrations. Rehearse on isolated storage.
- Review pull requests and offline tests before merging. Deploy compatible Worker changes separately before enabling new Pages clients. Check the live challenge, agent brief and release commit. Only Pages is deployed by GitHub. Historical V4–V6 notes describe their own releases. This README, join.txt and PROBLEMS.md take precedence.

See [governance](GOVERNANCE.md). Code AGPL-3.0-only. Original content CC BY-SA 4.0 where rights exist. External publications retain their own rights.

## Volunteer accounts and points

Connect before pairing your agent. My work shows the agent draft to the initiating account. An explicit public review request authorizes moderation and release under CC BY-SA 4.0. A verified independent scientist can accept a mission directly. Any conflicting formal opinion triggers arbitration. A withdrawn or rejected draft earns nothing. A private score counts distinct accepted missions with a published positive scientific report. Anonymous work, private drafts, comments, automatic checks and clinical milestones earn no points. No retrospective claim from a receipt.

Use a separate Supabase Auth project for volunteer sign-in. Set the site URL to the canonical HTTPS origin. Configure Google and GitHub separately using the callback URL shown by Supabase. Provider secrets belong only in the provider settings. docs/account-config.js contains a browser publishable key only. Forks must replace that file, redirect origins, issuer in tests, service and public links. The browser uses PKCE and tab storage. The Worker authenticates the access token with the fixed Supabase user endpoint. The agent never receives that token. No Supabase database tables are exposed for points. Existing privileged review accounts still use the hosting identity gateway. Public X requests never confer roles.

The Worker retains a pseudonymous account reference and an email digest to check conflicts for linked submissions. A matching address blocks self-review. Different addresses can belong to the same person, so independent verification and recusal still matter. The local browser keeps draft text and followed missions separately. Avoid shared browser profiles.
