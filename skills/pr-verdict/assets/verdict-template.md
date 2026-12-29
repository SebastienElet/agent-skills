# Internal PR verdict audit

Complete this record in the review context or a local artifact; do not publish it by default.
Build `verdict.md` separately using [comment-template.md](comment-template.md). A slot marked
REQUIRED that cannot be filled means the phase it belongs to was not done — go back to it instead of
issuing an incomplete verdict. This file is English; the verdict itself follows the language of
the PR.

## Skeleton

```text
<!-- pr-verdict:<pr>:<head-sha-12> -->
## Independent verdict — <changes required | approved with reservations | approved>

<Anchor sentence — REQUIRED. Whose work, on which head SHA, against which base: the real one,
naming the parent PR when the branch is stacked. Then the CI state, open tasks and conflicts,
or "none observed". Record the fetched destination SHA and whether it is integrated; a conflict-free
merge preview alone does not establish readiness.>

<Merge enforcement — REQUIRED. Name the forge, repository and destination branch. For GitHub,
name the review state and effective rules examined; state whether the verdict is advisory or cite
the controlled refusal, including applicable rules and the account used. An unknown rule or bypass
is advisory, not proof of a block. For your own GitHub PR, state that request-changes is unavailable.
For Bitbucket, state that this skill has no verified `bkt` command for request changes and its
comment-only verdict is advisory.>

<Changed-behavior ledger — REQUIRED. One row per externally observable behavior added, removed or
changed by the diff:
| Observable behavior | Positive evidence and input basis | Negative witness or exemption | Result |
Attribute local, CI, author and retained evidence with artifact, environment and unchanged relevant
inputs. Required negative witnesses identify observed test-first RED or a controlled faulty variant;
"test passes" alone is not one. Use `absent` for essential missing evidence and `not required` with a
rationale for other witnesses. A demonstrated defect or essential missing proof prevents approval;
document other limits without automatically blocking.>

<Review continuity — REQUIRED. Initial or follow-up; initial candidate/base and audit reference;
declared coverage, applicable controls, evidence and limits. On follow-up, name the corrective
comparison, affected consumers, invalidated evidence and justified retained observations. Keep all
finding IDs with origins and dispositions, including items omitted from the public summary.
Record targeted reopenings with mechanism or missing proof, impact, origin, lift condition and
resources consumed. This record claims coverage examined, not absence of every possible defect.>

<For normalization or redaction changes, map the hostile-input table and complete display-output
inventory to the relevant ledger rows (classes 11 and 12). For an unchanged public schema, MCP or
CLI contract claim, cite the byte comparison of the actual base/head exports or label the claim
`unproven` with its evidence gap (class 13).>

<When verification mechanisms changed, include the proof-integrity result on this exact base/head,
its anchored evidence report with the relevant ledger rows or evidence gaps. Missing, stale, weak
or circular proof prevents approval; an adequate proof result does not replace the rest of the
review. Include epoch, receipt and gate results only when a structured receipt was explicitly
required; its absence alone cannot block the default audit.>

<Blocking paragraph — one clause per blocker: for a demonstrated defect, the mechanism and the
invariant it breaks; for an `unproven` essential guarantee, the missing proof and why approval needs
it. Do not invent an invariant violation from missing evidence. Close with one sentence stating
what must become true to lift the blockers. Omit this paragraph entirely when the verdict is "approved".>

<Barrier paragraph — REQUIRED. Name the tested head and integrated destination SHA, execution origin,
command, exit status, environment and output artifact or excerpt, with counts rather than adjectives.
Attribute reused observations to their original SHA and document the relevant-input comparison;
identify remote checks' actual tested SHA separately. Then, in the same paragraph, REQUIRED: what this evidence does
not cover. The verdict is invalid without that second half. Evidence the author supplied — an
attachment, a pasted output — is named as theirs: never counted as measured here, never reported
as absent.>

<Non-blocking remarks. In a composed open-PR repair handoff, include every actionable finding and
evidence limit with its proof and lift condition. For standalone use, keep at most three other
non-blocking remarks, each prefixed "Non-blocking:". Omit this section when empty.>

<Merge confidence — REQUIRED once the ledger and the barrier's non-coverage sentence exist.
One line, from the grid below:
Merge confidence: <score>/100 (blockers <n>, proofs <n>, ledger <n>, barrier <n>; raw <n>).
Append "; capped from <raw>" only when the published score is lower than raw.
Omit the line and return to the missing phase when the ledger or the non-coverage sentence is missing.>

Fix: <url>                REQUIRED when the verdict blocks
Initial review: <url>     REQUIRED when a previous verdict exists on this PR

<Closing sentence — REQUIRED, one line, executable:
  changes required          → "Do not approve or merge this head."
  approved with reservations → "Mergeable once <criterion>."
  approved                   → "Approved on this head."
When the verdict is advisory, say so in this line as well. A request-changes review recorded on
GitHub is not proof that the merge button is blocked.>
```

