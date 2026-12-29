---
name: code-review
description: >
  Review a local diff for standards and requirement compliance. Use when reviewing current changes,
  a branch or work before committing. Make sure to use this skill whenever local implementation
  needs review, even if the changes are uncommitted. Excludes open-PR merge verdicts and PR repairs.
license: MIT
metadata:
  category: dev
---

# Code Review

## Overview

Review two independent axes: compliance with repository standards, and correctness against the
requested behavior. A green check is evidence, not a review. Keep findings tied to the actual
candidate, distinguish defects from style preferences and inspect every included change.

Adapted from [code-review by Matt Pocock](https://github.com/mattpocock/skills/tree/49dd158d1076134a641b33efb035946536778336/skills/engineering/code-review).
The upstream license is preserved in [LICENSE](LICENSE).

## Usage

Use `$code-review <scope>` or `/code-review <scope>`, or apply it to a requested local review.
For example: `Review the current staged and unstaged changes before committing.` Without a
supplied scope, use the current working changes. This skill returns local findings; it neither
publishes a review nor grants a merge verdict. Open-PR merge verdicts and open-PR repair
workflows retain their own explicit invocation and authority contracts.

## Steps

1. Establish the applicable human mandate and runtime restrictions before retrieving a reviewer's
   output, including cached local reports. When that authority depends on repository or handoff
   sources, read those sources in a separate tool call and inspect the returned rules before
   opening reviewer artifacts. Never batch these reads together; technical access grants no
   permission to obtain the result.
   Freeze the scope with `git status --short`, `git rev-parse HEAD` and the requested comparison.
   For current changes, inspect `git diff --cached`, `git diff` and each relevant untracked file
   reported by status. Read an untracked file directly; index it before repository checks when it
   belongs to the intended change. Never stage an unrelated file merely to review it. Report the
   paths and versions each check exercises; when staged and working-tree versions differ, do not
   claim a check on one proves the other.
   Declare initial review or follow-up. Preserve initial candidate/comparison, requirements,
   covered scope, applicable controls, evidence, limits and every identified finding with a stable
   ID. A follow-up covers open findings, corrective delta, affected consumers and invalidated
   evidence; retain the initial reference and justify reuse instead of repeating the whole scan.
   Classify each finding's origin separately from severity and disposition: `initial` (identified
   in initial coverage), `correction regression` (caused by the corrective delta, including
   unchanged consumers), `late discovery` (present earlier but first noticed later), `outside
mandate` (belongs to another contract), `changed input` (changed requirement, dependency, base,
   environment or policy), or `unknown` (keep uncertainty explicit with a bounded check). A
   demonstrated contract defect or essential proof gap reopens its targeted control without
   restarting a full exploratory scan.
2. For a branch or supplied ref, resolve the ref and capture `git diff <ref>...HEAD` and
   `git log <ref>..HEAD --oneline`. Report staged, unstaged or untracked changes outside that
   committed comparison explicitly. Include them when the requested scope is the complete current
   implementation. An invalid ref blocks that comparison; an empty comparison is not an approval
   and does not hide pending worktree changes. Review the captured diff if no changes remain after
   a commit; do not infer an unrelated base branch.
3. Search the repository for every file documenting coding standards, including nested instructions
   and `CODING_STANDARDS.md` or `CONTRIBUTING.md` when present. Read the standards applicable to the
   included files, relevant ADRs and consumers. Establish the requirement from
   the user's request, a supplied spec or linked issue via the existing authorized tracker tools.
   No dedicated tracker configuration or setup skill is required. If the requirement is unavailable,
   continue the standards review and report the spec axis as unavailable.
