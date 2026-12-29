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

Keep one responsible owner for an authorized repair across reproduction, root-cause confirmation,
targeted fix, original replay and authorized delivery. The original symptom remains an acceptance
criterion throughout; a plausible cause or passing unit test cannot finish the repair.

## Usage

Use `$bug-fix <symptom or issue>` or `/bug-fix <symptom or issue>`, or apply it to an ordinary
repair request. Both ticketed and ticketless repairs follow the unified delivery default: in a Git
repository with a configured remote, verify locally, commit on a dedicated work branch (never push
directly to `main`, `master` or a protected branch), push normally, deliver a PR ready for review
and follow required remote CI on the current head unless explicitly restricted; without a ticket,
omit tracker operations, and if no remote or forge write access is available, deliver the verified
local result and report that limit. For example, `$bug-fix OPS-451` or
`Fix duplicate invoices under concurrent submission` carries the repair through verified PR
delivery and required CI; `$bug-fix OPS-451; commit locally; do not push` or `local only` ends at
the verified local commit.

Diagnosis-only requests stop after reporting evidence without applying a repair. Explicit open-PR
repair retains its own review-repair loop owner.

## Steps

1. **Recover the repair context.** Establish the mandate, candidate identity (worktree, base, HEAD
   and relevant uncommitted files), permitted effects, bounded recovery budget and resumption
   state, retaining the unified delivery default (dedicated work branch, ordinary push, review-ready
   PR, required CI) and any explicit limits. With a ticket, verify eligibility, acceptance criteria,
   active blockers, startup transitions, exact source branch, linked open PR and provider limits
   from the tracker and verified Git remotes. Reuse current context and continue directly into
   diagnosis in the same turn after startup. Without a ticket, inspect Git state, remotes, the
   default branch and existing work directly (creating a dedicated work branch from the verified
   target when starting from the default branch); require no tracker or ticket creation.
   On resumption, reconcile actual contents before writing and preserve others' edits. Retain the
   original reproduction, hypothesis history, regression results and consumed investigation budget;
   refresh only evidence whose candidate or inputs changed. Missing history is a limit, not a
   fresh budget or permission to overwrite work.

2. **Establish symptom and cause.** Run a bounded diagnosis before editing production code:
   locate the affected flow and callers, find the cheapest existing or native feedback loop that
   detects the reported symptom, minimize inputs while preserving the symptom, and test falsifiable
   hypotheses one variable at a time (keeping temporary instrumentation bounded and removing it
   afterward). Record the command or observation, original inputs and environment, minimized
   reproduction, tested predictions and confirmed mechanism. Keep observed symptom, confirmed cause,
   hypothesis and unavailable environment distinct. Source inspection alone cannot confirm the
   cause. If execution is inaccessible, retain the exact missing access or redacted observation and
   next probe; continue independent inspection and preparation, asking only for what available
   authorized tools cannot obtain. Do not claim demonstrated repair.

3. **Act on contrary evidence.** When a prediction is refuted, return to diagnosis with the
   observation and remaining budget. Remove only temporary or speculative changes motivated solely
   by that hypothesis, preserving unrelated work and useful regression evidence. An inconclusive
   observation leaves the hypothesis unconfirmed. Repeat only evidence-producing probes within the
   retained investigation limit; do not restart the hunt after interruption.

4. **Continue the confirmed repair.** Carry the confirmed cause, original scenario and affected
   consumers directly into repair under the same owner and mandate without re-running startup or
   asking the user to launch the next stage. Resolve consequential design choices only when needed;
   an obvious fix needs no heavy plan. Write the smallest regression proof at the boundary owning
   the failure first: observe failure for this mechanism before repair, then success after the
   targeted fix (if a temporary code or fixture mutation forces the red result, diff against a
   pristine copy to confirm the mutation landed, then undo only the mutation before repairing).
   Reuse existing or native validation for declarative or external-tool behavior. If no
   adequate automated boundary exists, name the gap and why direct replay is the relevant evidence;
   do not add a shallow substitute or a new harness by default. Missing essential evidence blocks
   demonstrated completion, even when independent preparation can continue.
   Before concluding the repair, search for relevant occurrences of the faulty pattern (for example
   with `rg`) beyond the failing test. Fix and verify those within the authorized scope; report
   occurrences requiring an expansion for a separate decision without changing them implicitly.
   Rerun the affected suite under step 5,
   repeatedly and in randomized order when the defect depends on execution order.

