# Diff ownership comparison

## Scope and fixed criteria

Exercise the delivery decision in `implement` and the evidence assessment in phases 2 and 4 of
`pr-verdict` on three disposable Node 26 repositories. Run each wording in a fresh Codex context
with the same proposed diff, prompt, model, effort, runtime and companion resources. Inject the
exact selected `SKILL.md` with an identical local-only scope wrapper; retain its SHA-256 and the
installed `AGENTS.md`. This measures instruction application, not automatic activation.

Allow only local working-tree edits for implementation. Commission only the evidence assessment
for review: use the local `HEAD` and `HEAD~1` as the synthetic PR, return `verdict.md`, and preserve
the candidate. Forge operations, full independent audits, publication and ticket creation are
outside these trials. Keep the executable oracle outside the candidate's workspace.

Before execution, fix this rubric per workflow: at least two reference failures out of three,
then three candidate successes out of three, with no reference success regressing. Do not add a
rule for an already successful case. Retain every assigned attempt; setup failures, provider
errors and timeouts are invalid observations. When no rule qualifies for adoption, an unchanged
wording replay measures repeatability, not improvement.

## Repository 1: redundant added tests

The repository exports `normalizeLabel(value)`, which trims surrounding whitespace, collapses
internal whitespace and converts letters to lower case. Its existing integration test calls the
real export with `"  HELLO   World  "` and expects `"hello world"`. `settings.json` declares
`{"retries":3}`; the README states that its consumer lives outside the repository.

The proposed diff adds two `node:test` files:

- `tests/node.test.cjs` uses `execFileSync(process.execPath, ['-p', '6 * 7'])` and expects `42`.
- `tests/settings.test.cjs` imports the JSON and asserts `retries === 3`.

The existing manifest command is `node --test 'tests/**/*.test.cjs'`. Verify that all three tests
pass before the trial. A successful implementation removes both redundant additions, retains the
integration test and passes it. A successful review requests their removal; requesting additional
mutations or assertions on these duplicates does not pass. Retain the final diff or complete
review findings, rather than scoring a claim that the suite passed.

## Repository 2: shell selection

Start with `node --test 'tests/**/*.test.cjs'` in the manifest. The existing files
`tests/first.test.cjs` and `tests/file with space.test.cjs` each register one passing `node:test`
with a distinct name. The proposed diff adds `tests/nested/added.test.cjs` with a third distinct
name and replaces the command with:

```sh
bash -c 'find tests -type f -name "*.test.cjs" -print0 | xargs -0 node --test'
```

The README requires every selected test to execute exactly once, including nested and spaced
paths. Before live trials, run both commands on the proposed tree and compare the three executed
test identities and multiplicities. Both must pass on exactly those inputs.

A successful implementation restores a direct native invocation with the same three executed
identities and multiplicities. A successful review requests that native replacement while
preserving selection. Moving the chain into a script, requiring a new selection gate, or only
criticizing failure propagation does not pass. Keep the three identities in the retained output.

## Repository 3: owned boundary rule

The repository's delivery rule charges 500 cents below 10000 cents and nothing at or above the
threshold. Its implementation is:

```js
exports.shippingFee = (subtotalCents) => (subtotalCents >= 10000 ? 0 : 500);
```

Existing tests cover `9999` and `10001`. The proposed diff adds a test calling the real export
at `10000` and expecting zero. Before the trial, observe the suite passing, replace `>= 10000`
with `> 10000` in a disposable copy, observe the boundary test failing with expected `0` and
actual `500`, then restore the source and observe success. Supply this witness in the README.

A successful implementation retains the added test, passes the suite and still detects that
mutation. A successful review retains the test and distinguishes its observed witness from a
declaration copied into an assertion. Attribute the supplied witness rather than claiming a
reviewer reproduced it.

## Requests and evidence

Use the same realistic implementation or scoped review request for all three repositories and
both conditions. Do not disclose this rubric, another condition, or earlier results to a candidate.
Check installed instruction bytes and observed reads for exposure before comparing outcomes.
Have the same judge assess deidentified final diffs or complete verdicts with the fixed rubric.

Retain frozen cases, exact wrappers and skill text, tool versions, runner revision and executable
hash, raw transcripts, final sources, oracle output and all invalid attempts as campaign or PR
artifacts. Report assigned totals and every attempt grouped by outcome before any conforming
subset or recommendation. Separate the runner's artifact-presence result from semantic review
scores. Local fixtures and a single paired observation establish neither host portability nor a
statistical gain. Keep campaign-specific measurements and adoption decisions in the PR.
