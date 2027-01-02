---
name: assertledger
description: >
  Qualify committed regressions with the installed AssertLedger CLI; replay AssertLedger evidence.
  Use when `bug-fix` reaches stable RED/GREEN revisions or qualification or replay is requested.
  Make sure to use this skill for those cases even if unnamed. Excludes routine TDD, coverage,
  general review and purely declarative changes.
compatibility: Requires the installed native assertledger CLI on PATH and Git; container execution also requires a compatible container daemon and a locally available digest-pinned image.
metadata:
  category: dev
---

# AssertLedger

## Overview

Qualify a committed regression against corrected code, a declared fault, and a neutral control, or
replay an existing `manifest.json`. The installed `assertledger` binary is the sole source of truth
for commands, supported languages, adapters, and eligibility; this skill covers only triggering,
capability discovery, and operator guardrails. The operator supplies the fault and neutral control
rationale; AssertLedger does not prove overall program correctness, producer authenticity, or
freedom from flaky tests.

## Usage

Use `$assertledger <repository and regression>` or `/assertledger <manifest to replay>` (for
example: `Check whether the committed regression detects the supplied buggy revision.`). Run once
from `bug-fix` after RED/GREEN and stable committed revisions, or on a direct qualification or
replay request. Skip for routine `tdd`, ordinary `implement`, coverage, general review, or purely
declarative changes; use `proof-integrity-review` when the verification mechanism itself changes.
Obtain `assertledger` via the host's declared tool installation, never via `bun`, `npm`, or `npx`.

## Steps

1. Verify `assertledger` is on `PATH` and runnable (for example, `assertledger version`). If absent
   or failing, report the explicit limitation and stop without presenting execution as valid proof.
2. For an existing manifest, run `assertledger replay <manifest.json> --json` directly without
   `doctor`, new campaign inputs, or rerunning tests, then jump to step 5.
3. For a campaign, read real capabilities from the installed CLI instead of assuming static language
   exclusions: run `assertledger --skill` if exposed; otherwise read `assertledger check --help`
   (and `assertledger verify --help` as needed) plus static `assertledger doctor <repo> --json`
   (omit `--runtime` and `--allow-unsafe-execution` unless authorized). If `doctor` or `check`
   refuses the repository or runner, report the refusal (`assertledger explain CODE --json`), retain
   native tests, and stop.
4. Confirm operator-supplied inputs (committed `--before`, `--after`, `--neutral`,
   `--neutral-reason`, test paths or versioned request, fresh relative `--out`) and explicit
   execution authorization: `--container-image <image@sha256:digest>` or `--allow-unsafe-execution`
   (`--dry-run` previews without proof). Never mix modes or infer permission from installation or
   project config.
5. Run `assertledger check` (or `verify`) with `--json` using the CLI's documented flags, preserve
   exit status and artifacts, and always run `assertledger replay <manifest.json> --json`. Accept
   positive evidence only when verdict is `VERIFIED` and replay returns `valid: true`. Report the
   fault, revisions, candidate, environment, isolation mode, artifacts, and every failure,
   `REJECTED`/`INCONCLUSIVE` verdict, error, invalid replay, or limitation (`explain CODE --json`).

## Gotchas

- **Assuming static language limits** — guessing eligibility blocks supported stacks or forces
  invalid adapters; inspect `--help`, `doctor <repo> --json`, or `--skill` on the installed binary
  and report any refusal as a limitation.
- **Implicit install or client setup** — `install`, `plug --write`, `connect --write`,
  `setup --write`, `init`, or `bun`/`npm`/`npx` mutates the checkout or duplicates the skill/MCP
  config; preview only when setup is explicitly requested.
- **Misreading verdicts or operational errors** — `VERIFIED` with `valid: false`, `REJECTED` or
  `INCONCLUSIVE` with `valid: true`, crashes, timeouts, missing `manifest.json`, or `--dry-run` are
  never positive proof; require `VERIFIED` plus `valid: true` and retain all failures.
- **Altering symlinks or overwriting evidence** — removing symlinks, inventing exclusions, or
  reusing an output directory corrupts declared evidence; keep the checkout intact, report refusals
  verbatim, and choose a new relative `--out` path.

## Constraints

- Never invent fault semantics, neutral controls or rationale, observed results, or execution
  authorization (`--container-image` vs `--allow-unsafe-execution`).
- Never run implicit installation or configuration (`install`, `plug --write`, `connect --write`,
  `setup --write`, `init`, `bun`, `npm`, `npx`), pull images, or alter exclusions implicitly.
- Never pin an exact AssertLedger version or hardcode excluded languages/frameworks; read
  capabilities and options from the installed binary.
- Never accept positive evidence without both verdict `VERIFIED` and replay `valid: true`, or treat
  replay validity as proof of execution, authenticity, or overall correctness.
- Never present an absent binary, CLI refusal, operational failure, incomplete output, or demo as
  valid evidence; preserve native test and CI requirements.