## Internal worked example

A _changes required_ verdict. Every identifier and figure below is invented — a committed skill must
carry nothing from the repositories it was exercised on. The example is English because these files
are; a real verdict is written in the language of its PR. Note what the barrier paragraph does: it
gives numbers, then immediately spends a sentence dismantling its own green.

```text
<!-- pr-verdict:1042:a1b2c3d4e5f6 -->
## Independent verdict — changes required

Review of PR <number> on <head-sha>, stacked base <parent-branch>@<parent-sha>,
with fetched destination <destination-sha> integrated. Pipeline <run-id> tested <head-sha>;
no task and no conflict observed. Retarget and reintegrate after the parent merges.

Merge enforcement: Bitbucket example/workflows, destination main; this skill has no verified `bkt`
command for request changes. The comment is advisory and does not block merging.

| Observable behavior | Positive evidence on the exact head | Negative witness | Result |
| --- | --- | --- | --- |
| A closing transaction retains concurrent writes | absent | absent | blocked |
| Concurrent closes produce one successor | absent | absent | blocked |

Blockers: the snapshot and the controls both run before the closing transaction, so a concurrent
write can vanish from the successor; two simultaneous closes can create two successors, because the
retry never re-reads the winning result and the uniqueness constraints that would refuse the second
one do not exist. Lift: concurrent tests against PostgreSQL, an explicit contract for the deferred
controls and for tenant authorization, then a rebase once the parent PR merges.

Local macOS arm64 validation on <head-sha> with <destination-sha> integrated: `bun run lint`
exit 0 (18/18 builds, 0 errors, the 145-warning threshold respected), `bun run typecheck` exit 0
on both touched packages, `bun test close` exit 0 (7/7 tests). Output:
https://ci.example/artifacts/<run-id>. Those tests remain sequential: they cover none of the
concurrent interleaving that motivates the blockers above.

Non-blocking: a local variable name could describe its purpose more clearly.

Merge confidence: 40/100 (blockers 0, proofs 25, ledger 0, barrier 15; raw 40).

Fix: https://tracker.example/ISSUE-158
Initial review: https://forge.example/pull-requests/1042/comments/155

Do not approve or merge this head; this verdict is advisory.
```

The example counts one or more mechanism clauses (blockers 0 either way), no essential-proof clause
(proofs 25), two ledger rows still `absent` (ledger `(25 * 0) // 2 = 0`), and barrier `gap` because
the sequential runs do not exercise the interleaving (barrier 15). `raw` is 40. The changes-required
cap does not lower it further. A failing test recorded for a row would instead cover that row; it
would not be marked `absent`.

## Merge confidence

Compute one integer, 0 through 100, from this audit only. Reviewers who record the same counts
publish the same score. The score does not authorize a merge: the closing sentence is the only merge
instruction, including when the score is 100.

