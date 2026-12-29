---
name: system-audit
description: >
  Audit an existing system read-only and produce a phased stabilization plan. Use when asked for an
  audit, stabilization, operational architecture review, or why a service is unstable. Make sure to
  use this skill whenever cross-cutting reliability or runtime risks appear, even if audit is
  unnamed. Excludes local bug fixes, diff reviews, greenfield briefs and implementation.
metadata:
  category: dev
---

# System Audit

## Overview

Perform a strictly read-only, cross-cutting diagnostic of an existing system and return a phased
stabilization plan in the current conversation. Inspect code, configuration, runtime boundaries,
and delivery pipelines to surface operational risks with concrete evidence, unavailable checks,
verifiable exit criteria, and open decisions without mutating the audited repository.

## Usage

Activate automatically from natural-language requests for a system audit, stabilization roadmap,
operational architecture review, or root-cause analysis of an unstable service, or invoke directly
with `$system-audit <scope>` or `/system-audit <scope>`.

Example: `Why is this background sync service unstable, and how should we stabilize it safely?`

Reply in the user's language and deliver the full report in the conversation. Do not edit files,
write the report into the repository, create tracker issues, or implement fixes.

## Steps

1. **Bound scope and run native read-only checks.** Identify entrypoints, services, state stores,
   manifests, CI workflows, and deployment configuration. Prefer already installed native tools
   (`git`, `rg`, package-manager audit and lockfile checks, typecheckers, schema or container
   validators, and OS or platform inspectors) over custom scripts. Record every check that cannot
   run due to missing tools, credentials, or environment access as unavailable.

2. **Audit five operational axes with evidence.** Read primary sources and attach exact pointers
   (`path:line`, config key, workflow, or command output) to each finding. Label facts, inferences,
   and unverified gaps distinctly:
   - **Sources of truth and lifecycle:** state ownership, valid transitions, drift across
     persisted, cached, and derived stores, orphaned lifecycles, and active legacy paths.
   - **Security and supply chain:** auth and trust boundaries, secret exposure, unpinned
     dependencies, images, or CI actions, lockfile integrity, and native vulnerability checks.
   - **Concurrency, locks, and processes:** races, idempotency, lock acquisition, expiry and
     reentrancy, bounded waits, signal handling, process-group termination, and child cleanup.
   - **Storage, retention, and atomicity:** transaction boundaries, atomic writes and renames,
     partial-failure recovery, migrations, backups, and unbounded growth or missing retention/purge.
   - **Real external contracts and CI/production parity:** upstream APIs, schemas, retries,
     timeouts, rate limits, error shapes, and OS, architecture, runtime, container, or config
     drift between local, CI, and production.

3. **Sequence stabilization in safe order.** Group remediation into four ordered stages so early
   changes reduce risk without breaking recovery:
   1. **P0:** contain active outage, security, corruption, or leak risks.
   2. **Real contracts:** verify and harden live external interfaces and CI/production parity.
   3. **Observation or pilot with rollback:** instrument, shadow, or roll out reversibly with an
      explicit rollback condition and path.
   4. **Legacy removal:** delete superseded paths only after replacement behavior is verified.

4. **Deliver the structured report.** Present one scannable response with these sections in order:
   1. **Scope and checks:** audited boundary, revision, native checks run, and unavailable checks.
   2. **Findings by axis:** severity, evidence pointer, operational impact, and fact vs. inference.
   3. **Phased stabilization plan:** ordered phases, each with **verifiable exit criteria** (exact
      command, probe, or observable condition) and rollback path where applicable.
   4. **Out of scope:** uninspected areas, deferred cleanups, and excluded work.
   5. **Open decisions:** unresolved trade-offs, policy questions, or unverified assumptions
      requiring human arbitration, each with a concise recommendation.

## Gotchas

- **Treating an unavailable check as green** — missing tools, secrets, or production access hide
  high-severity risks; report every skipped probe explicitly as unverified.
- **Removing legacy paths before proving contracts** — premature deletion breaks undocumented
  consumers and removes fallback; validate real contracts and run a reversible pilot first.
- **Writing custom probe scripts or installing tools** — ad-hoc scripts add noise and mutate the
  environment; use existing native tools and record capability gaps instead.
- **Reporting claims without pointers** — generic advice stalls stabilization and erodes trust;
  back every finding with exact file lines, manifests, or observed command outputs.

## Constraints

- Stay strictly read-only: never edit repository files, write reports into the audited checkout,
  create issues, or implement fixes during the audit.
- Never install tools, alter host configuration, or execute destructive commands during inspection.
- Never present an inference, skipped check, or inaccessible environment as verified fact.
- Give every phase verifiable exit criteria and preserve the P0 -> real contracts -> observation or
  pilot with rollback -> legacy removal order.
- Remain fully standalone: do not depend on or reference any other skill or external harness.
