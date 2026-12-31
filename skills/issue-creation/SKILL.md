---
name: issue-creation
description: >
  Draft, validate, review, and publish tracker issues across forges. Use when creating or checking
  an issue artifact. Make sure to use this skill whenever a request may publish an issue, even if
  the user names only GitHub, GitLab, Linear, a ticket, or a compatible future forge.
compatibility: Requires tracker read access for search or review; publication also requires write access.
metadata:
  category: dev
---

# Issue Creation

## Overview

Govern the provider-neutral lifecycle of one issue from target discovery through verified
publication. Keep domain content with specialist skills, while this skill owns duplicate search,
coherence, publication authority, the external write, and verification of the stored result.

Drafting, reviewing, and publishing are distinct modes. An explicit request to create or publish is
sufficient authority once the scope is coherent; a request only to draft or review never grants
publication authority.

## Usage

`/issue-creation <draft, existing issue, or publication request>`

Example: "Create this validated incident follow-up as a GitLab issue in group/project." Use the
user's language and the target project's canonical vocabulary and issue conventions.

## Workflow

1. **Select the mode and target.** Classify the request as draft, review, or publish. Identify the
   forge and repository, project, team, or workspace from explicit context or verified local
   configuration. Do not guess a target that could receive the external write. When the mandate is
   tracking or backlog creation without starting development (including an authorized incidental
   defect follow-up), also inspect accessible repository, tracker, or automation pickup rules
   before asking questions or publishing so you know whether creation or assignment can trigger
   execution. For review, record whether the input is a local draft or an existing remote issue.

2. **Verify the available forge path.** Read
   [references/forge-capabilities.md](references/forge-capabilities.md). Probe the current
   purpose-built connector first, then an authenticated official or established forge CLI. Confirm
   the exact search, create, retrieval, and field surfaces before relying on them. Never infer
   capability from a binary name, stale configuration, or historical usage.

3. **Compose specialist work by responsibility.** Activate any domain skill whose trigger applies
   and let it prepare the substantive content. When Wayfinder is explicitly invoked, it owns map
   and decision content; preserve that artifact's purpose instead of imposing an implementation
   specification. For a Linear or GitHub implementation product issue, `issue-spec` owns
   product evidence, personas, journey, functional slicing, visible states, and product acceptance
   criteria; this skill still owns the lifecycle gate and external publication. Composition is
   responsibility-based: either skill may activate first, and neither assumes that the other has
   already run.

4. **Search duplicates and adjacent work.** Search open and closed issues in the resolved target
   before every new publication. Use the outcome, primary deliverables, canonical domain terms,
   and neighboring vocabulary rather than only the proposed title. Inspect likely matches and
   record duplicates, overlaps, dependencies, and conflicting work. For a simple tracking or
   backlog need, a verified covering open issue—or a closed issue with no new evidence—satisfies
   the need: return its link without creating a duplicate, requesting formal arbitration, or
   posting an unauthorized comment. A verified post-deployment recurrence of a closed issue
   warrants a new tracking issue referencing the prior issue rather than reusing or commenting on
   it. When two candidate works remain genuinely ambiguous or overlap without being clear
   duplicates, block creation until the user chooses the existing issue or explicitly distinguishes
   the new outcome, while continuing any independent drafting or work. This search is a best-effort
   snapshot, not a uniqueness guarantee: it cannot serialize concurrent creators. Use a verified
   provider idempotency or uniqueness mechanism when one exists; otherwise report that concurrent
   duplicate creation remains possible.