- `demonstrated_blockers`: blocking-paragraph clauses that state an ordered failure mechanism. The
  lift sentence is not a clause. Zero when that paragraph is omitted.
- `essential_proof_blockers`: blocking-paragraph clauses that name essential missing proof and do
  not state an ordered failure mechanism. A clause that does both counts only as a demonstrated
  blocker. A ledger cell marked `absent` does not increment this count.
- `ledger_rows`: changed-behavior rows. Use 0 only when the audit explicitly records that no
  externally observable behavior was added, removed, or changed.
- `ledger_covered`: rows whose positive evidence is not `absent` and whose negative witness is not
  `absent`. An observed failing counterpart counts, including a test that fails because the defect
  is present. `not required` counts only with a rationale. A passing test without a required failing
  counterpart leaves the witness `absent`.
- `barrier`: `missing` when the barrier paragraph lacks a command or pipeline identity, a pass/fail
  or exit status, or a count. `undeclared` when those are present but no sentence states what they
  do not prove. `gap` when the verdict is _approved with reservations_, or the non-coverage sentence
  names an unexercised changed behavior, an unexercised supported target, a bounded reservation, or
  a blocker scenario no executed check in that paragraph exercised. Otherwise `clear`.

| Term     | Points                                                                                               |
| -------- | ---------------------------------------------------------------------------------------------------- |
| blockers | 25 when `demonstrated_blockers` is 0; otherwise 0                                                    |
| proofs   | 25 when `essential_proof_blockers` is 0; otherwise 0                                                 |
| ledger   | 25 when `ledger_rows` is 0; otherwise `(25 * ledger_covered) // ledger_rows`, dropping the remainder |
| barrier  | 0 when `missing`; 15 when `gap`; 25 when `clear`                                                     |

`raw` is the four terms added. Publish `min(raw, 49)` when the verdict is _changes required_,
`demonstrated_blockers` is greater than 0, `essential_proof_blockers` is greater than 0, or
`barrier` is `missing`. Otherwise publish `raw`. A score of 70 or more is high; the cap keeps a
blocked audit below it. One covered row of two scores ledger 12. Do not publish a score when
`barrier` is `undeclared` or the ledger slot is missing.

The public comment carries only `Merge confidence: <score>/100.` The internal line keeps the terms.

## Internal completeness check

- The marker is the first line, and its SHA is the head you actually checked out.
- Every changed observable behavior has one ledger row with applicable positive evidence and a
  required negative witness or reasoned exemption; map actual tests rather than aggregate counts.
- Every demonstrated defect names a failure sequence; every essential-evidence blocker names the
  missing proof and why approval needs it. Each blocker has a lift criterion, not a quality judgement.
- The barrier paragraph contains digits, and a sentence saying what those digits do not prove.
- The closing sentence tells the reader what to do, not how the reviewer feels. It does not cite
  the merge-confidence score as permission to merge.
- The internal merge-confidence line names the four terms, `raw`, and the published score, and that
  score is the grid result. A changes-required verdict, a demonstrated blocker, an essential-evidence
  blocker, or a missing barrier publishes at most 49.
- The public comment repeats `Merge confidence: <score>/100.` with the same integer and without the
  term breakdown. No score is present when the ledger or the barrier's non-coverage sentence is missing.
- The enforcement statement separates recorded review state from a demonstrated merge block; an
  advisory verdict says so in its closing sentence.
- The barrier paragraph names the command it ran, and that command is the one CI runs.
- Every attachment in the description and the comments was opened, and evidence the author supplied
  is attributed to them rather than reported missing.
- No lift criterion asks for a run the PR already shows; it names the control the repository lacks.
- A composed handoff retains every actionable finding and evidence limit. The standalone limit
  applies only to its non-blocking remarks.
- No re-review ticket or `Re-review:` slot; the head-specific verdict is the re-review record.
- For standalone use, keep the audit concise outside the required ledger. Preserve the full
  findings and evidence limits in a composed handoff.