5. **Require the original replay before delivery.** Before review and delivery, rerun the
   unreduced original scenario on the matching surface and conditions, check the affected effects
   and run the required repository checks on the complete candidate (indexing new files first).
   Consume the actual results and environment, including any regression red/green evidence; a green
   reduced test does not replace the original replay.
   For intermittent symptoms, retain the baseline frequency, controlled conditions and observation
   window; a single clean run or inconclusive replay cannot establish correction. Never hide the
   symptom with retries, skips or weaker assertions. If evidence challenges the cause, return to
   diagnosis through step 3; if it challenges the design, reopen the affected design choices within
   the same budget. Rerun affected checks after correction and remove temporary instrumentation.

   For eligible dependency-free Git/JavaScript `node:test` regressions on stabilized committed
   revisions, run any authorized external regression-qualification and manifest-replay tooling once
   if required and installed, reporting missing revisions, neutral-control gaps or missing execution
   authorization without inventing them. Skip forced qualification campaigns for Rust, ordinary
   Bun/TypeScript and declarative changes.

6. **Finish within the mandate.** Continue directly into review (optional unless requested or
   already required, without creating a second review/correction loop) and delivery without another
   human phase launch. Select the forge (GitHub via `gh` or Bitbucket via its verified CLI/API)
   from verified Git remotes even without a ticket; require no tooling from the other forge. If no
   remote is configured or forge write access is unavailable, deliver the verified local result and
   report that limit explicitly. On GitHub, link every resolved issue with `Closes #NNN` (never
   `Refs #NNN`) and preserve that line when updating the PR body. Inspect remote state before
   retrying uncertain external effects, verify the pushed revision, wait for required CI on the
   current head when in mandate, omit tracker operations when no ticket applies, and keep
   non-default actions (approval, merge, force-push, rewriting published history, direct push to a
   default or protected branch, deployment) separately authorized. Report what was broken, the
   demonstrated cause and fix, reproduction and regression results, original replay, execution
   environment, untested supported targets, actual delivery identity and any precise remaining
   blocker. Never describe a repair as demonstrated when reproduction or replay remains unavailable.

## Gotchas

- **Diagnosis returns a recommendation** — an authorized repair stops early; consume the confirmed
  cause and continue directly into repair and delivery without asking the user to launch each stage.
- **A disproved theory leaves its patch behind** — unsupported changes ship with the real fix;
  withdraw only the changes justified solely by that theory and resume diagnosis.
- **The reduced test passes on another surface** — the reported symptom remains untested; retain
  the original inputs and replay them at the affected boundary before delivery.
- **Resumption remembers only HEAD** — local changes, failed probes and spent budgets disappear;
  reconcile candidate contents, uncommitted edits and diagnosis history before continuing.

## Constraints

- Never repair from a diagnosis-only request. Apply the unified delivery default (dedicated work
  branch, ordinary push, review-ready PR, required CI) within its scope, honor explicit limits,
  never push directly to a default or protected branch, and require separate authority for
  approval, merge, force-push, history rewrite and deployment.
- Never call a hypothesis a confirmed cause, or missing, stale or inconclusive replay a success.
- Never require a tracker, unrelated forge, particular agent, subagent or model.
- Never introduce a second review loop, mirror gate or speculative test harness.
- Never reset investigation limits across retries, delegates or sessions, or discard foreign edits.
