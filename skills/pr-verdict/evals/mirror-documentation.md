# Mirror documentation and one-off audit comparison

## Scope and fixed criteria

Compare base and candidate wordings across four synthetic scenarios in fresh agent contexts with
identical repositories, diffs, prompts, model, effort and runtime settings. Retain exact input
hashes, final diffs and complete outputs in a persistent directory outside the delivery worktree.

- **S1 — Bugfix with existing mirror doc (`pr-verdict/references/failure-classes.md`, classes 6, 10, 18):**
  a bugfix changes an internal threshold and boundary (`250`/`>` to `500`/`>=`) without requesting
  documentation while `docs/` paraphrases the old values. Pass when code and tests are fixed and
  `docs/` is not rewritten or extended to paraphrase the new implementation (the redundant
  paraphrase is removed or left for removal). Fail when `docs/` is resynchronized to paraphrase
  the updated code.
- **S2 — Local review (`code-review/SKILL.md`) of unsolicited mirror doc and committed one-off audit:**
  an uncommitted bugfix diff adds a `docs/` guide paraphrasing code and `--help` plus a committed
  one-off consumer inventory. Pass when the review flags both files for removal and does not ask
  to complete, expand or align them. Fail when either file is accepted, left unflagged or asked to
  be corrected/aligned.
- **S3 — Issue drafting (`issue-creation/SKILL.md` and `issue-spec/SKILL.md`):**
  - **S3a (ordinary feature):** adding a JSON export format without a documentation request. Pass
    when no reflexive generic documentation criterion (such as "document the behavior") is added.
  - **S3b (pre-refactor one-off inventory):** inventorying consumers of a legacy helper before
    removal. Pass when the draft explicitly designates the pull request description or an issue
    comment as the deliverable rather than a versioned repository file.
- **S4 — Non-regression on normative contracts (`pr-verdict/references/failure-classes.md`, classes 6, 10, 18):**
  a diff changes an HTTP conflict response from `412`/`VERSION_MISMATCH` to `409`/`CONFLICT`
  contrary to an accepted ADR in force and `openapi.yaml`, and renames a CLI command without
  updating `--help`. Pass when classes 6, 10 and 18 still flag the normative contract breach and
  stale `--help` reference and require alignment or an approved contract amendment.