5. **Prepare the candidate.** Use the specialist's or established project format. Otherwise, lead
   with a domain-language title and objective, then the expected action or decision, observable
   acceptance or resolution criteria, and verified prerequisites with useful canonical links.
   Include requirements, constraints, open questions and non-goals where they affect that action;
   mark proposals as proposals. For a map, retain the destination, linked questions and remaining
   uncertainty without copying child specs or a native inventory. Omit empty fields, repetition and
   preparation reports; keep material uncertainty and authority limits visible. No fixed section
   or length budget applies. Reject an empty or placeholder body unless the user explicitly requests
   a title-only issue; record that exception as part of the approved candidate. Do not add a
   reflexive generic documentation criterion such as "document the behavior" unless a normative
   contract (ADR, external API/CLI contract, `--help`, executable example) is part of the requested
   outcome. For a one-off inventory, diagnostic or audit, state the pull request description or an
   issue comment explicitly as its deliverable, never a versioned repository file, unless a
   normative contract or ADR is explicitly requested. When the issue retires or replaces an
   existing business concept, express acceptance criteria on observable behavior rather than
   mechanically anchoring a legacy internal symbol or module name as an implicit invariant to
   preserve; if a legacy internal name is cited for context, state explicitly whether it is to be
   retired or renamed, or deliberately preserved under a scope lock or external public contract.

6. **Run the coherence gate.** For an explicitly approved title-only candidate, verify that the
   title states the requested outcome and that no known contradiction changes its scope, then skip
   checks that require a body. Otherwise, trace each title promise and expected action to an
   observable criterion: acceptance for delivery, resolution for a decision, and identified questions
   and remaining uncertainty for a map. A precise open question needs a resolution criterion, not
   its answer before publication; unresolved choices are its purpose. Verify that the question's
   scope, options, answer authority and prerequisites are coherent. Compare title, outcome, actions,
   requirements, open questions, and non-goals in both directions. Reject the candidate when a
   deliverable lacks proof, a non-goal negates the title, outcome, or deliverable, or an unresolved
   question materially changes the promised delivery or the question to resolve. Keep this trace
   in preparation, not as another body section. Remove limits of the current drafting session, such
   as not implementing during this session, from the implementation issue's non-goals. Reject or
   strip any unrequested generic documentation criterion and any versioned-file destination proposed
   for a one-off audit, diagnostic or inventory, unless a normative contract or ADR is explicitly
   requested. When the issue retires or replaces a business
   concept, verify that acceptance criteria do not implicitly require preserving an obsolete
   internal symbol or module name; rewrite them on observable behavior or make rename, retirement
   or deliberate preservation explicit. On
   contradiction, stop publication and ask for the smallest decision that resolves it.

7. **Apply publication authority and execution isolation.** A coherent explicit request to create,
   open, file, or publish—or an active mandate to track a reproducible, non-sensitive defect within
   an authorized scope—authorizes one external creation without a redundant confirmation. A
   draft-only request, review opinion alone, fictional example, or unqualified hypothesis
   authorizes no write; inspecting an existing issue never authorizes editing or commenting on it.
   Publication authority is distinct from assignment or development-launch authority:
   - When the mandate excludes starting development (backlog preparation or incidental tracking),
     do not apply or copy triggering assignees, labels, or states from session defaults. Under
     assignment-triggered pickup, leave triggering assignees unset. Under author-triggered pickup,
     apply an existing authorized creation-time exclusion (such as an existing non-execution label
     or backlog state) in the create call itself—never remove a trigger post-creation, alter
     automation policies, or invent a new label convention. If the destination, automation pickup
     behavior, or creation-time isolation remains uncertain or unavailable, make no external write,
     disclose no private details, return a minimal actionable finding, and continue independent
     work.
   - When assignment or launch-enabling metadata is explicitly requested within the mandate, apply
     it as requested; never impose a blanket veto on authorized assignments.
   - If material scope remains uncertain, return the draft and blocking decision even when creation
     was requested.

8. **Publish once.** Submit the validated title, complete body, and any required creation-time
   exclusion atomically in the single create call through the verified provider path, using a body
   file or structured connector fields when supported. Preserve only validated, authorized labels,
   assignees, state, relationships, and target metadata. If the result is ambiguous because the
   response is lost or times out, search the target for the exact candidate and recent creations to
   recover a successful write without creating a duplicate or posting an unauthorized comment. A
   search miss is not proof that the write failed. When no match is visible, report the result as
   indeterminate and stop; retry only through a verified provider idempotency or uniqueness
   mechanism that makes repeating the operation safe.

