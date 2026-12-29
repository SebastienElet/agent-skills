---
name: diagnosing-bugs
description: >
  Diagnose bugs and performance regressions. Use when behavior fails, throws, hangs, becomes slow,
  or a test is intermittent. Make sure to use this skill whenever a fix depends on understanding
  an unexpected failure, even if the user suggests a cause.
license: MIT
metadata:
  category: dev
---

# Diagnosing Bugs

## Overview

Establish a reproduction that can detect the reported symptom, reduce it, then test falsifiable
hypotheses one variable at a time. A suggested cause is a claim to investigate. Distinguish facts,
hypotheses and missing execution evidence throughout the diagnosis.

Adapted from [diagnosing-bugs by Matt Pocock](https://github.com/mattpocock/skills/tree/49dd158d1076134a641b33efb035946536778336/skills/engineering/diagnosing-bugs).
The upstream license is preserved in [LICENSE](LICENSE).

## Usage

Use `$diagnosing-bugs <symptom>` or `/diagnosing-bugs <symptom>` when investigating a failure.
For example: `Diagnose why concurrent invoice creation sometimes succeeds twice.` Inspect source
and existing probes freely; permission to diagnose does not authorize production mutation.
Diagnosis alone ends with the evidence and next action, without applying a repair. When diagnosis
runs inside an authorized repair workflow, return the confirmed evidence to the task owner so
repair continues without a new user go-ahead.

## Steps

1. Locate the affected flow and its callers. Read relevant ADRs, domain terminology, recent
   changes and local dependency configuration. Verify official dependency documentation before
   compensating for assumed external behavior. Redact secrets from every shared command or artifact.
2. Find the cheapest existing or native feedback loop: a failing test, public CLI invocation,
   HTTP request, browser interaction, trace replay or profiler. State the exact symptom it detects.
   For performance symptoms, select the mode before running a probe (read an existing capture
   without rerunning, qualify a timing measurement, or run an authorized optimization campaign; a
   diagnosis request alone authorizes no campaign).
   Execute it and retain the command, result and environment. A process exiting successfully is
   insufficient when the symptom is a wrong value, missing side effect or slow operation.
3. If the reproducing environment is unavailable, continue source inspection and prepare the
   probe. Label explanations as unverified hypotheses; ask only for the missing access or redacted
   artifact needed to execute it. Do not claim reproduction, confirmed cause or verified repair.
4. Reduce the failing scenario one input, caller or configuration element at a time, preserving
   the symptom. For intermittent failures, pin the controllable conditions and record reproduction
   frequency. Do not convert an intermittent bug into a passing check with retries or skips.
5. Rank plausible hypotheses with a prediction for each. Test one variable at a time, using a
   debugger, focused temporary instrumentation or bisection. For performance symptoms, apply these
   measurement validity checks:
   - State the claim, metric, decision criterion, revisions, commands and environment up front;
     compare equivalent workloads with production settings, warmup and interleaved runs where needed.
   - Count errors, rejections, timeouts and retries on both sides and confirm the intended work
     actually ran and was consumed inside the timed window (fast failures or dead-code elimination
     are not speedups).
   - Check load-generator utilization and physical plausibility against hardware limits; run
     profiling separately from timing and map hot paths to symbols and source.
   - Lead with **faster**, **slower**, **no measurable difference** or **inconclusive** with units,
     run counts and dispersion; label a single run as a single estimate, and treat missing validity
     checks or an unpaired profile as `inconclusive` / hypothesis only.
   - For an existing capture, read it with suitable tooling without rerunning or instrumenting a
     live process; for an authorized optimization campaign, establish a finite budget, validate
     sensitivity, freeze the baseline command, test one hypothesis per trial and revert non-gains.
     Keep instrumentation bounded and remove it after diagnosis.
6. Once execution confirms the cause, return the evidence when the scope is diagnosis-only or
   an enclosing repair workflow owns the continuation. Otherwise, for an authorized repair, turn the
   reproduction into the smallest failing regression test at the boundary owning the failure before
   applying the fix. If a
   temporary code or fixture mutation forces the red result, diff against a pristine pre-mutation
   copy to confirm the mutation landed
   before trusting that result. Preserve existing edits and undo only the temporary mutation after
   the probe, then apply the repair. If no adequate test boundary exists, report that gap and the
   available direct reproduction evidence explicitly.
7. Run the original scenario and the relevant required checks. Remove temporary instrumentation
   and disposable artifacts. Report the demonstrated cause, checks, execution environment and
   any supported environments left untested.

## Gotchas

- **Treating the user's suggested cause as established** — the wrong path gets patched; reproduce
  the symptom and test the prediction before choosing a fix.
- **Stopping all reading when remote access is missing** — useful preparation is lost; inspect the
  owned flow and prepare a probe while retaining the execution limitation.
- **A fast loop checking a different failure** — a green result hides the original bug; rerun the
  unreduced scenario after the fix.
- **Adding a debugging harness by reflex** — a temporary investigation becomes a maintained tool;
  prefer existing probes and follow repository policy before adding validation infrastructure.

## Constraints

- Never call a hypothesis a confirmed cause without relevant execution evidence.
- Never expose credentials or captured authentication headers in commands or reports.
- Never mutate production or external state without the relevant authorization.
- Never use retries, skips or relaxed assertions to hide an intermittent failure.
- Preserve independent authorized work when one environment blocks the reproduction.
