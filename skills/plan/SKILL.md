---
name: plan
description: >
  Prepare an architecture or actionable development plan. Use when asked to plan a change or when
  consequential design choices need resolution before implementation. Make sure to use this skill
  whenever an ongoing task needs that preparation, even without a ticket. Excludes obvious changes,
  functional issue specification and codebase-wide improvement surveys.
metadata:
  category: dev
---

# Plan

## Overview

Turn an authorized outcome into a proportionate design and verifiable units of work, settling
module responsibilities, public interfaces, test boundaries and reserved-decision escalations
directly. A standalone plan is a deliverable; a plan inside authorized development returns to the
same task owner and continues within its mandate.

## Usage

Use `$plan <change>` or `/plan <change>`, or apply it when development needs design preparation.
For example: `/plan Design invoice export; return the plan only.` Return the plan in the
conversation unless saving to a specific destination is authorized. Planning alone authorizes no
implementation, code scaffold, tracker write or publication.

For `Plan then implement invoice export and verify it; do not push`, preserve the existing owner
and mandate and continue the authorized development without a new plan-approval checkpoint. An
explicit request to stop after planning, an ADR contradiction or a decision reserved to the user
still bounds continuation.

## Steps

1. **Bound the preparation.** Retain the requested result, consumers, acceptance criteria,
   exclusions and permitted effects. In composition, recover these from the owner's current state
   rather than starting another workflow. If the approach is obvious and no consequential design
   choice remains, return the short intended change and relevant existing check; skip alternatives
   and a formal plan. A standalone request ends there; an implementation owner continues.

2. **Ground the change.** Locate the affected flow and its consumers before bulk reading or
   delegation. Inspect current behavior, domain vocabulary, applicable ADR status and scope,
   contracts and existing checks. Treat the request's implementation suggestions as claims to
   verify. Separate sourced facts, assumptions and unknowns; verify consequential external
   dependency behavior against its official documentation and local configuration. Cite relevant
   source revisions so a later implementer can recheck them.

3. **Resolve the prerequisites.** Resolve facts and delegated choices within the mandate. Escalate
   only decisions whose effects require human authority (irreversible effects, access rights,
   sensitive data, financial amounts, retention or external commitments); prepare isolated
   alternatives for new sensitive policy choices and ask only the remaining human questions.
   Preserve decisions already acquired. An apparent ADR conflict calls for investigation; a
   confirmed contradiction blocks the affected path, not an opportunistic ADR edit. Continue
   independent preparation within the mandate.
   For a prerequisite in another repository, verify its actual state on the target branch, prepare
   a concise draft or link the existing request with its unknowns and resumption condition, and
   continue independent preparation within the plan-only boundary. Do not turn a bounded plan into
   a questionnaire, full functional specification or multi-session decision map.

4. **Sketch and choose.** Describe caller usage, responsibilities, public interfaces, invariant
   enforcement and relevant failure paths. Include inputs, results, ordering and errors beyond type
   signatures; apply the deletion test so abstractions carry real decisions rather than passthrough
   delegation. When encoding rules derived from text, cite the applicable source, status and
   version, reference dates, inclusive/exclusive bounds, exceptions and counting modes before
   implementation. For external writes, address partial failure, idempotence and safe retry; for a
   replacement, inventory existing guarantees and their oracles first.
   Challenge the design's invariants and failure paths against core operational risk classes where
   relevant:
   - **Transactions, locks, leases and retry idempotence** (concurrent writers, commit-time
     constraint refusals, replay vs changed-content handling, sequential ID allocation).
   - **Authorization, tenant scoping and refusal controls** (alternate entry points, resolved input
     integrity, diagnostic failures on unreadable/missing probes, path/symlink boundaries).
   - **Resource bounds and operational limits** (pagination caps, bounded local storage and
     request-keyed memory, file-analysis size/time/memory limits, frequent-route cost).
   - **External writes, schema evolution and immutability** (cross-system recovery, historical row
     migrations, purge/erasure compatibility).
   - **Process supervision and execution environment** (subprocess/process-group shutdown, visible
     cleanup failures, inherited env/timezone/file-mode assumptions, controlled clocks).
     When viable designs have materially different consequences, compare at least two distinct
     sketches against the same relevant criteria: caller effort, locality, testability, compatibility,
     operational risk or cost. State the chosen design, evidence, rejected alternative and remaining
     limits. Do not manufacture a competition around a settled choice. Parallel exploration or a
     prototype is optional: use it only for a discriminating uncertainty, within available
     capabilities, authorization, isolation and budget; otherwise keep sketches in the conversation.
     Never require executable stubs or commit planned breakage as a planning artifact.

5. **Sequence verifiable results.** Size the plan to the change. Prefer independently verifiable
   behavior over layer-by-layer task lists, with only genuine blocking dependencies. For each
   unit, identify its observable result, prerequisites and relevant existing or native oracle,
   including meaningful failures. Preserve required guarantees during migrations. Name any
   missing essential evidence and its consequence without inventing a validator or universal
   verification template. Work units need not be tickets, commits, sessions or PRs.

6. **Return a usable plan.** Include the outcome and scope, constraints and sources, chosen
   responsibilities and contracts, consequential decisions and alternatives, units and dependencies,
   verification criteria, risks and unresolved prerequisites. Keep only detail needed to act;
   source pointers are discovery aids, not a frozen file-by-file implementation recipe. Future
   implementers rediscover current code and contracts before changing them. Distinguish checks
   proposed from checks actually performed, with their candidate, environment and uncovered targets.
   In an ongoing development task, state clearly what is ready to execute, what requires retry, a
   human decision or an external prerequisite, and any missing essential evidence: readiness
   concerns preparation only, and missing essential evidence or a reserved decision stays explicit.
   A standalone plan ends at the requested deliverable; an intermediate plan returns the next
   authorized action to its owner without adding publication or review authority.

7. **Revise on contrary evidence.** When diagnosis or implementation refutes an assumption,
   identify the observation, affected decision and dependent units. Reopen the affected interface
   or contract choice, escalate any newly reserved human decision, or return reproduction and
   root-cause questions to diagnosis when applicable. Revise the affected plan and verification
   criteria, retaining still-valid decisions and evidence. Repeated workarounds are a reason to
   reassess the design, not accumulate exceptions. Return the revision to the same owner within
   the existing recovery budget; a new sketch or session never resets it or expands authority.

## Gotchas

- **Every change gets competing designs** — an obvious edit becomes a workshop; apply the small
  change exit before sketching and compare only consequential open choices.
- **A plan silently changes the mandate** — planning starts code or stalls authorized development;
  retain the original request class and return to its owner at the correct boundary.
- **A snapshot becomes an implementation script** — later agents follow stale paths and shapes;
  pass constraints, decisions and verification criteria with sources to rediscover.
- **A failing assumption attracts patches** — the plan's dependent units remain unsound; reopen
  the affected design and refresh its evidence before continuing them.

## Constraints

- Never infer implementation, sensitive-policy approval or external-write authority from a plan.
- Never override an ADR in force or bypass explicit invocation restrictions.
- Never silently expand a bounded plan into implementation, full specification authoring or
  unrelated architectural redesign.
- Never require a tracker, subagent, model, prototype, plan file or new gate for preparation.
- Never present proposed verification as executed evidence or a ready plan as a verified product.
