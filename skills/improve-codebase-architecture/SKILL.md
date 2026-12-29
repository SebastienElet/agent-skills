---
name: improve-codebase-architecture
description: >
  Survey architectural friction and present structural refactoring candidates. Use when asked for an
  architecture review, a codebase overhaul, or a broad refactoring. Make sure to use this skill
  whenever a natural-language refactoring request targets structure rather than local cleanup.
  Excludes routine edits, local fixes, small-diff reviews, and operational stability audits.
license: MIT
metadata:
  category: dev
---

# Improve Codebase Architecture

## Overview

Find concrete places where understanding or changing one behavior requires unnecessary coordination
across modules or boundaries. Present bounded structural candidates with before/after visuals and
evidence, then explore the one the user selects. This is an architectural survey and design
conversation about code structure, not an authorization to modify code, contracts, or decisions,
and not an operational audit of a running system's runtime reliability, processes, locks, or
production environment.

Adapted from [improve-codebase-architecture by Matt Pocock](https://github.com/mattpocock/skills/tree/d81f3a183412e71a5b1e84ca21bc1a35eea03a60/skills/engineering/improve-codebase-architecture).
The upstream license is preserved in [LICENSE](LICENSE).

## Usage

Use `$improve-codebase-architecture <scope>` or `/improve-codebase-architecture <scope>`, or ask in
natural language for an architecture review, structural analysis, or broad refactoring of a codebase
or area. For example: `Review the architecture of the invoice import flow and propose structural
refactoring candidates.`

This workflow covers structural architecture surveys and design exploration. Keep it distinct from
routine edits, local bug fixes, small-diff reviews, behavior-preserving local cleanup, and
read-only operational audits investigating why a deployed or local service is unstable (process
lifecycle, concurrency, storage retention, security supply chain, or production/CI parity). The
request authorizes read-only source inspection, a temporary visual report, and interactive
exploration of the selected candidate; code edits, contract or ADR changes, permanent
documentation, and publication require separate explicit authorization.

## Steps

1. Locate the requested area and its consumers. Without a named area, inspect recent history and
   choose a bounded part that repeatedly changes; state that scope before scanning. Read the
   domain glossary and relevant ADRs in force before drawing conclusions about the architecture.
   If the user's primary question is operational instability rather than code structure (runtime
   reliability, process lifecycle, locks, storage retention, supply chain, or production/CI
   parity), state that boundary clearly instead of running a structural refactoring survey.
2. Evaluate module depth, cohesion, locality, dependency boundaries, and test surfaces directly
   from the codebase. Judge depth by the behavior and invariants an interface hides from callers,
   not by line counts or file counts. Retain canonical domain names and every architectural
   constraint in force. Do not diagnose a useless module from one adapter, one caller, or a
   line-count ratio alone; preserve boundaries that enforce a real domain, transaction, or trust
   invariant.
3. Inspect the located flow and record concrete structural friction: scattered decisions,
   duplicated sources of truth, leaking internals, duplicated policy, excessive caller knowledge,
   or a test boundary unable to exercise the real failure. Use a fresh reader for bounded synthesis
   when available; pass known source locations rather than delegating the search. Separate observed
   behavior from speculative improvement, and flag any incidental operational or runtime risks as
   out-of-scope observations rather than folding them into structural refactoring candidates.
4. Select a small set of candidates with a demonstrated problem, proposed direction, invariant to
   preserve, expected gain, and relevant validation gap. Do not propose a complete replacement
   interface yet. If a candidate conflicts with an ADR in force, mark the conflict and stop that
   implementation path; proposing investigation does not supersede the decision or authorize
   editing the ADR.
5. Read [references/report.md](references/report.md) and generate a self-contained HTML report in
   the operating-system temporary directory with a unique filename. Use before/after diagrams,
   source locations, and a recommendation strength for each candidate. Open it with an available
   preview tool and give the absolute path. If preview is unavailable, retain the file and report
   that limitation; do not claim the rendering was checked.
6. Ask which candidate the user wants to explore. Only after the user selects one, walk through its
   open constraints, alternatives, domain invariants, contract impacts, and test boundaries in
   dependency order—asking only decisions whose prerequisites are settled, with a concrete
   recommendation and trade-off for each. Wait for the user's answers before treating any decision
   as settled. Return a concise decision log of settled choices, explicit assumptions, and
   remaining blockers without automatically changing code, contracts, the glossary, or ADRs.
7. Hand off the selected outcome to whatever next step the user explicitly authorizes—such as a
   behavior-preserving cleanup, a written specification, an ADR proposal, or a dedicated
   implementation scope. Choosing a candidate or completing its exploration alone authorizes none
   of those changes.

## Gotchas

- **Scanning the whole repository by default** — unrelated debt overwhelms the useful finding;
  bound the area using the request or actual change history before reading deeply.
- **Equating depth with merging files** — domain or transaction boundaries disappear; state the
  responsibility and invariant before proposing consolidation.
- **Conflating structural refactoring with an operational audit** — runtime instability, process
  lifecycle, locks, or production/CI parity issues get misframed as module reorganization; state
  the boundary and keep operational risks separate from structural candidates.
- **Turning the report into a repair pass** — an advisory survey changes behavior or contracts
  without approval; finish the visual candidates and wait for a separately authorized scope.
- **Writing domain documentation during exploration** — proposals become durable authority; return
  the decision log and save it only under the user's established write authorization.

## Constraints

- Keep the workflow read-only on repository files: never modify code, contracts, ADRs, or permanent
  documentation from survey or exploration authority alone.
- Stay focused on structural architecture and refactoring surveys; do not silently expand into
  routine edits, local bug fixes, small-diff reviews, or operational stability audits of a running
  system.
- Preserve domain vocabulary and every architectural decision in force; mark ADR conflicts as
  blocked instead of overriding them.
- Never turn a design heuristic or speculative candidate into a certain defect without evidence.
- Explore a candidate's trade-offs and design decisions only after the user selects it from the
  survey, and never treat silence or a recommendation as an approved decision.
