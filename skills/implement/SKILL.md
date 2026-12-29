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
delivery boundary. Keep one clear owner across preparation, implementation, verification and
delivery so finished units return to the same task rather than ending early. No tracker, agent,
delegation or independent review is required by this skill alone.

## Usage

Use `$implement <change or issue>` or `/implement <change or issue>`, or apply it to an ordinary
implementation request. Both ticketed and ticketless requests follow the
[Delivery mandate](#delivery-mandate). For example, `$implement ENG-482` or
`Implement invoice CSV export` verifies the change, commits on a dedicated work branch, pushes
normally, delivers a PR ready for review and follows required CI; without a ticket, omit tracker
operations. `$implement ENG-482; commit locally; do not push` or `local only` ends at the verified
local commit. A plan-only request stops at the plan without modifying code.

Preserve an enclosing workflow's owner and mandate. Bug repairs requiring reproduction and
root-cause diagnosis, and explicit open-PR repairs, retain their own workflows and loop owners.

## Delivery mandate

Any authorized implementation or repair request in a Git repository with a configured remote
defaults, with or without a ticket, to: local readiness verification, a commit on a dedicated work
branch, an ordinary push of that branch, a PR ready for review, and following required remote CI on
the current PR head until it succeeds or a concrete blocker prevents delivery. Diagnose CI failures
attributable to the change, repair them within scope and recheck the new head. If the checkout is
on the default branch, create a dedicated work branch before committing; never push directly to
`main`, `master` or a protected branch. Without a ticket, omit tracker operations (no issue creation
or tracker updates). With a ticket, verify ticket eligibility, startup transitions, issue-to-PR
association and tracker-write limits directly from the tracker and verified Git remotes. If no
remote is configured or forge write access is unavailable, deliver the verified local result and
report that limit explicitly.

Explicit user limits and applicable repository rules take precedence, including `local only`,
`commit locally; do not push` (or equivalent non-push phrasing), `plan-only`, `diagnosis-only` and
`review-only`. For `commit locally; do not push` or `local only`, verify and commit locally within
the requested scope, skip pushes and PR changes, and report any missing remote verification with
the local result. Without an implementation or repair request, use only the delivery authority
provided by that request or its governing policy. Approval, merge, force-push, rewriting published
history, direct push to a default or protected branch, and deployment always require separate
explicit authority.

## Steps

1. **Recover the mandate.** Establish task ownership, current candidate identity (worktree, base,
   HEAD and relevant uncommitted files), acquired decisions, permitted effects, finite recovery
   budgets and resumption state. Establish the observable outcome, acceptance criteria, consumers
   and exclusions from the user's actual request. Apply the [Delivery mandate](#delivery-mandate)
   by default for an authorized implementation request, honoring any explicit user limit or
   stricter repository rule. Keep authority boundaries distinct for restricted requests and
   non-default actions (remote history rewrite, approval, merge, deployment and tracker writes). A
   delivery mandate covers a dedicated work branch, necessary local target integration, ordinary
   pushes to that branch, PR publication and CI follow-up unless restricted; an existing PR alone
   grants none of them. Do not restart completed preparation or introduce an approval between
   already authorized stages.

2. **Ground the work.** With a ticket, verify eligibility, acceptance criteria, active blockers,
   startup transitions, exact source branch, linked open PR and provider limits directly from the
   tracker and verified Git remotes. Reuse verified eligibility, exact branch and PR and provider
   limits when still current. Continue implementation in the same turn after startup. Without a
   ticket, inspect Git state, remotes, the default branch and any existing work directly; create a
   dedicated work branch from the verified target when starting from the default branch and
   preserve unrelated changes.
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

3. **Prepare only what is needed.** Decide delegated choices within the mandate; escalate only a
   decision whose effects require human authority (irreversible effects, access rights, sensitive
   data, financial amounts, retention or external commitments), and sketch proportionate design
   options only for consequential design choices or a requested plan. Reuse settled decisions and
   proportionate preparation; an obvious declarative edit needs only its intended change and
   relevant native or existing check. Consume settled design choices directly and continue
   authorized implementation. A Backlog ticket, proposal or unapproved plan has no
   architectural authority. Follow the ADR in force and carry out the ticket's compatible outcome
   without reconfirmation. A reserved decision or a confirmed conflict between a required outcome
   and an applicable ADR in force blocks dependent work. Continue independent authorized units.
   For a prerequisite in another repository, fetch its verified target branch to check whether the
   change already landed; if verified missing, prepare an actionable draft follow-up (verified
   target repository, outcome, acceptance criteria, sources and resumption condition) or link the
   existing request without publishing implicitly, and continue eligible independent units through
   verification.

   Before coding, check whether the change touches any core operational risk class and address its
   failure paths up front:
   - **Transactions, locks, leases and retry idempotence** (concurrent writers, commit-time
     constraint refusals, replay vs changed-content handling, sequential or timestamped ID
     allocation across target and parallel branches).
   - **Authorization, tenant scoping and refusal controls** (resolved inputs and actual bytes at
     the owning trust boundary, alternate entry points/bypasses, diagnostic failures on unreadable
     or missing probes, resolved path/symlink checks, and staged rollout of blocking checks on
     target and open-PR compositions).
   - **Resource bounds and operational limits** (bounded pagination with defaults and maximums,
     bounded local storage and request-keyed memory, file-analysis size/time/memory limits,
     frequent-route operational cost).
   - **Persistence, cross-system writes, migrations and immutability** (atomic boundaries,
     cross-store recovery/compensation, historical-row backfills and null handling, and purge or
     erasure paths matching immutability claims).
   - **Process supervision and execution environment** (subprocess/process-group shutdown, visible
     cleanup failures, inherited environment variables, timezones, file modes, controlled clocks,
     and clean-checkout behavior without preinstalled dependencies).

4. **Realize verifiable units.** Identify each unit's observable result, genuine prerequisites
   and relevant oracle, including affected failure paths. Use settled plan units when still valid;
   do not require a ticket, commit, worktree or PR for each unit.
   For persistence, lifecycle or collection API changes, enforce each invariant at its owning
   boundary (real database constraints and locks, structured commit-time error translation, bounded
   collections, explicit idempotence contracts and compatible migrations). For a permission check,
   validator, hook or blocking check, verify resolved inputs, alternate entry points and
   diagnostic refusal on unreadable/missing inputs, and trial a new blocking gate on the fetched
   target and relevant open-PR compositions before activating it.
   For owned executable behavior, write a failing test at the owning public boundary first
   (red, green, then a small local refactor while green); apply native syntax, schema, dry-run or
   execution validation to declarative changes without owned behavior.
   Delegation is optional: keep explicit file or artifact ownership, avoid concurrent writers on
   the same candidate, and inspect each returned delta and raw evidence before accepting the unit.
   A green test or completed delegate advances work; it does not establish the overall result.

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
   select the task's persistent private directory outside the delivery working tree and outside Git,
   so the checkout stays clean and artifacts survive worktree cleanup. Keep native receipts required
   by repository or delivery tools at their normal expected location and bound to the exact revision
   rather than moving, altering or reusing a stale receipt. Retain commands or observations,
   candidate identity, environment and uncovered targets. When a check fails or cannot run, follow
   [verification outcomes](references/verification-outcomes.md) to distinguish a candidate regression,
   a reproduced base defect, unavailable execution and an unknown result before deciding delivery.
   Return candidate failures to their owning stage with the observations and remaining recovery
   budget, correct within scope and rerun affected checks.
   Contrary design evidence reopens the affected design decisions; reproduction or root-cause
   questions return to diagnosis before patching. Never weaken the oracle or replace missing
   essential evidence with a green substitute. Reassess affected units and consumers after changes
   without repeating unaffected checks by default.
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
   already required. When review or local review correction is authorized, keep one task owner,
   preserve existing limits and checkpoints, and do not introduce another review/correction loop.
   A required review that is missing or unfinished remains an explicit limit on completion.

7. **Complete authorized delivery.** Continue commits, pushes, PR work and further delivery
   included in the mandate without asking the user to relaunch each stage. For repository and PR
   operations, select the forge from verified Git remotes (use `gh` for GitHub or the verified
   Bitbucket CLI/API for Bitbucket) even without a ticket, and require no tooling from the other
   forge. If no remote is configured or forge write access is unavailable, deliver the verified
   local result and report that limit explicitly.
   Reuse the exact source branch of a matching open PR. For remaining ticket work after a merged
   or closed PR, create a fresh work branch and new PR from the current target rather than reusing
   the terminal PR. Resolve ambiguous associations before publication. Before PR delivery, fetch
   the resolved target again and compare its SHA with the verified base. After the initial step 5
   integration, allow at most two reintegrations for target advances during this task, tracking
   that count across resumptions. Each returns to step 5 for consumer discovery and affected checks.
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
   that transition. On GitHub, include `Closes #NNN` for each resolved issue in the PR body (never
   `Refs #NNN`, even when post-merge observation remains) and preserve that line whenever the body
   is rewritten. With a ticket, record completion evidence and perform only authorized tracker
   updates.
   Wait for required checks on the current PR head when the delivery mandate includes CI. Reuse
   active runs, or start a missing run on the task branch when the forge and mandate permit.
   Diagnose and fix failures attributable to the change, push through the same procedure and wait
   on the new head. Report missing, failed or inaccessible checks distinctly when a concrete
   blocker prevents successful verification. If the PR is still a draft, mark it ready when the
   applicable gates pass and the mandate permits. Recheck the head, PR state and required CI after
   any readiness transition before reporting the result.
   Without a ticket, omit tracker operations. When an external write has an uncertain outcome,
   inspect the remote state before retrying, retry only the missing safe operation, and
   independently read back the actual delivery result. Do not infer approval, merge or deployment
   permission from a push or PR.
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
   and remote-branch collision check before publication and after destination integration; preserve
   already applied migrations.
   After changes or a push, compare evidence inputs, including source, oracle, configuration,
   dependencies, environment and integration state. Reuse still-valid observations with their
   original provenance and the comparison justifying reuse; a different SHA alone does not
   invalidate them. Replay only invalidated affected checks or name the remaining evidence gap,
   and align the delivery description with that evidence. Record tested head/base, command, exit
   status and actual environment. When execution depends on inherited environment values,
   timezones or file modes, verify the actual runtime invocation before delivery.

8. **Report the actual end state.** Assess the final candidate against the whole request. Report
   the changed behavior, checks and environment, supported targets not exercised, remaining
   decisions or missing evidence, and delivery actions actually completed with their commit or
   canonical PR identity. When publication was not authorized or no remote or forge write access is
   available, deliver the verified local result and name that boundary. If an authorized action
   could not finish, state its exact blocker and the decision or capability needed; do not call the
   whole request done.

## Gotchas

- **Startup becomes the stopping point** — eligibility and checkout leave the change undone.
  Continue implementation immediately with the verified issue context.
- **One unit goes green** — other criteria or consumers remain broken; verify the complete
  candidate before assessing delivery.
- **A saved plan becomes authority** — stale implementation choices survive contrary code;
  rediscover the current flow and reopen affected design decisions.
- **PR creation is replayed after a timeout** — duplicate remote artifacts appear; inspect the
  selected forge's actual state and recover only the missing safe operation.
- **Evidence copies written into the delivery tree** — untracked logs or artifacts trigger a
  cleanliness refusal at PR opening, and hiding them temporarily bypasses the gate; choose the
  task's persistent private directory before writing non-versioned copies, keep native tool
  receipts at their normal location bound to the revision, and propose explicit, verified cleanup
  if a copy already exists.

## Constraints

- Never implement from a plan-only or review-only request, or exceed the original scope.
- Apply the [Delivery mandate](#delivery-mandate) within its scope and honor explicit limits.
  Never push directly to a default or protected branch, and require separate explicit authority
  for approval, merge, force-push, rewriting published history and deployment.
- Never require a ticket, unrelated forge tooling, specific agent, subagent or model.
- Never copy specialist loops, add a mirror test, prose validator or new verification gate.
- Never declare the whole result delivered from a local unit, delegate report or stale CI result.
- Never temporarily move, hide or stash untracked files to pass a cleanliness gate, and never
  relocate, alter or reuse a stale native tool receipt to open a PR.

## References

- [references/verification-outcomes.md](references/verification-outcomes.md) — classifying failed,
  base-reproduced, unavailable and unknown verification outcomes.
- [references/visual-evidence.md](references/visual-evidence.md) — capturing and publishing visual
  proof for observable UI changes.
