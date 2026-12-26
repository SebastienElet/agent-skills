---
name: qualify-project
description: >
  Qualify a project brief before building: frame the problem, inspect code, ADRs, tickets and
  mockups, cut scope, compare simple architecture options and surface only user decisions. Use when
  starting from an open brief or idea. Make sure to use this skill for upstream scoping and
  architecture qualification, even if unnamed. Excludes ready tickets, bug fixes and implementation.
metadata:
  category: product
---

# Qualify Project

## Overview

Turn a free-form project brief into a grounded scope recommendation and a simple architecture choice
in one read-only pass, inside the current conversation. Separate facts from assumptions, cut
unnecessary features early, compare only realistic architecture options, and end with the few
decisions that genuinely require the user's judgment.

## Usage

Use `$qualify-project <brief>` or `/qualify-project <brief>`, or paste an open project brief and
ask to qualify scope and architecture before development.

Example: `/qualify-project We want to let workspace admins schedule recurring CSV exports and notify recipients by email.`

Reply in the language of the brief. Return the entire result in the conversation: do not create
Markdown files, update trackers, open branches or modify code. Qualification authorizes read-only
research only, not specification publication, ADR edits or implementation.

## Steps

1. **Frame the problem and audience.**
   Restate in plain words the real problem, who experiences it, and the observable outcome sought.
   Separate three things explicitly:
   - **Requested**: what the brief states directly.
   - **Verified facts**: what you confirmed from primary sources.
   - **Assumptions**: what is inferred, unstated or not yet verified.
     Flag if the brief mixes distinct problems, uses ambiguous domain terms, or rests on a premise
     that existing evidence contradicts.

2. **Inspect existing artifacts (read-only).**
   Locate relevant sources first, then read primary evidence: codebase flows and data models, ADRs
   in force, related tickets or prior decisions, and linked mockups or designs. Search by domain
   concept, not only by the brief's wording, to catch existing or partial implementations. Identify:
   - what already exists and can be reused or extended;
   - binding constraints (ADRs in force, data/API contracts, permissions, compatibility, prior rejections);
   - gaps in access or evidence (report inaccessible, missing or truncated sources plainly instead
     of guessing or treating absence as disproof).
     Cite exact pointers (`path:line`, ADR ID, ticket ID, mockup link) for every fact used downstream.

3. **Cut and triage scope (`Keep` / `Defer` / `Drop`).**
   Default to subtraction. Evaluate every requested or implied feature against the core problem
   and existing capabilities, and assign one verdict:
   - **Keep**: required to solve the core problem now.
   - **Defer**: plausible future value, not required to deliver or validate the core outcome.
   - **Drop**: unnecessary, already covered by existing behavior, speculative, or poor cost-to-value ratio.
     Justify each verdict concisely, naming the facts or assumptions it rests on.

4. **Compare realistic architecture options.**
   For the `Keep` scope only, sketch 2 to 3 genuinely distinct, realistic options grounded in the
   existing codebase. Do not invent strawman rivals; if an ADR in force or existing structure leaves
   only one sensible shape, say so and explain why. Compare options on the criteria that matter for
   this change (simplicity and reader load, reuse of existing code, blast radius and compatibility,
   reversibility, operational cost).
   - Recommend the **simplest option that satisfies the need**, citing the facts and assumptions
     behind the recommendation.
   - Flag concrete risks beyond obvious callers: data contracts, shared state, failure modes,
     one-way doors, unverified unknowns and any contradiction with an ADR in force (never edit or
     silently supersede an ADR).
   - If choosing between options hinges on an open technology or dependency choice that merits a
     formal sourced comparison, note that `tech-choice` can optionally settle that single point.

5. **Deliver in the conversation and surface only user decisions.**
   Present the result in one scannable response in this order:
   1. Problem, audience, and separation of request vs. facts vs. assumptions
   2. Existing capabilities, reusable pieces, constraints and missing sources
   3. Scope table (`Feature | Verdict (Keep/Defer/Drop) | Basis & rationale`)
   4. Architecture options comparison, recommended simplest option, and risks
   5. Open decisions requiring the user's input

   Keep the final decision list minimal. Exclude facts you can verify yourself and reversible
   implementation details. Include only decisions that need human authority: contested scope cuts,
   challenged premises, trade-offs between genuinely open product/architecture paths, irreversible
   effects, or sensitive policy (access rights, sensitive data, amounts, retention, external
   commitments).
   For each decision:
   - order by dependency (ask only questions whose prerequisites are settled, highest impact first);
   - state in one line why it matters and what facts or assumptions support your view;
   - give a clear recommendation phrased so a short "yes" accepts it.
     If no decision requires user input, say so explicitly and stop. When the user replies in the same
     conversation, incorporate their choices, resolve any newly unblocked dependent decisions, and
     update the affected scope or architecture recommendation without restarting the whole pass.

## Gotchas

- **Asking the user for discoverable facts** — stalls parallel work and replaces evidence with
  memory; inspect code, ADRs, tickets and mockups first and escalate only genuine decisions.
- **Accepting the brief's feature list as fixed** — unnecessary features drive architectural
  complexity; challenge the premise and cut (`Defer`/`Drop`) before comparing architectures.
- **Inventing fake options or over-engineering** — strawman comparisons waste attention and bias
  toward heavy designs; compare only realistic shapes and default to the simplest one that works.
- **Blending facts with assumptions** — unverified guesses look like settled constraints; label
  every basis explicitly and report inaccessible sources as gaps.
- **Turning qualification into files, tickets or code** — adds friction and exceeds read-only
  authority; keep the entire deliverable in the conversation unless the user separately asks to
  save, publish or implement.

## Constraints

- Stay strictly read-only: never create or edit repository files, Markdown notes, ADRs, tracker
  issues, branches or code during qualification.
- Never silently override an ADR in force; report any contradiction as a risk or blocker.
- Never present an assumption, deduction or unavailable source as a verified fact.
- Never decide contested product scope, irreversible effects or sensitive policy from silence.
- Never require chaining other skills (`grilling`, `plan`, `tech-choice`, `issue-spec`,
  `wayfinder`) to complete a qualification pass.
