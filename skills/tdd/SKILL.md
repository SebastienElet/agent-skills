---
name: tdd
description: >
  Develop owned behavior with test-driven development. Use when implementing features or bug fixes.
  Make sure to use this skill whenever owned executable behavior changes, even if tests are not
  requested. Excludes declarative changes without owned behavior; use native or existing validation.
license: MIT
compatibility: >
  Consults same-version `codebase-design` when designing an interface or testing a refusal
  control.
metadata:
  category: dev
---

# Test-Driven Development

## Overview

Build one observable behavior at a time: red, green, then a small refactor while tests stay green.
Tests cross the public interface that owns the invariant, with expected outcomes independent of the
implementation. Repository instructions and ADRs govern the validation strategy.

Adapted from [tdd by Matt Pocock](https://github.com/mattpocock/skills/tree/49dd158d1076134a641b33efb035946536778336/skills/engineering/tdd).
The upstream license is preserved in [LICENSE](LICENSE).

## Usage

Use `$tdd <behavior>` or `/tdd <behavior>`, or apply it during an authorized implementation.
For example: `Fix duplicate invoice creation and add the regression test first.` Ordinary relevant
tests are part of that authorization; do not ask again when the behavior and test boundary are known.

## Steps

1. Locate the affected behavior, consumers, authoritative requirements and existing tests. Read
   the domain glossary when present. Name the behavior and the public boundary that can detect its
   failure. For each proposed test boundary, state in one line what it detects and what it leaves
   uncovered. Decide delegated choices; escalate only unresolved policy decisions requiring human
   authority.
2. Choose the smallest relevant existing or native oracle. For configuration without owned
   behavior, use its parser, schema, dry-run or execution instead of a declaration mirror test.
   Consult `codebase-design` when the interface itself needs design, without expanding the scope.
   If it is unavailable, report it and pause the work that depends on that interface design.
   Continue independent test cycles.
   Before adding a test, identify its actual CI step and prerequisites, including whether
   dependencies are installed. Replay in that context, using a commit archive without
   `node_modules` when that is how CI runs; module-level resolution of an installed CLI can fail
   before any assertion despite a green local preflight.
   Establish whether the test runner checks types; if it only transpiles, run the project's separate
   typecheck, including affected fixtures and port implementations, before declaring readiness.
3. Read [references/tests.md](references/tests.md) when choosing assertions and
   [references/dependencies.md](references/dependencies.md) when substituting dependencies.
   Exercise the real database or protocol when it owns the invariant; prefer in-memory application
   dependencies over mocks of internal calls. Search added or changed tests for date literals;
   distinguish fixed calendar cases from assumptions about today and use the controlled-clock
   procedure in `references/tests.md` for the latter.
   Before RED, filter failure cases by production realism and irreversibility cost: write guards
   and failure-path tests for defects realistic in normal production use, and decline speculative
   code or tests for theoretical or ultra-rare edge cases on easily reversible periphery (such as
   contrived runtime tampering or manually corrupted client storage on a reversible UI preference),
   even when suggested. Always keep strict discriminating tests for genuinely exploitable security
   flaws (regardless of rarity) and costly or irreversible invariants (data integrity, financial or
   legal effects, isolation boundaries, public contracts). Choose discriminating failure cases for
   the risks the behavior touches:
   - **Process supervision and child processes:** bound every wait, escalate termination for owned
     process groups, verify cleanup completes before any success receipt, and test a second signal
     during cleanup, a termination-resistant child, an unresponsive worker, truncated output with
     exit 0, and cleanup failure after success or failure using bounded offline tests.
   - **Execution environment:** verify explicit target resolution independent of cwd or branch
     (with target options before or after subcommands), observed environment values, non-UTC
     timestamps, tracked executable bits, and missing-base diagnostics.
   - **Bounded local storage and collections:** test max size, expiry/eviction with an injected
     clock, and pagination limits without loading unbounded datasets.
   - **Contracts and claimed layers:** prove guarantees claimed by normative documentation
     (external API/CLI contracts, `--help`, ADRs) at the layer enforcing them rather than through
     mirror checks.
     For refusal controls, use `codebase-design/references/controls.md` when available for the
     applicable contract, bypasses and refusal evidence; otherwise verify the protected value at the
     owning boundary, alternate entry points, permitted controls, valid empty inputs and fail-closed
     refusals on unavailable or incomplete inputs directly.
4. Write one failing test for the next behavior. Include the affected failure paths. Run it and
   confirm the expected assertion fails because of the missing or broken behavior, rather than a
   setup or syntax error. A test already passing does not demonstrate the regression.
5. Implement only enough to pass that test. Run it again, then the existing checks relevant to
   the changed boundary. Refuse requests to weaken a failing test (`skip`, `todo`, `retry`,
   inflated timeout/threshold or relaxed assertion) to turn a suite green, even under deadline
   pressure; keep the failing test intact and fix the owning production behavior instead, or
   escalate if the underlying contract itself must change. Repeat one behavior at a time rather
   than writing a speculative suite.
6. After green, simplify the code directly touched by the change while preserving its contract.
   When the change retires or contradicts a business concept, rename any bounded internal module or
   symbol whose name still encodes the retired concept in the same change unless the requester
   explicitly locked scope or the rename would break an external public contract; in those cases,
   preserve the boundary, flag the obsolete name in the delivery report and propose a follow-up
   rename, deprecation or dedicated issue. Run the affected tests again. Keep unrelated legacy
   modules and separately requested refactoring passes outside this red-green cycle.
7. Select only checks the repository already runs for affected files and consumers. Reuse evidence
   after comparing relevant source, oracle, configuration, dependency, environment and integration
   inputs; preserve its provenance and the reason for reuse. Run missing or invalidated affected
   checks and report the selection, actual environment, outcomes and limits. If selection is
   uncertain, investigate the affected scope and existing checks and state the evidence gap;
   uncertainty does not require the complete suite.
   A missing integration environment is missing evidence; a passing unit substitute does not
   prove the database or protocol contract. When an affected CI check enforces a coverage threshold,
   run or reuse its exact coverage command and cite the figure against the threshold. Evidence
   counted only by another configuration does not establish that threshold.

## Gotchas

- **Reconfirming an established test boundary** — routine work stalls; reuse the existing contract
  and authorization, asking only when a material decision remains unresolved.
- **Recomputing the expected value** — the test can repeat the same defect; use a worked example,
  requirement or independently known result.
- **Replacing the invariant owner with a mock** — integration failures disappear; run the actual
  database or protocol at the boundary that owns the guarantee.
- **Testing a declaration against itself** — maintenance grows without detecting a real defect;
  use native validation and follow the existing policy before proposing any new validation tooling.
- **Preserving a legacy internal name that contradicts the new behavior** — treating its rename as
  an unrelated refactor leaves the codebase asserting a retired business rule; rename bounded
  internal modules and symbols invalidated by the change when scope is open, and preserve explicit
  scope locks or external public contracts while flagging the obsolete name for follow-up.
- **Weakening a failing test under time pressure** — adding `skip`, `todo`, `retry`, higher
  timeouts or looser assertions turns the suite green while leaving the real defect intact; keep
  the test strict and fix the production code.

## Constraints

- Observe the relevant failing behavior before changing owned implementation code.
- Never test private methods or internal call counts as a substitute for observable behavior.
- Never require additional permission for already authorized ordinary tests.
- Never add speculative abstractions, unrelated refactors, mirror gates or retries hiding flakes;
  renaming a bounded internal module or symbol whose name encodes a business concept retired by the
  current change belongs to an open-scope change, while explicit scope locks and external public
  contracts are preserved and flagged for follow-up.
- Never claim a passing check covers an environment or boundary it did not exercise.
- Never weaken a failing test (`skip`, `todo`, `retry`, inflated timeout/threshold or relaxed
  assertion) to make a suite pass, even when explicitly asked under urgency; fix the owning
  production code or escalate a genuine contract change instead.
- Never add speculative guards or tests for theoretical or ultra-rare edge cases on easily
  reversible periphery; always keep strict tests for genuinely exploitable security flaws
  (regardless of rarity) and costly or irreversible invariants.
- Never lower a coverage threshold to make a package pass.