4. When delegation is permitted, launch independent standards and spec reviews together with
   fresh subagents when available; read-only review needs no additional permission within that
   authority. Give each the exact scope, file inventory and source references, without the author's
   prior verdict. Locate sources in the main thread before delegation. Reviewers must not edit or
   publish. Wait for their reports before consolidating.
   Supply the declared mode, comparison and scope before their first analysis, then reconcile the
   initial coverage and open findings; an independent follow-up keeps its declared scope.
   If the transport is unavailable or refused, preserve the candidate and failure evidence; do not
   repeat the same launch or rephrase it to evade a restriction. Look for another already authorized
   fresh session or human reviewer and provide the same candidate, requirements and raw evidence
   without a prescribed conclusion. Respect human prohibitions and runtime refusals; an alternative
   must be permitted by both. If none is available, perform the axes sequentially and label this
   self-review as lacking independence. A required independent review remains incomplete.
   Return the exact missing review, reason and condition for obtaining it to the task owner.
   Continue delivery steps already authorized without that review; when PR publication is permitted,
   record there that independent review was not performed and why. Do not claim readiness or take
   a delivery step whose mandate requires the missing review first.
5. For standards, identify concrete violations with the rule and location. Use
   [references/smells.md](references/smells.md) for design heuristics only. Repository conventions
   override those heuristics; style and abstraction preferences alone do not block the change.
   Flag unsolicited documentation added or expanded in the diff that paraphrases code,
   configuration or `--help`, as well as any one-off audit, diagnostic or inventory committed into
   the repository, as a finding whose expected correction is removal rather than completion,
   expansion or alignment. Retain requested normative contracts (ADRs in force, external API/CLI
   contracts, `--help`, executable examples).
6. For spec, trace affected behavior through the consumers and report missing, wrong or unsolicited
   behavior, including failure paths and compatibility. Test evidence must exercise the boundary
   owning the behavior. When verification mechanisms (CI routing, test oracles, caches, proof
   policy or agent review rules) change, independently verify with execution evidence that the
   check still fails on the real defect, exercises actual target inputs and cannot be bypassed.
   For refusal controls (permission checks, validators, hooks or blocking checks), inspect the
   owning trust boundary, actual resolved inputs (resolved paths, received bytes, effective
   permissions), alternate entry points and bypasses, diagnostic refusal on unreadable/missing/
   incomplete inputs, and evidence for both permitted behavior and refusal (including observing
   the refusal fail when the control is removed).
7. Consolidate the two axes into one concise severity-ranked report, retaining each finding's axis,
   location, failure mechanism and source. Omit unsupported suspicions. Report check outcomes,
   environment, files actually covered, untested supported targets and unresolved limitations; do
   not equate style advice or passing checks with approval. If the candidate changed during review,
   refresh the affected scope and evidence before concluding.

## Gotchas

- **Comparing only commits during a pre-commit review** — pending defects disappear; inspect
  index, working tree and relevant untracked files as separate inputs.
- **Requiring an issue-tracker setup file** — local review becomes a tooling migration; use the
  existing request or spec and the repository's established tracker access.
- **Treating a code smell as a certain defect** — subjective advice blocks delivery; name the
  heuristic and reserve blocking findings for demonstrated contract or standard violations.
- **Calling a local review a merge verdict** — authority and evidence are overstated; retain
  separate explicit-invocation and publication rules for open-PR merge verdicts.
- **Asking to align or expand mirror documentation** — updating prose that paraphrases code,
  configuration or `--help`, or correcting a committed one-off audit, entrenches documentation
  churn; flag it for removal and reserve synchronization findings for normative contracts.

## Constraints

- Never omit pending changes that belong to the requested review scope.
- Never edit, commit, publish or repair files merely because a review was requested.
- Never treat empty diffs, green checks or stylistic preferences as a merge decision.
- Never publish or invoke an open-PR merge verdict outside its authorized activation contract.
- Never claim reviewer independence or execution evidence that was not actually available.
- Never ask to complete, expand or align unsolicited documentation that paraphrases code,
  configuration or `--help`, or a one-off audit, diagnostic or inventory committed into the
  repository; flag it for removal.
