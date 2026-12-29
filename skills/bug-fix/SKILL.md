---
name: bug-fix
description: >
  Carry a bug through reproduction, confirmed cause, repair, replay and authorized delivery.
  Use when asked to fix unexpected behavior, with or without a ticket. Make sure to use this skill
  whenever diagnosis must continue into an authorized repair, even after interruption.
  Excludes diagnosis-only requests and explicit open-PR repair.
metadata:
  category: dev
---

# Bug Fix

## Overview

Keep responsibility for an authorized repair across diagnosis, fix, replay and delivery under one
task owner. Compose `diagnosing-bugs` for the investigation, `plan` when a consequential design
choice arises, and `tdd` for the regression proof. The original symptom remains an acceptance
criterion throughout; a plausible cause or passing unit test cannot finish the repair.

## Usage

Use `$bug-fix <symptom or issue>` or `/bug-fix <symptom or issue>`, or apply it to an ordinary
repair request. Both ticketed and ticketless repairs follow the
[Delivery mandate](#delivery-mandate). For example, `$bug-fix OPS-451` or
`Fix duplicate invoices under concurrent submission` diagnoses, repairs and replays the bug, then
commits on a dedicated work branch, pushes normally, delivers a PR ready for review and follows
required CI; without a ticket, omit tracker operations.
`$bug-fix OPS-451; commit locally; do not push` or `local only` ends at the verified local commit.

Diagnosis alone stays with `diagnosing-bugs` and authorizes no repair. An explicit open-PR repair
stays outside this workflow.

## Delivery mandate

Any authorized repair request in a Git repository with a configured remote defaults, with or
without a ticket, to: local readiness verification, a commit on a dedicated work branch, an
ordinary push of that branch, a PR ready for review, and following required remote CI on the
current PR head until it succeeds or a concrete blocker prevents delivery. Never push directly to
`main`, `master` or a protected branch; create a dedicated work branch when starting from the
default branch. Without a ticket, omit tracker operations; with a ticket, verify eligibility,
perform supported startup transitions, associate the PR with the issue (on GitHub include
`Closes #<number>`) and respect tracker-write limits. Explicit user limits (`local only`,
`commit locally; do not push`, `diagnosis-only`) and stricter repository rules take precedence.
Approval, merge, force-push, rewriting published history and deployment always require separate
explicit authority.

## Steps

1. **Recover the repair context.** Retain the mandate, candidate, permitted effects, bounded
   recovery/investigation budget and resumption state, honoring the
   [Delivery mandate](#delivery-mandate) and any explicit limits. With a ticket, verify eligibility
   from structured tracker data (stop for terminal issues, active blockers or open direct children),
   perform supported startup transitions, reuse any current branch/PR and name new branches from
   the ticket (`<ISSUE-ID>-<slug>` or `issue-<number>-<slug>`). Continue directly into diagnosis in
   the same turn after startup. Without a ticket, inspect Git state, remotes and existing work
   directly; require no tracker or ticket creation.
   On resumption, reconcile actual contents before writing and preserve others' edits. Retain the
   original reproduction, hypothesis history, regression results and consumed investigation budget;
   refresh only evidence whose candidate or inputs changed. Missing history is a limit, not a
   fresh budget or permission to overwrite work.

2. **Establish symptom and cause.** Give `diagnosing-bugs` a bounded diagnosis-only outcome:
   reproduce the reported symptom at the relevant boundary, distinguish hypotheses with execution
   evidence and return before repair. Consume its command or observation, original inputs and
   environment, minimized reproduction, tested predictions and confirmed mechanism. Keep observed
   symptom, confirmed cause, hypothesis and unavailable environment distinct. Source inspection
   alone cannot confirm the cause. If execution is inaccessible, retain the exact missing access
   or redacted observation and next probe; continue independent inspection and preparation, asking
   only for what available authorized tools cannot obtain. Do not claim demonstrated repair.

3. **Act on contrary evidence.** When a prediction is refuted, return to `diagnosing-bugs` with
   the observation and remaining budget. Remove only temporary or speculative changes motivated
   solely by that hypothesis, preserving unrelated work and useful regression evidence. An
   inconclusive observation leaves the hypothesis unconfirmed. Repeat only evidence-producing
   probes within the retained investigation limit; do not restart the hunt after interruption.

4. **Continue the confirmed repair.** Carry the confirmed cause and reproduction directly into
   repair under the same owner and mandate, retaining verified startup context rather than starting
   it again. Include the original scenario and affected consumers in the acceptance criteria. Let
   `plan` resolve consequential design choices when needed; an obvious fix needs no heavy plan.
   Use local `tdd` for the smallest regression proof at the boundary owning the failure: observe
   failure for this mechanism before repair, then success after the targeted fix. Reuse existing or
   native validation for declarative or external-tool behavior. If no adequate automated boundary
   exists, name the gap and why direct replay is the relevant evidence; do not add a shallow
   substitute or a new harness by default. Missing essential evidence blocks demonstrated
   completion, even when independent preparation can continue.
   Before concluding the repair, search for relevant occurrences of the faulty pattern (for example
   with `rg`) beyond the failing test. Fix and verify those within the authorized scope; report
   occurrences requiring an expansion for a separate decision without changing them implicitly.
   Rerun the affected suite under step 5, repeatedly and in randomized order when the defect depends
   on execution order.

5. **Require the original replay before delivery.** Before any optional review or delivery stage,
   rerun the unreduced original scenario on the matching surface and conditions, check the affected
   effects and run the required repository checks (including full affected package typecheck and
   tests) on the complete candidate, after integrating the fetched target branch when a remote
   delivery target exists. Consume the actual results and environment, including the regression
   red/green evidence; a green reduced test does not replace the original replay.
   For intermittent symptoms, retain the baseline frequency, controlled conditions and observation
   window; a single clean run or inconclusive replay cannot establish correction. Never hide the
   symptom with retries, skips or weaker assertions. If evidence challenges the cause, return to
   diagnosis through step 3; if it challenges the design, return to `plan` within the same budget.
   Rerun affected checks after correction and remove temporary instrumentation. Retain committed
   RED/GREEN regression revisions when a repository requires regression-qualification evidence,
   without forcing extra qualification campaigns on stacks or declarative changes that do not use
   them.

6. **Finish within the mandate.** Honor any optional or required review boundary without another
   human phase launch or a second review/correction loop. Select the forge from verified Git fetch
   and push remotes (for example `gh` for GitHub or `bkt` for Bitbucket), never from the tracker,
   also without a ticket; require no tooling from another forge. Verify the remote work branch tip
   is an ancestor before pushing normally with hooks active, open or reuse a review-ready PR, wait
   for required CI on the current PR head and diagnose/repair CI failures attributable to the
   change. With a ticket, associate the PR explicitly with the issue and keep completion evidence
   bound to actual runs; without a ticket, omit tracker operations. Inspect actual remote state
   before retrying uncertain external effects, and read back the delivered revision and PR state.
   Follow the [Delivery mandate](#delivery-mandate) and honor any explicit limits; keep non-default
   actions separately authorized. If no remote is configured or forge write access is unavailable,
   deliver the verified local result and report that limit explicitly.
   Report what was broken, the demonstrated cause and fix, reproduction and regression results,
   original replay, execution environment, untested supported targets, actual delivery identity and
   any precise remaining blocker. Never describe a repair as demonstrated when reproduction or
   replay remains unavailable.

## Gotchas

- **Diagnosis returns a recommendation** — an authorized repair stops early; consume the cause
  and continue directly into repair and delivery without asking the user to launch each stage.
- **A disproved theory leaves its patch behind** — unsupported changes ship with the real fix;
  withdraw only the changes justified solely by that theory and resume diagnosis.
- **The reduced test passes on another surface** — the reported symptom remains untested; retain
  the original inputs and replay them at the affected boundary before delivery.
- **Resumption remembers only HEAD** — local changes, failed probes and spent budgets disappear;
  reconcile candidate contents and diagnosis history before continuing.

## Constraints

- Never repair from a diagnosis-only request. Apply the [Delivery mandate](#delivery-mandate)
  within its scope and honor explicit limits and non-default exclusions.
- Never call a hypothesis a confirmed cause, or missing, stale or inconclusive replay a success.
- Never require a tracker, unrelated forge, particular agent, subagent or model.
- Never duplicate specialist procedures or introduce a new review loop, mirror gate or validator.
- Never reset investigation limits across retries, delegates or sessions, or discard foreign edits.

## References

These pinned sources are inspirations; local specialists and the mandate govern execution.

- [Bug fix](https://github.com/cursor/plugins/blob/190d28736eff128ec94f502a22c7fe0c4b56cd37/pstack/skills/poteto-mode/playbooks/bug-fix.md):
  retain one responsible owner, mechanism confirmed at runtime, withdrawal of refuted patches
  and replay on the original surface. Adapt investigation to bounded available capabilities and
  planning to consequential choices. Omit mandatory delegation/models, Cursor loops, separate
  failing-test commits. Use the unified delivery mandate for publication.
- [diagnosing-bugs](https://github.com/mattpocock/skills/blob/5beb35b040e3de97e54fa9e386d7e42d15c295c2/skills/engineering/diagnosing-bugs/SKILL.md):
  reuse the local adaptation's symptom-specific feedback, minimization, falsifiable predictions,
  mutation verification and original replay. Retain its independent inspection when execution is
  blocked; omit a mandatory hypothesis count, human loop script and default throwaway harness.
- [tdd](https://github.com/mattpocock/skills/blob/5beb35b040e3de97e54fa9e386d7e42d15c295c2/skills/engineering/tdd/SKILL.md):
  reuse local public-boundary regression tests and incremental red/green repair. Keep established
  test authority, native declarative validation and small local refactoring; omit systematic
  test-surface reconfirmation and the upstream ban on refactoring within the loop.
