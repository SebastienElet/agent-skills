# User Skills

This directory is the canonical source for user-scoped agent skills.

## Conventions

- One skill per subdirectory.
- Each skill must include a `SKILL.md` file.
- Optional folders: `agents/`, `scripts/`, `references/`, `assets/`.
- Manage skills with `/skill-manager`.

## Dev

| Skill                           | Description                                                                                                                                                                |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `agent-instructions`            | Maintain coding-agent instructions and their discovery paths.                                                                                                              |
| `assertledger`                  | Qualify committed Git/JS `node:test` regressions; replay AssertLedger evidence.                                                                                            |
| `blast-radius`                  | Find what a change could break somewhere else before it ships, beyond the diff, and prove the one fact it's safe because of by running real code instead of writing it up. |
| `bug-fix`                       | Carry a bug through reproduction, confirmed cause, repair, replay and authorized delivery.                                                                                 |
| `code-review`                   | Review a local diff for standards and requirement compliance.                                                                                                              |
| `code-review-fix`               | Repair local code-review findings before delivery.                                                                                                                         |
| `code-simplify`                 | Simplify code to reduce understanding and maintenance costs.                                                                                                               |
| `codebase-design`               | Design cohesive modules with simple public interfaces.                                                                                                                     |
| `design-claim-audit`            | Audit architectural and domain guarantees.                                                                                                                                 |
| `diagnosing-bugs`               | Diagnose bugs and performance regressions.                                                                                                                                 |
| `harness-reflection`            | Turn repeated agent failures into evidence-backed harness improvements.                                                                                                    |
| `implement`                     | Carry an authorized feature, refactoring or configuration change through implementation, verification and delivery.                                                        |
| `improve-codebase-architecture` | Survey architectural friction and present improvement candidates.                                                                                                          |
| `issue-creation`                | Draft, validate, review, and publish tracker issues across forges.                                                                                                         |
| `issue-workflow`                | Apply shared issue execution and completion policy.                                                                                                                        |
| `orchestrate`                   | Preserve task ownership and state across skill transitions.                                                                                                                |
| `plan`                          | Prepare an architecture or actionable development plan.                                                                                                                    |
| `postgresql-engineering`        | Engineer and verify PostgreSQL queries, schemas, transactions and migrations.                                                                                              |
| `pr-feedback`                   | Collect evidence-backed review feedback and reviewer-authored fixes from merged pull requests.                                                                             |
| `pr-fix`                        | Repair an open pull request after an independent merge review.                                                                                                             |
| `pr-verdict`                    | Deliver a PR verdict on an open pull request, yours or another author's.                                                                                                   |
| `prepare-next`                  | Select and prepare the next available project ticket before development.                                                                                                   |
| `requirements-clarification`    | Resolve decisions reserved to a human.                                                                                                                                     |
| `tdd`                           | Develop owned behavior with test-driven development.                                                                                                                       |
| `tech-choice`                   | Compare two to four open technology or architecture options on a fixed sourced grid and draft an ADR.                                                                      |
| `visual-explanation`            | Explain relationships, diagnostics and changes visually.                                                                                                                   |

## Product

| Skill             | Description                                                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `grilling`        | Run a design interview by dependent decisions.                                                                                                                                       |
| `issue-spec`      | Draft and simplify functional specifications, standalone or for Linear or GitHub issues.                                                                                             |
| `qualify-project` | Qualify a project brief before building: frame the problem, inspect code, ADRs, tickets and mockups, cut scope, compare simple architecture options and surface only user decisions. |
| `wayfinder`       | Map a large effort as dependent decisions across sessions.                                                                                                                           |

## Ops

| Skill                 | Description                                                                          |
| --------------------- | ------------------------------------------------------------------------------------ |
| `obsidian-retrieval`  | Retrieve read-only knowledge from Obsidian vaults or local Markdown corpora with rg. |
| `output-discipline`   | Shape responses so decisive information and next actions are easy to find.           |
| `skill-manager`       | Manage and simplify skills and their indexes.                                        |
| `unslop`              | Revise existing prose with minimal edits that preserve the author's voice.           |
| `workflow-automation` | Turn evidenced repeated human or agent workflows into supported automation.          |
| `writing-style`       | Draft articles and documentation for human readers in French or English.             |
