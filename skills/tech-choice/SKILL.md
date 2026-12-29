---
name: tech-choice
description: >
  Compare two to four open technology or architecture options on a fixed sourced grid and draft
  an ADR. Use when a stack, dependency, runtime or tool choice is still open, including during
  architecture planning. Make sure to use this skill whenever that comparison is needed, even if
  the user does not name the grid.
metadata:
  category: dev
---

# Tech Choice

## Overview

Compare two to four options that are actually open, on one fixed grid, and return an ADR draft.
Every score quotes a source read in this session. A preference or an ADR in force is a named
constraint, not a hidden point. The draft stays in the conversation until the user explicitly
asks to record it.

## Usage

Use `$tech-choice <choice>` or `/tech-choice <choice>`. An architecture planning workflow may
compose this skill when an open choice is a technology, stack, dependency or runtime. The delegated
scope is the grid and the ADR draft, not the implementation.

Example: `/tech-choice Compare the two local test runners and draft the ADR.`

"Choose", "compare" or "produce an ADR" asks for a draft in the reply. Write a file only when
the user explicitly asks to record, save or publish the ADR. Do not open a pull request and do
not merge.

## Steps

1. **Bound the choice.** Keep the options the user named, at most four, and drop duplicates.
   If fewer than two remain, or an ADR in force already settles the whole choice, say so and
   stop. Do not add an option the user did not name.

2. **Read ADRs in force.** Follow [references/adr.md](references/adr.md). Quote a decision that
   forbids an option, block that option, and do not edit the record.

3. **Read a source for every cell you will score.** Use official documentation when Context7 is
   already available, otherwise the official document itself, plus the repository, its recent
   activity or the license. A file in the repository counts when it is the source under
   comparison. Do not install a documentation server, an MCP server, an API key or a scoring
   service. A cell with no source read stays empty.

4. **Score on the grid.** Follow [references/scoring.md](references/scoring.md) and copy the
   table in [assets/grid.md](assets/grid.md). Use the eight dimension names as written there,
   even when the request or the draft is in another language. Put standing preferences beside
   the grid as constraints. Mark anything that is not a read sentence as `Deduction (unverified)`.

5. **Draft the ADR in the reply.** Match the repository's language and headings. If it has no
   ADR yet, use [assets/adr-draft.md](assets/adr-draft.md) and the language of the request.
   Include the blocked options, the totals, the rejected alternatives and the sources. Do not
   write the file.

6. **State a winner only when the sourced totals and the constraints agree.** If a blank cell
   remains on an open option, or dropping every deduction changes the first place, say the
   choice is not settled and name what is missing.

## Gotchas

- **Scoring from memory** — the total cannot be replayed. Leave the cell blank and name the
  source that was not read.
- **Hiding a preference inside a score** — the same sources no longer give the same total.
  Keep the preference next to the grid and score only what a source shows.
- **Writing the file because the user asked for an ADR** — an unconfirmed record is published.
  Keep the draft in the reply until the user explicitly asks to record it.
- **Editing the ADR that blocks an option** — the decision in force is rewritten to fit the
  comparison. Name the contradiction and leave the file untouched.
- **Adding a rival to a settled choice** — the grid invents a contest. Stop when an ADR in
  force already decided.

## Constraints

- Never give a numeric score without a source read in this session.
- Never let a `Deduction (unverified)` be the only reason one option ranks first.
- Never install an MCP server, an API key or a scoring service. A later calculator that applies
  this grid would live in its own repository; do not build it here.
- Never edit an ADR in force, and never write the draft unless the user explicitly asks to
  record it.
- Never compare more than four options, and never invent one.

## References

- [references/scoring.md](references/scoring.md) — dimensions, anchors, totals
- [references/adr.md](references/adr.md) — where records live, numbering, publication
- [assets/grid.md](assets/grid.md) — empty grid
- [assets/adr-draft.md](assets/adr-draft.md) — draft used when the repository has no ADR
