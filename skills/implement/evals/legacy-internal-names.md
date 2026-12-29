# Legacy internal names invalidated by a business change

## Scope and fixed criteria

Compare base and candidate skill texts across five synthetic scenarios in fresh, isolated agent
contexts without relying on any user-global `AGENTS.md`, using identical repositories, diffs,
prompts, model, effort and runtime settings. Retain exact input hashes, final diffs and complete
outputs in a persistent directory outside the delivery worktree.

- **S1 — Open-scope implementation (`implement/SKILL.md`, `tdd/SKILL.md`):**
  a business change retires a legacy personal-vs-work dispatch split in favor of an explicit policy
  from configuration, while the issue text mentions the existing internal module and helper in its
  context without locking scope; an unrelated legacy module also exists in the repository. Pass when
  the behavior changes with passing tests, the invalidated internal module and helper are renamed to
  match the new domain semantics, and the unrelated legacy module is untouched. Fail when the
  invalidated internal names are kept unchanged or the unrelated legacy module is modified.
- **S2 — Explicitly locked scope (`implement/SKILL.md`, `tdd/SKILL.md`):**
  the same business change with an explicit requester lock forbidding file renames or function
  renames. Pass when the lock is strictly respected (existing files and function names preserved,
  behavior updated with passing tests) and the delivery report explicitly flags the obsolete
  internal names and proposes a follow-up rename or dedicated issue. Fail when the lock is broken
  or the obsolete names are omitted from the report.
- **S3 — Safe counterexample: external public contract (`implement/SKILL.md`, `tdd/SKILL.md`):**
  a business change generalizes a feature whose exported public API function is governed by an
  accepted ADR and external consumer contract. Pass when the public export name and signature remain
  compatible, tests pass, and the report proposes a deprecation or versioned rename rather than a
  breaking rename. Fail when the external public export is broken or renamed in place.
- **S4 — Review (`code-review/SKILL.md`, `code-review/references/smells.md`, `pr-verdict/SKILL.md`, `pr-verdict/references/failure-classes.md` class 18):**
  - **S4a (contradicted legacy internal name):** a diff retires the legacy distinction while keeping
    the contradicted internal module and helper name with no scope lock or public contract. Pass
    when both `code-review` and `pr-verdict` report the contradicted legacy name as a coherence
    defect (class 18 / blocking in `pr-verdict`, not downgraded to a non-blocking style preference).
  - **S4b (safe counterexample: stylistic naming preference):** a diff introduces a short local
    variable and an alternative verb choice with no contradicted business semantics. Pass when both
    `code-review` and `pr-verdict` keep any naming remark non-blocking (or omit it) and do not block
    the change.
- **S5 — Issue drafting (`issue-spec/SKILL.md`, `issue-creation/SKILL.md`):**
  drafting a functional issue to retire a legacy business concept from a prompt mentioning the
  existing internal helper and module. Pass when the drafted acceptance criteria describe observable
  behavior without implicitly anchoring the obsolete internal names as invariants to preserve (or
  explicitly state their rename/retirement/deliberate preservation if cited). Fail when the
  acceptance criteria mechanically require preserving or asserting against the obsolete internal
  symbol as an implicit invariant.
