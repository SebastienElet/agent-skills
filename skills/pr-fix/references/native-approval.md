# Native approval

Use the description correction procedure during repair. In step 8 evaluate the gate and
recovered authority before asking the user, and run the approval
procedure only when their explicit upfront mandate or step 8 answer allows approval, before
building the repair record. A repository's own forge skill wins over these raw commands.
Standalone or delegated PR reviews never run this procedure:
native approval belongs to the `pr-fix` invocation, not to an audit pass.

## Gate

Approve only when every condition holds on one freshly read head SHA:

- that SHA is anchored and pushed to the verified PR source branch;
- the latest independent verdict is exactly `approved` on that SHA, with no open blocking reservation;
- the required remote CI succeeded on that SHA, or the journal records that none is required;
- no correction, push or reconciliation remains pending;
- the user has not forbidden approval in this invocation or an earlier message about this PR;
- both identities are verified and the authenticated account is not the PR author.

Exclude automated reviewers' approvals and verdicts from this evaluation. Required automated
CI remains part of the gate.

Approving additionally requires either an explicit upfront mandate naming native approval for this
PR or the user's "publish and approve" or "approve only" answer to the step 8 question for this SHA.
Record its source and action scope; a repair invocation or general instruction to finish is
insufficient. A later prohibition wins. A moved head voids a head-specific answer and all stale
review/CI evidence. An upfront mandate covering the final repaired head remains valid within its
scope, but approval waits for that new pushed SHA to pass the entire gate again.

A failed condition records `approval: not performed — <condition>` in the journal's `Delivery` line
and skips the forge call.
`approved with reservations`, pending or failed CI and a moved head keep the repair pending exactly
as step 8 requires; a user prohibition, a user decline or own PR is a final outcome, not a pending
one.

## Commands

| Step               | GitHub (`gh`)                                                                           | Bitbucket Cloud (`bkt`)                                                                       |
| ------------------ | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Authenticated user | `gh api user --jq .login`                                                               | `bkt api /2.0/user` → `.uuid`                                                                 |
| PR author          | `gh pr view <n> --json author --jq .author.login`                                       | `bkt pr view <n> --json` → `.pull_request.author.uuid`                                        |
| Existing approval  | `gh api repos/{owner}/{repo}/pulls/<n>/reviews` → `.user.login`, `.state`, `.commit_id` | `bkt pr view <n> --json` → `.pull_request.participants[]` `.user.uuid`, `.approved`, `.state` |
| Approve            | `gh pr review <n> --approve --body-file approval.md`                                    | `bkt pr approve <n>`                                                                          |
| Withdraw           | not available to the reviewer; report instead                                           | `bkt api -X DELETE /2.0/repositories/{ws}/{repo}/pullrequests/<n>/approve`                    |
| PR state           | `gh pr view <n> --json state`                                                           | `bkt pr view <n> --json` → `.pull_request.state`                                              |

