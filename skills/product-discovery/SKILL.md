---
name: product-discovery
description: >
  Collect product questions over time and batch the decisions that unblock them. Use when adding
  to a product inbox, reviewing a batch before tickets, or applying shared product decisions.
  Make sure to use this skill whenever several requests need one triage pass, even if no tracker
  is named. Excludes single project briefs, ordinary domain questions and ready tickets.
compatibility: >
  The optional ledger check uses Bun. Use orchestrate at handoffs, requirements-clarification for
  reserved decisions, and issue-spec and issue-creation for requested product issues. Tracker
  access depends on the requested operation.
metadata:
  category: product
---

# Product Discovery

## Overview

Collect one sentence at a time and spend human attention on shared choices. Investigate each
unknown once per applicable scope. Keep a private ledger across sessions so a decision can unblock
several requests without turning each question into a specification or tracker issue.

## Usage

Use `$product-discovery` or `/product-discovery` with a request, a batch or a reply to a review.
Respond in the user's language.

- **Capture** — "Add archive search to the product inbox." Save the wording, source, date and
  project. Reuse an equivalent request ID, preserving new evidence. Confirm in one line and stop.
  A bare question inside an explicit inbox entry is capture. A plain domain question outside it
  does not start discovery.
- **Review** — "Process the inbox for Atlas and prepare the issues." Investigate the changed
  subset and its dependencies. A status-only request reads existing state without starting research.
- **Decide** — "D003 A, defer D007." Apply the answers to the choices actually shown, then
  recalculate. Honor a standing request to prepare issues. Otherwise report what is ready.
- **Publish** — "Create the two approved drafts in Linear for the Atlas team." Follow the
  publication procedure below for the authorized selection only.

Combine modes when requested. A single open brief belongs to `qualify-project`. A dependency map
for one effort goes to `wayfinder` only on explicit invocation. A ready ticket bypasses this inbox.

## Steps

1. **Recover the right inbox.** Read [the ledger contract](references/ledger.md). Use the
   designated private ledger or the default for this host. Match the project to its verified
   sources. Keep unidentified requests separate until resolved. Complete capture or status here.
   For a batch, include only new inputs, changed evidence, newly accessible facts and affected
   decisions. Keep unaffected decisions in force.
2. **Group by the answer needed.** Distinguish requests (Q), facts to verify (F), choices (D)
   and delivery records (I). Share a fact or decision only when its answer and scope apply
   unchanged. Record which requests depend on it. Start with facts shared by many requests.
3. **Investigate independent questions concurrently.** Use `orchestrate` for handoffs. Give each
   permitted reader a bounded question, relevant sources and IDs. Request evidence, scope, limits
   and impact. Keep one writer. When delegation is unavailable, batch independent reads and do
   the synthesis locally. Continue independent branches when a source is blocked. Group identical
   access gaps into one precise request.
4. **Verify the gap.** Follow a concrete user journey through current code, tests, decisions,
   existing issues and integrations. Compare requested outcome with observed behavior. Check
   changing obligations against current primary sources, recording jurisdiction and effective date.
   Cite paths and symbols or source links. Separate observations, assumptions and recommendations.
   Close answered questions, duplicates and demonstrably covered needs. Retain uncertainty as a
   fact to check. A screen requirement needs evidence of the rendered behavior.
5. **Challenge shared choices once.** For consequential or disputed proposals, compare two
   independent recommendations from the same evidence when permitted, preferably from different
   available models. Withhold the first answer from the second. Otherwise test the strongest
   objection yourself and label it as self-review. Check the assumption that could invalidate
   both answers. Spend a third pass only on evidence likely to resolve a material disagreement.
   A vote supplies neither evidence nor authority.
6. **Resolve what is delegated.** Apply established policy and reversible choices within the
   mandate. Record why, the applicable scope and what would reopen them. Use
   `requirements-clarification` for decisions reserved to a human. Keep new sensitive policy
   pending. Never send the user to a presumed PO or DPO. Continue work on unrelated requests.
7. **Return a short decision queue.** Check the ledger. Give the unique counts of requests
   examined and gaps ready for drafting. Surface at most three actionable choices by default,
   prioritizing real deadlines and immediate impact. Show the remaining count. For each, give
   a stable ID, recommended option A with rationale, B with its main trade-off, affected IDs
   and how many have this as their last blocker. Distinguish joint dependencies. Example:
   "D003. Include archives by default? A: opt in, to preserve the five active suggestions.
   B: include all, easier when status is unknown. Affects Q001 and Q002. Only Q001 can move
   now because Q002 still needs F001." Allow one short reply for the batch.
8. **Apply answers and continue.** Bind replies to the exact options and scope shown. Ask only
   about ambiguous or superseded answers. Reassess dependent requests, including those a choice
   drops, and reopen stale drafts. Recompute before proceeding. When issue preparation is
   authorized, group gaps by independently testable outcome. Use `issue-spec` for product
   content and `issue-creation` for validation, duplicate checks and authorized publication.
   Preserve provenance in the ledger. Confirm the saved result and report drafts, verified
   publications and remaining gaps separately. Resume any independent authorized work.

## Gotchas

- **Missing access looks like a feature gap.** An inaccessible integration may own the behavior.
  Keep one shared verification open instead of generating speculative work.
- **Counting every dependency inflates impact.** Count an ID once. If two choices jointly unlock
  a request, credit neither with an immediate unlock.
- **A reused answer crosses boundaries.** The same words can imply different access rules across
  projects or customer groups. Split the decision and keep prior evidence in its original scope.
- **A reply arrives after the options changed.** Preserve the old decision, assign a new ID and
  confirm only the changed choice before acting.

## Constraints

- Never require a discovery ticket, standalone specification, background worker or model quorum.
- Never treat a ledger entry, silence or product approval as authority to write to a tracker,
  implement a change, deploy it or change an existing delivery pipeline.
- Never store private product data in this skill, its package, a public repository or a test fixture.
- Never promise scheduled processing or cross-device persistence without a verified mechanism.