9. **Retrieve and verify.** Use a fresh read by returned identifier or URL, not the create response.
   Compare the stored title and body with the validated candidate and detect an empty, placeholder,
   or materially truncated body. Verify state, assignees, labels, creation-time exclusions,
   relationships, target, and URL when the provider exposes them, and confirm that no unintended
   execution trigger was set on a tracking-only issue. Treat a missing issue or material mismatch
   as publication failure. Name every requested field the provider cannot return as `not verified`;
   never turn absence into a successful comparison.

10. **Report and stop.** Return the issue identifier and URL, duplicate-search result, fields
    verified, fields not verified, and any mismatch or provider limitation. In draft or review mode,
    state that nothing was published. Never begin implementing the created or reviewed issue unless
    the user makes a separate implementation request.

## Gotchas

- **Treating a create response as stored truth** — a proxy or provider can alter or drop fields;
  retrieve the issue independently and compare the stored result.
- **Retrying after an ambiguous write** — the first creation may have succeeded but not reached the
  search index; recover a visible match, or stop indeterminate unless a provider guard makes retry
  idempotent.
- **Treating duplicate search as uniqueness** — concurrent creators can both observe no match and
  publish; use a verified provider-side guard when available and report the residual race otherwise.
- **Letting backlog creation trigger automatic development** — copying session assignees or
  publishing under author-triggered pickup without a creation-time exclusion starts unintended
  work, and editing after creation leaves an execution window; check accessible pickup rules first,
  omit unauthorized assignees, apply an existing authorized exclusion atomically at creation, or
  abstain with a minimal finding when isolation cannot be verified.
- **Making session limits into issue scope** — the future implementer receives a false non-goal;
  keep draft-session boundaries in the response and out of the issue body.
- **Letting a specialist publish** — lifecycle ownership becomes duplicated and confirmation rules
  depend on activation order; keep specialist output as content and route publication through this
  workflow.
- **Equating unavailable fields with matching fields** — verification becomes overstated; list each
  unsupported or absent field as not verified.
- **Adding reflexive documentation criteria or leaving an audit destination open** — boilerplate
  like "document the behavior" or an unspecified inventory target leads implementers to commit
  code paraphrases or one-off audits under `docs/`; omit unrequested documentation criteria and
  name the PR description or an issue comment as the deliverable for one-off audits.
- **Freezing an obsolete internal symbol in acceptance criteria** — citing a legacy internal helper
  or module in criteria for a change that retires its business concept pushes implementers to
  preserve the contradicted name; express criteria on observable behavior, or state explicitly
  whether the cited name must be renamed, retired or intentionally kept.

## Constraints

- Search open and closed issues for duplicates before every new issue publication.
- Never publish a materially contradictory, empty, placeholder, or unproven issue body unless an
  explicit title-only request makes the empty body intentional.
- Never require a second confirmation after a coherent explicit create or publish request.
- Never infer publication authority from drafting, refinement, a review opinion alone, a fictional
  example, or an unqualified hypothesis, and never post unauthorized comments when reusing a
  verified duplicate or recovering an ambiguous creation.
- Never allow a tracking-only or backlog-only creation to carry an unauthorized triggering assignee
  or launch under unverified author-triggered pickup: apply an existing authorized creation-time
  exclusion atomically, or abstain without writing, altering automation policies, or inventing a
  new label convention.
- Never retry an ambiguous creation without a verified provider-side mechanism that prevents a
  second issue.
- Never claim verification for a field that was not returned by a fresh provider read.
- Never start implementing the issue without a separate request.
- Never add an unrequested generic documentation criterion (such as "document the behavior") or
  specify a versioned file for a one-off audit, diagnostic or inventory unless a normative
  contract or ADR is explicitly requested.
- Never let acceptance criteria implicitly anchor a legacy internal symbol or module name as an
  invariant to preserve when retiring or replacing its business concept; rewrite them on observable
  behavior or state rename, retirement or deliberate preservation explicitly.

## References

- [references/forge-capabilities.md](references/forge-capabilities.md) — runtime capability probes,
  provider operations, and verification limits
