# GitHub Operations

Use this adapter only when Git remotes identify GitHub as the repository forge. Linear can remain
the tracker. No Bitbucket client, credentials or conventions are required. Prefer an authenticated
connector with the required operations; otherwise verify current `gh` help and authentication for
the target host. A command being installed does not establish write permission.

## Repository identity

1. Inspect Git fetch and push remotes; resolve the relevant host, owner and repository. Preserve
   fork/head and target repository identities separately. Conflicting or ambiguous remotes need
   resolution before any checkout, push or PR write.
2. Confirm with `gh repo view <host>/<owner>/<repo> --json nameWithOwner,url,viewerPermission`.
3. Pass `--repo <host>/<owner>/<repo>` on subsequent repository operations. For `gh api`, use
   `--hostname <host>` and explicit repository endpoints. Verify required permissions independently
   from tracker identity and issue access.

## Existing pull requests

Inspect an attached canonical URL or exact PR number with
`gh pr view <number-or-url> --repo <target> --json <fields>`.
Read state, mergedAt, headRefName, headRepository, headRepositoryOwner, baseRefName and canonical URL.
A closed PR without a merge is terminal without landing; missing or inaccessible is unknown.

Before creating, use `gh pr list --repo <target> --head <branch> --state all --json <fields>` and
verify the exact head repository as well as branch. The head filter alone cannot distinguish forks.
Complete relevant pages through a verified paginated API when the CLI limit could truncate results.
Zero, one and multiple exact matches are different outcomes. Inspect checkout help and local edits
before reusing the verified source branch with `gh pr checkout <number> --repo <target>` or Git.

## Creation and association

Only with publication authority, confirm the remote source branch and target, then use the verified
`gh pr create` surface with explicit repository, head, base, title and `--body-file`. Write
`--body-file` and any non-versioned delivery logs or evidence copies in the task's persistent
private directory outside the delivery working tree, keep any required native tool receipt at its
normal location bound to the current revision, and never temporarily move or hide untracked files
to pass a cleanliness gate.

Read [completion-evidence.md](completion-evidence.md) before adding a closing link. Use
`Closes #<number>` in the PR body when the PR targets the default branch,
finishes the issue, and named evidence covers its current acceptance criteria. Use
`Closes <owner>/<repo>#<number>` for a verified cross-repository issue. Base this decision on the
issue's acceptance criteria. Pending repository-wide checks do not delay the closing link when
the current candidate already has the required acceptance evidence. Apply merge gates separately.
Use `Refs` for partial work, a non-default base, or missing required acceptance evidence.

When a required check finishes during delivery or review, and before handing off an open PR with a
provisional `Refs`, refresh the issue, PR head and base, and relevant check results. If the closing
conditions now hold, replace `Refs` with `Closes` in the authorized PR body edit, even on a draft,
and verify the native association. If the edit is outside the mandate or the evidence is still
missing, report the exact pending edit or criterion. If revised work invalidates the evidence,
restore the non-closing reference within the same edit authority.

Keep closing keywords out of commit messages so the PR body controls the link. See the
[GitHub closing-link contract](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)
for native link behavior.

Read back the PR URL and exact issue association. For a closing link, verify the target with
`gh pr view --json closingIssuesReferences`. Reuse the native link as the tracker association.
For other links, follow the selected tracker adapter.
If creation succeeds and linking fails, keep the PR and retry only the safe missing association.
If creation times out, recover remote facts before any retry; a search miss is not proof of failure.

## Checks and limits

Read checks for the exact PR revision with `gh pr checks <number> --repo <target>` and structured
output when available; inspect `statusCheckRollup` and the source revision as needed. Pending,
failed, cancelled, missing or inaccessible checks are distinct from passing checks. Verify required
checks through the existing repository policy; an empty result is not green CI.

An unreadable branch protection or ruleset remains unknown. Inspect it when the requested action
requires an enforcement claim; do not make administrative read access a universal prerequisite for
an otherwise authorized push or draft PR. Report an authentication or permission failure once,
preserve local drafts and stop retrying that operation until its prerequisites change. Continue
independent authorized operations without escalating rights.

Bound CI observation by the task's existing recovery budget. Preserve the last exact revision and
check state with a resumption condition when observation cannot finish. A failed check reproduced
on the base remains failed: retain the paired evidence and dependency, keep mandatory gates
blocking the stage they protect, and distinguish an allowed progress push/draft PR from readiness.
When `implement` owns the task, use its verification-outcomes procedure for attribution, private
proof environments and indicative third-party compositions. Never silently exclude a failing check.

Use current native help for command fields and official provider contracts before relying on API
semantics. Do not assume issue relations, conditional updates or Projects permissions from PR access.
