---
name: tdd
description: >
  Develop owned behavior with test-driven development. Use when implementing features or bug fixes.
  Make sure to use this skill whenever owned executable behavior changes, even if tests are not
  requested. Excludes declarative changes without owned behavior; use native or existing validation.
license: MIT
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
   uncovered. Decide delegated choices; escalate only unresolved policy requiring human authority
   (irreversible effects, access rights, sensitive data, financial amounts, retention or external
   commitments).
2. Choose the smallest relevant existing or native oracle. For configuration without owned
   behavior, use its parser, schema, dry-run or execution instead of a declaration mirror test.
   When the interface itself needs design, define caller usage, inputs, results, invariants and
   error modes before writing tests, without expanding the scope.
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
   Before RED, check whether the behavior touches any of these high-risk failure classes and pick
   discriminating failure cases accordingly:
   - **Concurrency, locks, leases and retry idempotence:** overlapping real-store writers,
     commit-time constraint refusals and rollback, duplicate requests, and same-key changed-content
     rejection.
   - **Authorization and refusal controls:** permitted behavior, named refusals without forbidden
     effects, alternate entry points or bypasses (direct calls, aliases, missing context), valid
     empty inputs versus unreadable/missing/inconclusive probes, and observing refusal failure when
     the control is removed.
   - **Input integrity, resolved paths and resource bounds:** resolved symlink/path traversal,
     content validation over actual bytes, pagination/storage/memory/time limits, null or empty
     composite keys, and decompression bounds for user-supplied files.
   - **Process supervision and execution environment:** subprocess/process-group termination,
     visible cleanup failures, missing env/dependencies, file modes, timezones, and clean-checkout
     execution without preinstalled dependencies.
   - **Schema evolution and temporal boundaries:** pre-existing historical rows, immutability
     versus required purge/erasure paths, and controlled clocks versus fixed calendar dates.
4. Write one failing test for the next behavior. Include the affected failure paths. Run it and
   confirm the expected assertion fails because of the missing or broken behavior, rather than a
   setup or syntax error. A test already passing does not demonstrate the regression.
5. Implement only enough to pass that test. Run it again, then the existing checks relevant to
   the changed boundary. Repeat one behavior at a time rather than writing a speculative suite.
6. After green, simplify the code directly touched by the change while preserving its contract.
   Run the affected tests again. Leave broader refactoring to a separately requested cleanup pass.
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

## Constraints

- Observe the relevant failing behavior before changing owned implementation code.
- Never test private methods or internal call counts as a substitute for observable behavior.
- Never require additional permission for already authorized ordinary tests.
- Never add speculative abstractions, unrelated refactors, mirror gates or retries hiding flakes.
- Never claim a passing check covers an environment or boundary it did not exercise.
- Never lower a coverage threshold to make a package pass.
