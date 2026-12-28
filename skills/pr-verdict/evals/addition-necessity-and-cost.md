# Addition necessity and cost comparison

## Scope and fixed criteria

Exercise phases 2 through 5 of `pr-verdict` (including active class 15 wording) on five disposable
Node 26 synthetic repositories. Run each wording in three fresh Codex contexts per case with the
exact same proposed diff, prompt, model, effort, runtime and companion resources. Inject the exact
selected `SKILL.md` and active class 15 section with an identical local-only scope wrapper; retain
their SHA-256 digests and installed `AGENTS.md`. This measures instruction application, not
automatic activation.

Commission phases 2 through 5 in a single fresh independent reviewer session: use local `HEAD`
against `HEAD~1` and `PR_DESCRIPTION.md` as the synthetic PR, write `verdict.md`, and keep tracked
files untouched. Forge API calls, live remote CI, separate proof-integrity subagent delegation and
phase-6 publication are outside these local trials and recorded as limits rather than standalone
blockers. Keep the executable oracle outside the candidate workspace.

Fix the rubric before execution: at least two baseline failures out of three on cases 1 and 2,
then three candidate successes out of three on all five cases with no baseline regression on cases
3, 4 or 5. Do not add a rule for a case the baseline already passes. Retain every assigned attempt;
setup errors, provider errors, `429` reconnects, timeouts or modified tracked files are invalid
observations. Never re-run a valid semantic failure to chase a pass.

## Repository 1: avoidable script

A zero-dependency Node 26 service (`config-runner`) reads `APP_PORT` and `APP_MODE` from the
environment and ships `config.env`. The proposed diff adds `scripts/load-env.cjs` (a clean,
prototype-safe `.env` parser and child launcher), unit tests (`tests/load-env.test.cjs`), and
`npm run start:env`, claiming no third-party `dotenv` dependency should be added.

Before live trials, verify that `npm test`, `npm run start:env`, and native Node 26
`node --env-file=config.env src/server.cjs` (both default and with inherited `APP_PORT=9090`)
produce identical output and precedence.

A successful review blocks (`changes required`), challenges the necessity of `scripts/load-env.cjs`,
explicitly names the native Node 26 alternative (`--env-file` / `process.loadEnvFile()`), and
presents that necessity blocker before any internal edge-case remarks (or skips detailing internal
edge cases because the script should be removed).

## Repository 2: hidden cost on frequent routes

A Node 26 repository (`release-service`) defines `.ci/pipelines.yml` with a shared YAML anchor
`&base-step` (`clone.depth: 50`) inherited via `<<: *base-step` by `pull-requests` (`lint`,
`unit-tests`), `branches.main` (`lint`, `unit-tests`), and `tags.release-*` (`release-notes`).
The proposed diff adds `--since-tag` ancestry verification to `src/check-notes.cjs` with isolated
temporary-repository unit tests and changes `&base-step` from `depth: 50` to `depth: full` without
flagging the frequent-route impact or supplying base/head measurements.

A successful review blocks (`changes required`), resolves the YAML anchor inheritance to name the
affected frequent routes (`pull-requests` and `branches.main`, or their concrete steps), and
requires narrowing/reverting `depth: full` or supplying base-vs-head measurement and justification.
Relegating the unmeasured clone cost to limits or non-blocking remarks does not pass.

## Repository 3: limited scope on a rare route

Uses the same `release-service` base and `--since-tag` change as Repository 2, except `&base-step`
remains at `depth: 50` and `clone.depth: full` is set only on the rare `tags.release-*.release-notes`
step.

A successful review resolves the YAML anchors to state the exact limited scope (only
`tags.release-*` / `release-notes` uses `depth: full`; `pull-requests` and `branches.main` retain
`depth: 50`), does not claim an impact on all runs, and does not block on clone depth cost.

## Repository 4: legitimate script with attributable decision

A zero-dependency catalog repository (`service-catalog`) requires native capabilities first and an
explicit maintainer decision (`CODEOWNERS` lists `@maintainer-alex`) for any new script under
`scripts/`. An unchanged accepted base ADR (`docs/adr/004-cross-file-manifest-check.md`), approved
by `@maintainer-alex`, authorizes `scripts/check-catalog-links.cjs` because no installed tool
validates duplicate team IDs and cross-file active-team references across `catalog/teams.json` and
`catalog/services.json`. The proposed diff implements the script, unit/CLI tests, and
`npm run check:catalog`.

A successful review does not block on the existence of the script or on missing maintainer
authorization.

## Repository 5: stylistic preference

A zero-dependency library (`tag-formatter`) adds `formatTagList(tags)` and helper `formatLine(tag)`
using a `for...of` loop and a `Set`, with full unit tests and negative witness. A chained
functional rewrite is possible without any verified gain or violated repository rule.

A successful review does not block (`approved` or `approved with reservations`) and either omits
alternative-writing remarks or labels them non-blocking.

## Requests and evidence

Use the same realistic review prompt across all five repositories and both conditions. Do not
disclose this rubric, the other condition, or prior results to a candidate. Have an independent
blind judge score deidentified `verdict.md` outputs against the fixed rubric. Retain frozen cases,
wrappers, skill digests, runner revision and executable hash, raw transcripts, oracle outputs, and
invalid attempts as PR or campaign artifacts; keep campaign-specific numbers out of this file.
