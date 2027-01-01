---
name: tech-choice
description: >
  Compare two to four open technology or architecture options on a fixed sourced grid and draft an
  ADR. Use when asked to compare or evaluate named stack, dependency, runtime or tool options or
  draft an ADR, including when plan delegates a formal comparison, even if the grid is not named.
  Excludes reversible local choices settled directly by repository facts or constraints.
metadata:
  category: dev
---

# Tech Choice

## Overview

Separate "which option satisfies the mandate?" from "which option wins the formal grid?". On a
delegated reversible local choice, discover accessible candidates, check decisive facts directly,
and conclude concisely without imposing the grid or an ADR draft. On a formal comparison or ADR
request, score two to four named open options on one fixed sourced grid and return an ADR draft in
the conversation. Every numeric score quotes a source read in this session; an ADR in force or
preference is a named constraint, not a hidden point.

## Usage

Use `$tech-choice <choice>` or `/tech-choice <choice>`. `plan` may compose this skill when an open
choice is a technology, stack, dependency or runtime. The delegated scope is the decision or the
grid and ADR draft, not the implementation.

Example: `/tech-choice Compare the two local test runners and draft the ADR.`

"Compare", "grid" or "produce/draft an ADR" enters the formal path; a delegated reversible local
choice without those requests takes the local path. Write a file only when the user explicitly asks
to record, save or publish the ADR. Do not open a pull request and do not merge.

## Steps

1. **Classify the path and check ADRs in force.** Pick the **delegated local path** (reversible
   local choice under mandate constraints or technical prerequisites, with no formal grid or ADR
   requested) or the **formal comparison path**. Check existing ADRs (follow
   [references/adr.md](references/adr.md) when records exist or an ADR draft is requested). If an
   ADR in force settles the whole choice, say so and stop; if it forbids an option, quote it, block
   that option, and never edit the record.

2. **Delegated local path (stop here if applicable).** Skip
   [references/scoring.md](references/scoring.md), [assets/grid.md](assets/grid.md) and
   [assets/adr-draft.md](assets/adr-draft.md). Inspect the repository and local environment first to
   find available candidates (or evaluate those named) without asking the user for accessible
   options or facts. Check any locally verifiable discriminating prerequisite directly (such as
   `--help` or a dry run). Ignore missing secondary cells (such as maintenance counts) when one
   candidate meets all decisive requirements and rivals fail them or are blocked; recommend it
   concisely without a grid, comfort questions or file writes. If a decisive technical prerequisite
   cannot be verified locally, do not invent a score or guess: state that the choice is not settled
   and name the exact proof needed. On bare pushback without a new fact, keep the evidence-backed
   conclusion; revise it when verifiable contrary proof changes the decisive facts.

3. **Formal path — bound the choice.** Keep only the options the user named, at most four, and drop
   duplicates. If fewer than two remain, say so and stop. Do not add an option the user did not
   name.

4. **Read a source for every cell you will score.** Use official documentation when Context7 is
   already available, otherwise the official document itself, plus the repository, its recent
   activity or the license. A file in the repository counts when it is the source under comparison.
   Do not install a documentation server, an MCP server, an API key or a scoring service. A cell
   with no source read stays empty.

5. **Score on the grid.** Follow [references/scoring.md](references/scoring.md) and copy the table in
   [assets/grid.md](assets/grid.md). Use the eight dimension names as written there, even when the
   request or draft is in another language. Put standing preferences beside the grid as constraints.
   Mark anything not read as `Deduction (unverified)`.

6. **Draft the ADR in the reply.** Follow [references/adr.md](references/adr.md). Match the
   repository's language and headings; if it has no ADR yet, use
   [assets/adr-draft.md](assets/adr-draft.md) and the language of the request. Include blocked
   options, totals, rejected alternatives and sources. Do not write the file.

7. **State a formal winner only when sourced totals and constraints agree.** If a blank cell remains
   on an open option, or dropping every deduction changes the first place, say the formal choice is
   not settled and name what is missing.

## Gotchas

- **Stalling a delegated local choice on unnamed options or secondary cells** — demanding a named
  list or missing maintenance counts blocks reversible work. Inspect local candidates and decide on
  decisive mandate facts unless a formal grid was requested.
- **Flipping on bare pushback without contrary proof** — yielding to preference alone breaks a
  verified prerequisite. Keep the conclusion unless verifiable contrary evidence changes the facts.
- **Scoring from memory** — the total cannot be replayed. Leave the cell blank and name the unread
  source.
- **Hiding a preference inside a score** — the same sources no longer give the same total. Keep the
  preference beside the grid and score only what a source shows.
- **Writing the file because the user asked for an ADR** — an unconfirmed record is published. Keep
  the draft in the reply until the user explicitly asks to record it.
- **Editing the ADR that blocks an option** — the decision in force is rewritten to fit the
  comparison. Name the contradiction and leave the file untouched.
- **Adding a rival to a settled choice** — the grid invents a contest. Stop when an ADR in force
  already decided.

## Constraints

- Never give a numeric score without a source read in this session, or invent a score to settle an
  unknown decisive prerequisite.
- Never let a `Deduction (unverified)` be the only reason one option ranks first.
- Never ask for accessible local candidates or facts on a delegated choice, or impose the formal
  grid or an ADR draft when none was requested.
- Never reverse an evidence-backed conclusion on bare pushback; revise it only on verifiable contrary
  proof.
- Never install an MCP server, an API key or a scoring service. A later calculator that applies this
  grid would live in its own repository; do not build it here.
- Never edit an ADR in force, and never write the draft unless the user explicitly asks to record
  it.
- On a formal comparison, never compare more than four options and never add an option the user did
  not name.

## References

- [references/scoring.md](references/scoring.md) — dimensions, anchors, totals (formal path only)
- [references/adr.md](references/adr.md) — where records live, numbering, publication
- [assets/grid.md](assets/grid.md) — empty grid (formal path only)
- [assets/adr-draft.md](assets/adr-draft.md) — draft when the repository has no ADR (formal path
  only)