Observed on 2026-09-23 with `bkt` 0.32.1 against Bitbucket Cloud: the participant payload exposes
`role`, `approved` and `state: "approved"` per user, and the PR `state` stayed `OPEN` after the
reviewer's approval. The withdraw endpoint is the documented Cloud REST `DELETE …/approve`
(response 204); this skill has not exercised it. The [Cloud API](https://developer.atlassian.com/cloud/bitbucket/rest/api-group-pullrequests/#api-repositories-workspace-repo-slug-pullrequests-pull-request-id-approve-post)
documents approve and unapprove separately. GitHub documents that authors cannot approve their
own pull requests and may dismiss an approval when a new commit lands. Bitbucket Data Center has not
been exercised: read `bkt pr view --help` and the actual payload before claiming an equivalent.

Pass the GitHub approval body through a file, one sentence in the PR's language naming the SHA and
pointing to the repair record; it is not a verdict. Bitbucket approval carries no body.

## Procedure

1. Re-read head SHA, required checks, PR state and the authenticated user. Evaluate the gate.
2. Read existing approvals. GitHub `APPROVED` by the authenticated account with `commit_id` equal
   to the current SHA is `already present`: record it and stop without another forge call. An older
   `commit_id` does not count. For Bitbucket, first consult the journal: a fresh approval previously
   confirmed on this SHA may retain its `confirmed` state only if the head and approval remain
   unchanged and reliable evidence establishes that no withdrawal or replacement occurred since
   confirmation; record that evidence and stop without another forge call. If that
   continuity cannot be established, Bitbucket's `approved: true` does not bind the approval to a
   SHA: record it as present but of unknown age,
   not renewed or `already present` on this head. When the user requested native approval for this
   head, including after a correction moved it, renewal is required. Pause and report that
   a separately authorized withdrawal and fresh approval are needed; do not withdraw implicitly.
   Verify the forge and account support those operations before any mutation. After authorization,
   withdraw once, read back `approved: false` and the unchanged head, and reevaluate the gate;
   an ambiguous withdrawal or moved head pauses the procedure. Obtain the required approval
   authorization for the current head before a fresh approval.
3. Set `approval: requested on <SHA>` in `Delivery` before the forge call.
4. Call the native approve command once.
5. Read approvals and the head again, whatever the exit code. Record `confirmed` only when the
   authenticated account's approval is present and the head is still the approved SHA. On Bitbucket,
   this additionally requires a successful fresh approve response after a verified absent approval;
   a present approval after an ambiguous response cannot establish a new action. On
   Bitbucket, record the reviewer approval and the PR state separately: `approved` describes the
   participant, while the PR stays `OPEN` until a separate merge.
6. A refusal records the forge's message: missing permission, own PR, closed or merged PR, or a
   merge check. Never publish a comment, task or reaction as a substitute for the refused action.
7. An ambiguous result — timeout, network error, unparseable output — is resolved by reading
   approvals before any retry. Retry the approve call only when the read shows no approval. If the
   read itself fails, or Bitbucket now shows an approval after an ambiguous call, keep
   `approval: uncertain` in `Delivery` and pause publication; never report it as confirmed.
8. If the head moved between the gate and the confirmation, the approval may attach to a
   head no one reviewed. On Bitbucket, obtain authorization to withdraw it, verify `approved: false` and re-anchor; a
   failed withdrawal or unreadable result is `uncertain` and is reported to the user as an approval
   that may cover a head no one reviewed. On GitHub, the review stays bound to its `commit_id`; report that
   it concerns the older SHA. Either way the moved head keeps the repair pending.

## Journal states

`requested`, `confirmed`, `already present`, `present — age unknown`, `not performed — <reason>`, `refused — <forge
message>`, `uncertain — <failed read>` and `withdrawn — <reason>`. Each entry carries the account,
the SHA and the observation time in the evidence linked from `Delivery`; keep its current state on
that line. Only `confirmed` and `already present` may appear as an approval for the current head
in the repair record; report `present — age unknown` accurately, and never call it renewed.

## Description correction

During repair, capture the raw PR body and its head. Draft a minimal factual correction against
that snapshot. Preserve the author's objectives and unrelated text. Tie evidence to the tested
candidate, environment and limits, and retain the original provenance of older evidence. Keep the
diff and its anchors in the journal.

Apply a factual correction under an explicit repair and delivery mandate or existing description
edit authority, subject to publication limits. This repair can proceed while the independent
verdict or required CI is pending. With the default repair invocation alone, keep the draft for
the separate step 8 description decision.

Before writing, retrieve the current raw body into a separate file and read the current head.
Compare the entire body byte for byte with the captured snapshot and compare the head SHA with
the captured SHA. Inspect both results in a completed tool call. A missing anchor, failed read or
mismatch stops that write. Re-anchor and recheck the finding before retrying. If the repair and
delivery mandate still covers the factual correction, prepare a fresh diff against the new anchors
without asking again. An authorization for a specific diff requires fresh consent if its anchors
changed.

Use a supported conditional write when available. A pre-write read alone cannot guarantee
concurrency protection. After the write, independently read the body and head and record the
result in the journal. On a mismatch or uncertain result, pause dependent publication and
reconcile remote state. Retry only if the write is still needed and authority and both anchors
remain valid. Never restore an earlier body automatically.

Refresh affected independent review evidence when the description changes material review
inputs. Reuse head-bound evidence whose inputs are unchanged. Use the supported reviewer
reassessment path on the same SHA for a description-only correction. Never create a no-op
commit to trigger it.

## Step 8 publication protocol

Read this protocol whenever step 8 continues past its verdict, CI and pending-correction checks.
The repair-record construction and publication rules below apply even when native approval is not
performed for an own PR, a user prohibition or a user decline, and when approval is already present.

Build a short factual verdict with the independent decision, full verified head SHA, required CI
result and any material limits. Use the PR's language and the exact per-head marker
`<!-- pr-verdict:<pr>:<sha12> -->` with the publication route below.

An explicit repair and delivery mandate authorizes publication of this verdict, subject to the
user's limits. When the [approval gate](#gate) holds and explicit upfront native approval applies,
report the verdict, final head SHA and CI SHA, then publish the authorized verdict and approve
without asking again. A merge-only or queue-only mandate still needs a native approval decision.
Ask only for that missing authority when the verdict is already authorized. Withdrawal always
requires separate authority.

For the default invocation without upfront delivery authority, present the following and wait
for the applicable answers:

1. the independent verdict (`approved`), the head SHA and the SHA of the CI run;
2. the short verdict comment draft;
3. the question "Publish this verdict, then approve?" in the user's language, with three
   answers: publish and approve, approve only, do nothing. State that the first two choices retain
   the already authorized factual repair summary, subject to publication limits; "do nothing"
   stops all pending remote writes, including that summary and description edits.

Publish the verdict only under the repair and delivery mandate or an explicit step 8 answer.
Approval always requires its own authority under the gate. The step 8 answer binds the
presented SHA: after it, re-read the head, and if it moved
discard the answer and ask again on the new head. When this question is required and no user can
answer, keep the journal pending, record the awaited answer and report it.

In the default question flow, present any unauthorized description diff against its captured body at this same
gate, including on an own PR or when approval is otherwise unavailable. Ask separately whether to apply
that exact diff. Record the authorization with the full original raw body snapshot, proposed diff
and PR head shown to the user. Keep those anchors when refreshing a draft. Respect each answer
and any prior prohibition for the action it covers. A refusal
of all publication also bars the factual repair record. Silence grants no description, verdict or
approval authority.

Check existing publication decisions before asking. Apply a refusal of all publication or
"do nothing" to every pending remote write, including the factual repair record; preserve local
drafts and record the refusal in the journal. A partial refusal names the actions declined and
the effects still planned. Never request confirmation again for a factual summary already covered
by the mandate and not subsequently declined. An explicit request only for a comment authorizes
that comment, not a description edit, verdict or native approval.
Collect the applicable choices
on the same head. Re-read the head before acting; a moved head requires re-anchoring,
review and CI as applicable. Before publishing a verdict or approving, compare the current body
with the body used for the review and reconcile any material change to its inputs.

Use the journal's evidence for each permitted publication. Apply any outstanding authorized
description diff using [description correction](#description-correction). Reconcile its read-back
and re-evaluate the independent verdict, required CI and pending corrections before publishing or
approving. If a change to material review inputs invalidates a head-specific verdict or approval
answer, present the revised decision for consent. A valid upfront mandate applies to the refreshed
evidence without another confirmation.

- **Authorized verdict publication:** write the verdict body to a file, identify the publishing
  account (`gh api user --jq .id` on GitHub; `bkt api /2.0/user --json --jq .uuid` on Bitbucket
  Cloud; stop on Bitbucket Data Center unless authenticated ownership is verified), search
  paginated comments/reviews for an exact first-line match of the per-head marker owned by that
  account (stop on multiple matches, misplaced reply/inline match or incomplete listing), update
  that single owned match or publish a new comment via file (`gh pr comment <n> --body-file`,
  `gh api -X PATCH ... -F body=@...`, `bkt pr comment <n> --text "$(cat ...)"`, or Cloud
  `PUT .../comments/<id>` with `jq --rawfile`), read it back, record its comment ID and URL in the
  journal, then approve if authorized. If the publishing account has an active GitHub change
  request, use a pending body first, approve once under the gate, verify `APPROVED` as the
  account's latest opinionated review, then replace with the final verdict body and read back. A
  failed or uncertain publication pauses delivery until a remote read by marker settles it.
- **Approve only:** approve without publishing the verdict.
- **Do nothing:** perform no further remote write, including the factual summary or description
  edit. Preserve drafts and record `approval: not performed — user declined` in `Delivery`.

Approve by applying the [native approval procedure](#procedure). Keep the current approval state in `Delivery`
and each transition in its linked evidence with account, SHA and time. A confirmed or already
present approval, a refusal, a user decline
or prohibition, or an own PR lets publication continue with that outcome stated; an uncertain or
withdrawn approval or an approval of unknown age when approval for this head was requested pauses it.
The approval never authorizes merging or adding the PR to a merge queue; each requires an explicit
request, which may be part of the upfront mandate. Apply [merge delivery](#merge-delivery).

When the user's publication limits permit the factual repair record, build
`assets/repair-record.md` from all journal passes in the PR's language: one opening sentence
with the final SHA, one short bullet per corrected problem, validation counts and limits, then
the independent verdict and the verified native approval state as separate lines.
Consolidate repeated fixes by their final outcome and omit superseded attempts; retain their
history and detailed mechanisms in the journal. Block publication if missing history prevents
an accurate cumulative summary. If nothing was corrected, no repair comment is needed; the
native approval still applies and its state is reported in step 9.

Search all existing comments for the stable marker `<!-- pr-fix:<pr> -->`. Update the matching
comment only when owned by the publishing account; otherwise keep publication pending and report
the ownership conflict. Create one only when none exists. For legacy `<pr>:<sha>` markers, reuse
the latest repair comment owned by the publishing account and replace its marker, preserving other comments
and replies. Pass the body through a file (never inline in a shell argument: `--body-file` /
`-F body=@...` on GitHub, `$(cat ...)` or `jq --rawfile` on Bitbucket) and save the returned
comment ID, URL and published SHA in `Delivery`. After a timeout or uncertain response,
re-read remote comments before retrying; if lookup fails, keep publication pending.

## Merge delivery

After permitted repair publication, execute only the explicitly requested merge or queue action.
A valid upfront mandate needs no second confirmation. Repair authority, an approval alone or a
request only to enqueue grants no authority for a different delivery action.

Before acting, re-read the head, required CI, independent verdict and open findings, authenticated
account, author, native approval and PR state. Require the entire [gate](#gate) on the final pushed
SHA and a `confirmed` or `already present` native approval for that head. Missing identities,
unknown-age or uncertain approval, an own PR, a moved head, pending/failed CI or an open blocking
reservation blocks delivery. Re-anchor and refresh invalidated evidence after a head change;
retain only mandate scope still applicable to the final repaired head.

Use the repository's forge skill or the selected provider adapter and verify its supported merge
or queue operation and permissions. Immediately before executing that operation, verify that the
current head still matches the reviewed SHA. If it has changed, re-anchor and refresh the evidence
and approval before acting. Otherwise, execute the requested merge or queue operation using the
available forge tools. Respect merge protections; never force-push or bypass required checks.
Read back the resulting PR or queue state and record it with the SHA in `Delivery`. Queue entry
is not a completed merge. After an ambiguous response, reconcile remote state before retrying;
an unreadable result stays pending, never reported as merged or queued.
