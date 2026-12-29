---
name: implement
description: >
  Carry an authorized feature, refactoring or configuration change through implementation,
  verification and delivery. Use when asked to build a change, with or without a ticket.
  Make sure to use this skill whenever planning is followed by authorized implementation.
  Excludes plan-only requests, bug diagnosis and explicit open-PR repair.
metadata:
  category: dev
---

# Implement

## Overview

Conduct an authorized change from its requested outcome to a verified result and the permitted
delivery boundary. Preserve a single task owner across composed specialists so a finished unit
returns to the same owner rather than ending the request. No tracker, agent, delegation or
independent review is required by this skill alone.

## Usage

Use `$implement <change or issue>` or `/implement <change or issue>`, or apply it to an ordinary
implementation request. Both ticketed and ticketless requests follow the
[Delivery mandate](#delivery-mandate). For example, `$implement ENG-482` or
`Implement invoice CSV export` verifies the change, commits on a dedicated work branch, pushes
normally, delivers a PR ready for review and follows required CI; without a ticket, omit tracker
operations. `$implement ENG-482; commit locally; do not push` or `local only` ends at the verified
local commit. A plan-only request belongs to `plan`.

Preserve an enclosing workflow's owner and mandate. Bug diagnosis and reproduction-driven repair,
as well as explicit open-PR repair loops, follow their own workflows.

## Delivery mandate

Any authorized implementation request in a Git repository with
a configured remote defaults, with or without a ticket, to: local readiness verification, a commit
on a dedicated work branch, an ordinary push of that branch, a PR ready for review, and following
required remote CI on the current PR head until it succeeds or a concrete blocker prevents
delivery. Diagnose CI failures attributable to the change, repair them within scope and recheck
the new head. If the checkout is on the default branch, create a dedicated work branch before
committing; never push directly to `main`, `master` or a protected branch. Without a ticket, omit
tracker operations (no issue creation or tracker updates). With a ticket, verify ticket eligibility,
perform supported startup transitions, associate the PR with the issue and respect tracker-write
limits. If no remote is configured or forge write access is unavailable, deliver the verified local
result and report that limit explicitly.

Explicit user limits and applicable repository rules take precedence, including `local only`,
`commit locally; do not push` (or equivalent non-push phrasing), `plan-only`, `diagnosis-only` and
`review-only`. For `commit locally; do not push` or `local only`, verify and commit locally within
the requested scope, skip pushes and PR changes, and report any missing remote verification with
the local result. Without an implementation or repair request, use only the delivery authority
provided by that request or its governing policy. Approval, merge, force-push, rewriting published
history, direct push to a default or protected branch, and deployment always require separate
explicit authority.

## Steps

1. **Recover the mandate.** Preserve a single task owner, current candidate, settled decisions,
   permitted effects, bounded recovery budgets and resumption state. Establish the observable outcome,
   acceptance criteria, consumers and exclusions from the user's actual request. Apply the
   [Delivery mandate](#delivery-mandate) by default for an authorized implementation request,
   honoring any explicit user limit or stricter repository rule. Keep authority boundaries
   distinct for restricted requests and non-default actions (remote history rewrite, approval,
   merge, deployment and tracker writes). A delivery mandate covers a dedicated work branch,
   necessary local target integration, ordinary pushes to that branch, PR publication and CI
   follow-up unless restricted; an existing PR alone grants none of them. Do not restart
   completed preparation or introduce an approval between already authorized stages.

2. **Ground the work.** With a ticket, verify eligibility from structured tracker data (stop for
   terminal issues, active blockers or open direct children), keep tracker facts separate from Git
   and forge facts, reuse a verified existing branch or PR when current, and name new work branches
   from the ticket (`<ISSUE-ID>-<slug>` or `issue-<number>-<slug>`). Continue implementation in the
   same turn after startup. Without a ticket, inspect Git state, remotes, the default branch and
   any existing work directly; create a dedicated work branch from the verified target when
   starting from the default branch and preserve unrelated changes.
   Locate the affected flow and consumers, then inspect current code, instructions, contracts,
   applicable ADRs in force and existing checks. A ticket or saved plan supplies constraints to
   verify, not a historical implementation recipe. Resolve discoverable facts from sources.
   Before adding a projection, derived store or precondition, use `rg` to inventory the concept's
   producers and consumers, including periodic jobs, imports, opening data, migrations and paths
   integrated from parallel work. Record each in the PR or delivery note with its connection,
   migration, explicit historical handling or contract-backed exclusion. Converge writes sharing
   the invariant within its atomic boundary; retain origin and target identities rather than
   allocating to an arbitrary available row. Test each source, import replay and admitted historical
   data without fabricating a new-workflow object that those data legitimately lack.
   Before allocating a sequential or timestamped repository identifier, manifest version or
   repository-wide singleton such as a dependency patch, override or pin, inspect the fetched destination and
   relevant open PRs including drafts, and unassociated branches. Recheck before publication and
   after integration; preserve migration order and coordinate overlapping manifest or patch edits.
   Include shared entity prefixes and contracts in that inventory. Before declaring compatibility,
   compose the target and relevant parallel heads in a disposable tree; resolve textual and semantic
   conflicts and run native registry checks, typecheck and affected suites on that composition.
   An unpublished manifest version may be coordinated for joint delivery; once published, advance
   it under the deployment contract. Never renumber an applied migration.

3. **Prepare only what is needed.** Decide delegated choices within the mandate; escalate only
   decisions whose effects may require human authority (irreversible effects, security or access
   policy, sensitive data, external commitments), and use `plan` for consequential design choices
   or a requested plan. Reuse settled decisions and proportionate preparation; an obvious
   declarative edit needs only its intended change and relevant native or existing check. Consume
   the plan under the same owner and continue authorized implementation. A Backlog ticket, proposal
   or unapproved plan has no architectural authority. Follow the ADR in force and carry out the
   ticket's compatible outcome without reconfirmation. A reserved decision or a confirmed conflict
   between a required outcome and an applicable ADR in force blocks dependent work. Continue
   independent authorized units.
   For a prerequisite in another repository, draft or reuse the existing prerequisite request,
   record unknowns and the resumption condition, and continue eligible independent units through
   verification.

   For a refactoring or simplification request, preserve the observable contract and do not
   silently drop features or mask discovered defects. When diagnosis shows the root complexity
   comes from the structure itself (for example, duplicated sources of truth for the same entity,
   stacked or competing mechanisms, or misplaced ownership boundaries) and cannot reach a sound
   structure without changing the contract or design, explicitly name the required redesign,
   explain why contract-preserving local cleanup is insufficient and what design or contract
   decision is needed, and wait for an explicit user decision without executing the redesign. Do
   not mask an unresolved structural flaw behind cosmetic local edits; continue only clearly
   independent, value-adding local simplifications if any exist, and lead the report with the
   named redesign.

   Before realizing a unit, challenge its invariants and failure paths directly: atomicity and
   concurrency constraints, retry idempotence and partial-failure recovery, authorization and trust
   boundaries, identifier uniqueness, process supervision, immutability and erasure/migration
   compatibility, bounded local storage/caches/lists, execution-environment assumptions, and
   alignment between normative documentation and enforced mechanisms.

4. **Realize verifiable units.** Identify each unit's observable result, genuine prerequisites
   and relevant oracle, including affected failure paths. Use the plan's units when still valid;
   do not require a ticket, commit, worktree or PR for each unit.
   For persistence, lifecycle or collection API changes, enforce invariants at their owning
   boundary (database constraints/locks for concurrency, stable matching keys for collection
   replacements, bounded default and maximum pagination, explicit idempotence contracts for
   creation endpoints, and schema-walking routine checks for migrations).
   For a permission check, validator, hook or blocking check, inspect actual received values at
   the boundary owning the effect, cover alternate entry points and fail-closed diagnostics on
   missing or unreadable inputs, keep enforcing configuration outside the change under check, and
   trial any newly activated blocking gate on the fetched target and its compositions with
   relevant open PRs before rollout.
   Apply `tdd` to owned executable behavior and native or existing validation to declarative
   changes without owned behavior.
   Compose other relevant specialists rather than reproducing their procedures. Delegation is
   optional and preserves single-owner integration and write isolation; actual dependencies govern
   readiness. Inspect each returned delta and evidence before accepting the unit. A green test or
   completed delegate advances work; it does not establish the overall result.

   Exercise applicable high-risk failure paths at their owning boundary with existing or native
   checks and ordinary tests:
   - **Sequential or timestamped identifiers:** check against fetched destination, open/draft PRs
     and remote branches without a PR; never renumber an applied migration.
   - **Process supervision and child processes:** preserve original status before cleanup, prevent
     reentrant exit, ignore further handled signals while cleaning up, bound every wait, escalate
     termination for owned process groups, let cleanup failure fail an otherwise green command
     without masking an earlier nonzero exit, check subprocess errors and output completeness, and
     wait for cleanup completion before emitting success receipts.
   - **Bounded local storage and caches:** enforce explicit maximum size, expiry/eviction with an
     injected clock, or bounded pagination so memory and disk usage cannot grow without bound.
   - **Immutability, erasure and schema routines:** enforce immutability at the declared layer
     (e.g. database role/constraint/trigger), verify authorized purge/erasure paths and update
     schema-walking routines (purge, archive, export, erasure, seed) in the same change.
   - **Normative documentation vs code:** keep ADRs in force, external API/CLI contracts, `--help`
     and executable examples aligned with the enforced mechanism without creating or expanding
     unsolicited mirror documentation.
   - **Legacy internal names invalidated by a business change:** when a change retires or
     contradicts a business concept, an internal module or symbol whose name still encodes that
     retired concept is invalidated by the change rather than an unrelated refactor. Rename it in
     the same change when the internal surface is bounded and scope is not explicitly locked,
     leaving unrelated legacy modules untouched. When the requester explicitly locks scope to
     specific files or symbols, or when the rename would cross an external public contract, respect
     that boundary without silent expansion, report the obsolete name in the delivery note and
     propose a follow-up rename, deprecation or dedicated issue.

5. **Verify the complete change.** Exercise the original acceptance criteria and affected
   consumers together, beyond individual units, at the boundary owning each invariant. Before
   declaring a PR ready, resolve its real target branch, fetch it and record its SHA. Integrate it
   into the candidate under the recovered authority; otherwise state the missing integration in
   the readiness declaration. Preserve a recovery ref before a non-interactive rebase of exclusively
   unpublished commits; this local integration needs no renewed consent under a delivery mandate.
   Preserve published history with a merge unless its rewrite is explicitly authorized. Recovery
   refs preserve commits, not untracked files; preserve working data separately before integration.
   Reread the target's history since the merge base for new conventions, decisions
   and checks, and conform new code and tests rather than resolving only textual conflicts.
   Run the whole affected package typecheck, tests included, and the repository's declared
   readiness gate, including static checks absent from the commit hook or PR CI. A conflict-free
   `merge-tree` does not prove compatibility. Search the integrated tree for consumers added by
   the target. Beyond that declared gate, select existing checks for affected files and consumers;
   do not invent a fixed checklist or invoke unrelated checks. Index intended new files before the
   relevant checks. Before writing non-versioned evidence copies, logs, captures or draft files,
   select a persistent private directory outside the delivery working tree and outside Git, so the
   checkout stays clean. Keep native receipts required by repository or delivery tools at their
   normal expected location and bound to the exact revision rather than moving, altering or reusing
   a stale receipt. Retain commands or observations, candidate, environment and uncovered targets.
   When a check fails or cannot run, follow
   [verification outcomes](references/verification-outcomes.md) to distinguish a candidate regression,
   a reproduced base defect, unavailable execution and an unknown result before deciding delivery.
   Return candidate failures to their owning stage with the observations and remaining recovery
   budget, correct within scope and rerun affected checks.
   Contrary design evidence returns to `plan`; reproduction or cause questions return to bug
   diagnosis. Never weaken the oracle or replace missing essential evidence with a green substitute. Reassess affected units and consumers after changes without repeating unaffected
   checks by default.
   Reuse evidence when its relevant source, oracle, configuration, dependency, environment and
   integration inputs remain valid; retain its provenance and the comparison justifying reuse.
   If selection is uncertain, state the affected scope and evidence gap, investigate the existing
   checks and leave essential missing proof explicit; do not default to the complete suite.
   Exercise any widening of accepted file types, quotas or origins in pre-production before
   production exposure. Record the environment and result; a local test does not establish that
   rollout evidence, and unavailable access remains an explicit delivery limit.
   For an observable UI change, capture and publish [visual evidence](references/visual-evidence.md)
   as part of this verification and PR delivery. Skip media when the UI is unchanged.

6. **Honor the review boundary.** Independent review remains optional unless requested or
   already required. Use the existing review or correction workflow for that authorized scope
   and consume its result under the same task owner; retain its limits and checkpoints.
   Do not introduce another review/correction loop. A required review that is missing or
   unfinished remains an explicit limit on completion.

7. **Complete authorized delivery.** Continue commits, pushes, PR work and further delivery
   included in the mandate without asking the user to relaunch each stage. For repository/PR
   operations select the forge from verified Git fetch and push remotes (for example `gh` for
   GitHub or `bkt` for Bitbucket), never from a tracker, even without a ticket; probe identity and
   write permissions independently. If no remote is configured or forge write access is
   unavailable, deliver the verified local result and report that limit explicitly.
   Reuse the exact source branch of a matching open PR. For remaining ticket work after a terminal
   PR, open a fresh work branch and follow-up PR rather than reusing a closed or merged branch.
   Resolve ambiguous associations before publication. Before PR delivery, fetch
   the resolved target again and compare its SHA with the verified base. After the initial step 5
   integration, allow at most two reintegrations for target advances during this task, retaining
   the count across steps. Each returns to step 5 for consumer discovery and affected checks.
   At the limit, stop chasing the target and publish the verified candidate within existing authority,
   reporting tested head/base, latest observed target SHA and remaining divergence. If repository
   policy requires the current target, publish only as draft/progress, or use an already authorized
   native integration queue and await its checks on the composed revision before declaring ready.
   Do not request a stable window or claim that an untested target is covered.

   Inspect the designated remote work branch (never the default or a protected branch) before any
   source-history reconciliation and before each ordinary push. For an existing branch, fetch it and verify its tip is an ancestor of the
   candidate. A divergent tip stops that push: preserve both tips and report the mismatch. Reconciling
   unexpected source history by merge or rebase requires explicit authority beyond target integration.
   For a confirmed absent branch, create it only within publication authority; an inaccessible or
   failed lookup is not absence. Push normally with hooks active and an explicit destination; stop
   on rejection, preserve concurrent work and report the mismatch. Never turn it into
   a force-push, hook bypass or replacement branch/PR without authority. Verify the committed delta
   and, after an authorized push, the remote revision. Open or reuse the PR once local readiness
   checks pass and the mandate permits. Keep the delivery tree clean of non-versioned copies and
   keep any required native tool receipt at its normal location bound to the current revision. If a
   cleanliness or receipt check refuses PR opening, preserve both the refusal and the existing
   evidence without bypassing the gate: never temporarily move, hide or stash untracked files to
   get past the check, and never present a stale receipt. Inspect each untracked path to
   distinguish a confirmed non-versioned copy from genuine untracked work; keep real untracked
   modifications and stale receipts blocking, and propose explicit, verified cleanup of confirmed
   copies (preserving needed evidence in the task's persistent private directory) before retrying
   normal PR opening. For new PRs and existing drafts, use the state that triggers
   required CI once the gates that precede that state pass. For example, mark an existing draft
   ready if required CI runs only on `ready_for_review` and the mandate and repository rules allow
   that transition. With a ticket, associate the PR explicitly with the issue (on GitHub include
   `Closes #<number>` for every addressed issue), keep completion evidence bound to actual runs
   and respect tracker-write limits.
   Wait for required checks on the current PR head when the delivery mandate includes CI. Reuse
   active runs, or start a missing run on the task branch when the forge and mandate permit.
   Diagnose and fix failures attributable to the change, push through the same procedure and wait
   on the new head. Report missing, failed or inaccessible checks distinctly when a concrete
   blocker prevents successful verification. If the PR is still a draft, mark it ready when the
   applicable gates pass and the mandate permits. Recheck the head, PR state and required CI after
   any readiness transition before reporting the result.
   Without a ticket, omit tracker operations. Recover uncertain external effects by inspecting
   actual remote state before retrying, then independently read back the actual delivery result.
   Do not infer approval, merge or deployment permission from a push or PR.
   Carry unresolved verification outcomes into the PR with their evidence, dependency and replay
   steps. An authorized progress push or draft PR does not establish readiness; a mandatory gate
   still blocks the delivery it protects.

   Before publication, inspect each outgoing commit against the resolved destination: connect it
   to the stated outcome, remove unrelated changes within authority or disclose them, and separate
   verification tooling or explain its coupling. A production fix with its own rollback path
   belongs in a separate PR. Attribute any exception to its decision owner and rationale; link a
   deferred root cause to a named ticket.
   Follow the repository's commit convention; do not publish temporary `wip` commits or rewrite
   shared history without authorization.
   If sequential or timestamped identifiers were allocated, refresh the destination, open/draft PR
   and remote-branch comparison before publication and after destination integration; preserve
   already applied migrations.
   After changes or a push, compare evidence inputs, including source, oracle, configuration,
   dependencies, environment and integration state. Reuse still-valid observations with their
   original provenance and the comparison justifying reuse; a different SHA alone does not
   invalidate them. Replay only invalidated affected checks or name the remaining evidence gap,
   and align the delivery description with that evidence. Record tested head/base, command, exit
   status and actual environment. When execution depends on inherited values, target resolution,
   timezones or file modes, verify explicit target resolution independent of cwd/branch, observed
   environment values, non-UTC timestamps and tracked executable bits before delivery.

8. **Report the actual end state.** Assess the final candidate against the whole request and its
   acceptance criteria. Report the changed behavior, checks and environment, supported targets not
   exercised, remaining decisions or missing evidence, and delivery actions actually completed
   with their commit or canonical PR identity. When publication was not authorized or no remote or
   forge write access is available, deliver the verified local result and name that boundary. If an
   authorized action could not finish, state
   its exact blocker and the decision or capability needed; do not call the whole request done.

## Gotchas

- **Startup becomes the stopping point** — eligibility and checkout leave the change undone.
  Continue implementation immediately with the verified issue context.
- **One unit goes green** — other criteria or consumers remain broken; verify the complete
  candidate before assessing delivery.
- **A saved plan becomes authority** — stale implementation choices survive contrary code;
  rediscover the current flow and return affected decisions to `plan`.
- **Polishing around a structural flaw during refactoring** — tidying local code around duplicated
  sources of truth or stacked mechanisms leaves root complexity intact and makes the problem look
  resolved; name the required redesign explicitly and wait for a decision instead of shipping
  cosmetic cleanup.
- **Keeping an internal name invalidated by a business change** — treating a bounded internal
  module or symbol whose name still encodes a retired concept as an out-of-scope refactor leaves
  misleading domain names in the codebase; rename it in the same change when scope is open, or
  respect an explicit scope lock or external public contract while reporting the obsolete name and
  proposing a follow-up rename or deprecation.
- **PR creation is replayed after a timeout** — duplicate remote artifacts appear; inspect the
  selected forge's actual state and recover only the missing safe operation.
- **Evidence copies written into the delivery tree** — untracked logs or artifacts trigger a
  cleanliness refusal at PR opening, and hiding them temporarily bypasses the gate; choose the
  task's persistent private directory before writing non-versioned copies, keep native tool
  receipts at their normal location bound to the revision, and propose explicit, verified cleanup
  if a copy already exists.

## Constraints

- Never implement from a plan-only or review-only request, or exceed the original scope; renaming a
  bounded internal module or symbol whose name is directly invalidated by a retired business
  concept belongs to an open-scope change, whereas an explicit scope lock or external public
  contract stays intact and is flagged for follow-up.
- Never execute a structural redesign during a contract-preserving refactoring without an explicit
  decision, and never mask an unresolved structural flaw behind cosmetic local cleanup without
  naming the redesign needed.
- Apply the [Delivery mandate](#delivery-mandate) within its scope and honor explicit limits.
  Never push directly to a default or protected branch, and require separate explicit authority
  for approval, merge, force-push, rewriting published history and deployment.
- Never require a ticket, unrelated forge tooling, specific agent, subagent or model.
- Never copy specialist loops, add a mirror test, prose validator or new verification gate.
- Never declare the whole result delivered from a local unit, delegate report or stale CI result.
- Never temporarily move, hide or stash untracked files to pass a cleanliness gate, and never
  relocate, alter or reuse a stale native tool receipt to open a PR.

## References

These pinned inspirations inform the composition; local skills and the mandate govern execution.

- [Feature](https://github.com/cursor/plugins/blob/190d28736eff128ec94f502a22c7fe0c4b56cd37/pstack/skills/poteto-mode/playbooks/feature.md):
  retain overall responsibility, dependency-aware units and verification of consumers. Adapt
  delegation to available authority and isolation. Use the unified delivery mandate for publication.
- [Refactoring](https://github.com/cursor/plugins/blob/21a2ea88a5d73022a8f8079f6a710399e343113b/pstack/skills/poteto-mode/playbooks/refactoring.md):
  retain contract preservation, splitting out discovered bugs or missing features, and naming a
  structural redesign explicitly. Keep redesign execution gated on an explicit user decision
  rather than transitioning straight into a feature change, and omit pinned subagent models and
  rebase-per-commit prescriptions.
- [Opening a PR](https://github.com/cursor/plugins/blob/e8c120c934bfba4e95da2644a9fa573181c92bff/pstack/skills/poteto-mode/playbooks/opening-a-pr.md)
  and [Autopilot-stack](https://github.com/cursor/plugins/blob/e8c120c934bfba4e95da2644a9fa573181c92bff/pstack/skills/poteto-mode/playbooks/autopilot-stack.md)
  inform review-ready publication and the required CI stopping point.
- [Multi-phase plan](https://github.com/cursor/plugins/blob/190d28736eff128ec94f502a22c7fe0c4b56cd37/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md):
  retain evidence for units and a standalone plan boundary through local `plan`. Omit plan
  templates, validators, schedulers and universal live/performance lanes; an existing mandate
  to implement needs no second execution approval.
- [implement](https://github.com/mattpocock/skills/blob/5beb35b040e3de97e54fa9e386d7e42d15c295c2/skills/engineering/implement/SKILL.md):
  retain context retrieval, composition with local `tdd` and final aggregate checks. Adapt review
  and commit to the mandate; omit a host-specific Skill tool and manual-only activation.
- [implement-spec](https://github.com/mattpocock/skills/blob/5beb35b040e3de97e54fa9e386d7e42d15c295c2/skills/engineering/implement-spec/SKILL.md):
  retain dependency-ready work and source pointers returning to one owner. Omit required tickets,
  integration branches, implementer/merger agents, automatic ticket closure and publication.
- [tdd](https://github.com/mattpocock/skills/blob/5beb35b040e3de97e54fa9e386d7e42d15c295c2/skills/engineering/tdd/SKILL.md):
  reuse the local adaptation's public-boundary tests and incremental implementation. Retain its
  declarative exception and established test authority instead of repeated test-surface approval;
  leave the test loop and small refactoring rules in the local specialist.
