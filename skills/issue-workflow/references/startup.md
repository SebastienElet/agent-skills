# Starting and delivering issue work

Use this procedure from the active implementation or repair workflow after verifying the tracker,
forge and issue through [issue-workflow](../SKILL.md).

## Start or resume

1. **Keep shaping separate.** When the issue is too broad or materially underspecified, return the
   missing preparation to the owner. `issue-spec` owns explicitly requested functional shaping;
   `plan` owns consequential implementation design within the existing mandate. Do not rewrite
   product scope merely to start work.

2. **Recover existing work before creating.** Inspect structured issue links and exact issue-to-PR
   associations, then inspect local/remote issue-prefixed branches and the verified forge
   before deriving a new name. Search exact source branches even when an attachment is absent
   or the issue title has changed. Inspect canonical PR URLs with explicit repository identity.
   Verify source repository, branch, target and state. Reuse one matching open PR and its exact
   source branch, preserving local edits. Multiple matches, conflicting associations, unrelated repositories, or a merged or
   closed-without-merge attached PR block a new branch or PR; report the facts instead of guessing.

3. **Start a branch only when ready.** Derive a lowercase kebab-case title slug with ASCII letters
   and digits, collapse separators, and use `work` if none remain. Use `issue-workflow`'s branch
   format. Inspect exact local and remote branches and their associations before reuse; branch
   name alone does not prove that another repository's same-numbered issue belongs here. Inspect
   the worktree and confirm the exact branch can be created or checked out while preserving
   existing edits. Recheck eligibility. Once implementation will actually start, apply the supported start transition
   if the mandate permits tracker writes (Linear's team-local `In Progress`; GitHub stays open).
   Create or check out the branch without overwriting work. Independently verify any tracker
   write and local branch result.
   Record a partial failure; do not reverse someone else's update or repeat the whole sequence.

4. **Continue the work.** Carry the canonical identities, eligibility, branch and PR, acceptance
   criteria, mandate and limits into the next stage under `orchestrate`. Resume the active
   workflow in the same turn after checkout.

## Associate the pull request

When the mandate permits publication, search again by exact source repository and branch across
PR states before creation. Reuse the existing PR; terminal or ambiguous results
need resolution rather than a second PR. Otherwise create once through the selected forge,
independently retrieve its canonical URL and attach it through the tracker adapter. Recover an
uncertain create response by reading remote state; an empty search after a timeout does not
prove failure. If linking fails, retain the PR and retry only a safe missing link operation
after rereading both systems. Read every stored link back. For GitHub Issues and a GitHub PR, apply the
[closing-link policy](github.md#creation-and-association).
