---
name: blast-radius
description: >
  Assess what a change could break beyond the diff and prove its core safety assumption by running
  real code. Use when evaluating downstream impact, hidden coupling, or whether a change is safe to
  ship. Make sure to use this skill whenever asked what else a change could break, even if blast
  radius is unnamed. Excludes standards review, PR verdicts, and active bug diagnosis.
metadata:
  category: dev
---

# Blast Radius

## Overview

Identify what a change can break outside the diff before it ships, and test the safety assumption it
relies on by executing real code. Listing lexical callers is insufficient because real failures hide
in shared locks, lifecycle timing, wire or storage contracts, and dependency internals. A plausible
prose argument is never proof; every load-bearing assumption must be executed or explicitly marked
`unproven`.

## Usage

Use `$blast-radius <diff, branch, commit, or PR>` or `/blast-radius <diff, branch, commit, or PR>`,
or apply it when asked what else a change could break or whether a subtle change is safe to ship.
For example: `Check what flipping this lock-timeout default could break elsewhere before I merge.`
This invocation authorizes read-only inspection of the repository and dependencies plus running
disposable proof scripts outside tracked paths; it does not authorize editing production files,
committing, publishing, or merging. Local standards review, open-PR merge verdicts, and active bug
diagnosis remain separate workflows.

## Steps

1. **Anchor the change.** Resolve the exact target (working diff, commit range, branch, or PR
   commits) and record the base and head references. Summarize the effective behavior change,
   including implicit effects the diff does not spell out such as flipped defaults, altered
   ordering, removed guards, or changed error paths.
2. **Isolate the core safety assumption.** Identify the one or two load-bearing facts the change's
   safety depends on—for example, that a shared lock is never held across an I/O wait, or that a
   cleanup path only drops expired entries. Focus investigation on validating or refuting those
   facts before listing secondary concerns.
3. **Trace beyond caller grep.** Follow non-lexical couplings the change touches:
   - pinned dependency internals and local patches (inspect the installed or locked version rather
     than assuming documented behavior);
   - runtime ordering and resource ownership (async scheduling, teardown and signal handling,
     shared locks, timeouts, and process lifecycles);
   - implicit contracts (wire and JSON payloads, database columns and constraints, persisted state,
     environment variables, feature flags, and downstream consumers several hops away).
     Cite real `file:line` references for every finding, and report searches that return nothing
     explicitly.
4. **Prove or refute the safety assumption by running code.** Write and run the smallest disposable
   script or targeted test outside tracked production paths that imports the real module or pinned
   dependency and invokes the critical path, failing loudly if the assumption breaks. Classify each
   load-bearing assumption on the evidence ladder and state the execution environment:
   - **Level 1 — Asserted:** prose reasoning only (insufficient).
   - **Level 2 — Located:** traced to a concrete `file:line` or pinned dependency source.
   - **Level 3 — Traced:** failure path walked step by step and shown unreachable statically.
   - **Level 4 — Executed:** disposable script or targeted test exercised the real code path with
     observed output.
   - **Level 5 — Reproduced:** exercised end to end in the running application or realistic target
     environment.
     Mark any assumption that stops below Level 4 as `unproven` and state what blocked execution.
5. **Separate confirmed risks from cleared checks.** For each confirmed risk, state the failure
   mechanism, real `file:line`, realistic likelihood and impact, and the observed proof or check.
   List investigated areas that held up separately under cleared checks with the basis for clearing
   them. For wide or high-impact changes, delegate an independent fresh read-only pass when
   available—supplying the anchored scope without your prior conclusions—and reconcile any
   discrepancies before reporting.
6. **Deliver the report and clean up.** Remove temporary scripts outside the checkout, redact any
   secrets or private data from outputs, and return a direct report with five sections:
   - **Effective behavior change:** what changed, including non-obvious effects.
   - **Core safety assumption:** the assumption, evidence level reached (1–5), execution
     environment, command output, or `unproven`.
   - **Confirmed risks:** failure mechanism, `file:line`, likelihood and impact, and proof.
   - **Cleared checks:** what was checked and why it holds.
   - **Cheapest guardrail before shipping:** the minimal regression test or check that catches the
     real failure.

## Gotchas

- **Stopping at lexical caller grep** — symbol searches miss wire formats, database columns, shared
  locks, lifecycle ordering, and dependency internals; trace runtime couplings and inspect pinned
  library source beyond the diff.
- **Accepting a convincing writeup as proof** — plausible prose hides false assumptions about timing,
  concurrency, or library behavior; run a disposable script against the real code path or mark the
  safety assumption `unproven`.
- **Mixing speculative maybes with confirmed risks** — unverified noise buries real breakage; keep
  confirmed risks with `file:line`, likelihood, and impact separate from cleared checks and report
  empty searches explicitly.
- **Leaving proof scripts inside the working tree** — temporary probes can leak into commits or
  skew local checks; create disposable scripts in a temporary directory outside the repository and
  remove them when done.

## Constraints

- Never report a safety assumption as proven without Level 4 or Level 5 execution evidence and a
  named execution environment; mark lower levels `unproven`.
- Never invent callers, API contracts, or library internals; cite real `file:line` references or
  pinned dependency sources and state empty searches explicitly.
- Never modify tracked production files, commit, publish, or merge under blast-radius analysis
  authority; keep disposable scripts outside tracked paths unless a separate change authorizes a
  test.
- Redact credentials, tokens, and private payloads before sharing command output or reports.
