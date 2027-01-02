# Doctor Skills

## Scope

- `/skill-manager doctor` audits every directory under the selected `<skills-root>`.
- `/skill-manager doctor <name>` audits one skill.
- `<skills-root>/README.md` is not a skill directory.

Doctor is read-only. It reports findings for a later `fix` operation.

## Status model

- **FAIL**: a standard `agentskills.io` rule or a mandatory local convention fails. Report standard
  FAIL and local FAIL on their own lines so standard compliance stays distinct from local rules.
- **WARN**: only a qualitative or host-budget weakness exists (for example, `description` between
  251 and 1024 characters, weak trigger phrasing, or an undeclared external skill prerequisite).
- **PASS**: no FAIL or WARN exists.
- **Approved extension**: a declared local host extension (`disable-model-invocation: true`)
  replaces one standard portability rule when all paired local checks pass; report it explicitly
  without downgrading an otherwise conforming skill.
- Missing optional tooling is an environment limitation, not a status downgrade.

## Procedure

1. Read `conventions.md` completely.
2. Enumerate the requested skill directories.
3. Detect `skills-ref` once for the whole run.
4. Apply every standard and local check below to each skill.
5. Produce one report per skill and a global summary.
6. Propose exact fixes, but modify nothing.

## Standard checks

When `skills-ref` (or another installed `agentskills.io`-conformant validator) exists, run
`skills-ref validate ./<skills-root>/<slug>` and preserve its full diagnostic. When absent, report
`Standard validation: unavailable (skills-ref not installed)` and apply these checks manually:

- `name` exists, is a string, has 1–64 characters, matches `[a-z0-9]+(-[a-z0-9]+)*`, and equals the
  directory slug;
- `description` exists, is a non-empty string, and is at most 1024 characters;
- `license`, if present, is a string;
- `compatibility`, if present, is a non-empty string of at most 500 characters;
- `allowed-tools`, if present, is a space-separated string and is reported as experimental;
- `metadata`, if present, is a map whose keys and values are strings;
- no top-level field exists outside `name`, `description`, `license`, `compatibility`,
  `allowed-tools`, and `metadata`, except the approved manual-only extension below.

When `disable-model-invocation: true` is the only extra top-level field and every paired local check
passes, report `approved extension: disable-model-invocation` instead of a standard failure. If
`skills-ref` rejects only that field, preserve its diagnostic beside the approved-extension status.
Any other validator failure remains FAIL.

## Local checks

### Frontmatter and index

- `metadata.category` exists and is `dev`, `support`, `product`, or `ops`;
- the skill appears exactly once under the matching README section;
- `description` starts with the distinguishing case in its first sentence, contains concrete
  `Use when` triggers or the explicit-invocation `Use only` form (manual-only or composed), and
  stays at or below the local **250-character** target (`<= 250`; standard limit remains
  `<= 1024`);
- a `description` above 250 characters (up to 1024) or a weak-but-valid description is a local
  **WARN**, not a standard **FAIL**.

For the manual-only invocation exception, require all of these or report FAIL:

- `disable-model-invocation` is exactly `true` (consumed by Claude Code, Cursor, and Antigravity);
- `agents/openai.yaml` sets `policy.allow_implicit_invocation` to exactly `false` (consumed by
  Codex);
- the description requires explicit `$<slug>` or `/<slug>` invocation and rejects implicit use
  (also required for Gemini CLI, which does not rely solely on frontmatter suppression);
- true eval queries use only `$<slug>` or `/<slug>`; both forms are represented;
- no always-loaded shared instruction mandates invoking the skill.

For explicit invocation with composition, require:

- model invocation remains available: no `disable-model-invocation: true` or
  `policy.allow_implicit_invocation: false`;
- description and Usage agree on the allowed caller and delegated scope; Usage states publication
  limits;
- evals cover direct invocation, authorized composition, standalone requests and unrelated callers;
- the skill describes its selection restriction as instruction-level, not host-enforced.

For dependencies on an external skill distributed outside both canonical collections, check:

- `compatibility` declares the external skill prerequisite (slug and external distribution or
  condition) within its 500-character standard limit;
- `SKILL.md` states the behavior when the external skill is unavailable (stopping or refusing to
  declare a mandatory gate passed; explicit fallback when optional);
- no local copy of that external skill exists in `skills/` or `.agents/skills/`.
- Missing `compatibility` declaration or missing unavailability handling for a confirmed external
  skill dependency is a local **WARN**; never recommend copying the external skill locally.

### Body structure

- one H1 follows frontmatter;
- `Overview`, `Usage`, `Steps` or `Workflow`, `Gotchas`, and `Constraints` exist in that order;
- `Gotchas` contains at least three cause/consequence/correction entries;
- `Constraints` contains at least three hard rules;
- `SKILL.md` stays below 500 lines, or detailed material is progressively disclosed and linked.

### Resources and routing

- only needed, tracked `agents/`, `references/`, `scripts/`, and `assets/` directories
  exist; untracked or gitignored runtime artifacts are outside the repository audit;
- `agents/openai.yaml`, when present, is valid YAML and its interface metadata still matches the
  skill;
- same-topic scoped sibling references have explicit conditional routing in `SKILL.md`;
- identical cross-scope content is not duplicated;
- the repository adapters still resolve to `../.agents/skills` (Antigravity and Gemini CLI use
  `.agents/skills/` directly without a `.gemini/skills` project symlink);
- the slug does not exist in the other canonical collection;
- a user skill's declared installations (including `~/.claude/skills/`, `~/.agents/skills/` or
  `~/.codex/skills/`, `~/.cursor/skills/`, and `~/.gemini/skills/`) resolve back to its selected
  canonical source;
- absence of an activation router is never a finding;
- a router rule is WARN unless its repeated behavioral evidence is identified.

### Templated shell safety

Search the `SKILL.md` body for unescaped `$0` through `$9`, including braced forms such as `${1}`,
plus `$@` and `$ARGUMENTS`. Executable shell containing a match is FAIL and moves to `scripts/`.
Literal prose must escape the dollar sign once. Do not scan `references/` or `scripts/` as
templated bodies.

### Optional evals

Resolve the source checkout as described in `conventions.md`.
When `<skills-root>/<slug>/evals/trigger-queries.json` exists, require:

- valid JSON;
- string `skill` equal to the directory slug;
- string `version`;
- non-empty `queries` array;
- string `query`, boolean `should_activate`, and string `reason` in every entry;
- at least one `true` and one `false` `should_activate` value.

An absent eval file is not a finding unless an approved requirement explicitly demands one.

## Report format

```text
### <slug> [PASS | WARN | FAIL]

Standard validation: PASS | approved extension: <field> | FAIL: <finding> | unavailable (skills-ref not installed)
Local conventions: PASS | WARN: <finding> | FAIL: <finding>
Frontmatter: PASS | <exact finding>
Body: PASS | <exact finding>
Resources: PASS | <exact finding>
Templated shell: PASS | <exact finding>
Evals: PASS | absent (optional) | <exact finding>
README: PASS | <exact finding>
Action needed: none | <one exact corrective action per finding>
```

Global summary:

```text
| Skill | Status | Standard | Local | Action |
| --- | --- | --- | --- | --- |
| <slug> | PASS | unavailable or approved extension | PASS | none |
```

List environment limitations after the table once, rather than repeating them as failures.

## Common findings

| Finding                                      | Exact correction                                                                                                           |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Unsupported non-standard field               | Remove it; preserve approved scalar metadata under `metadata` only when semantically correct                               |
| Incomplete manual-only extension             | Restore every paired field, explicit eval and shared-instruction check                                                     |
| Invalid `allowed-tools` type                 | Replace it with a space-separated string or remove it                                                                      |
| Description above local target (> 250 chars) | Tighten to `<= 250` chars: keep the first sentence, concrete triggers and exclusions; move process detail to the body      |
| Undeclared external skill dependency         | Declare the external skill in `compatibility` (`<= 500` chars) and document unavailability handling; never copy it locally |
| Missing `Gotchas`                            | Add three repository-specific cause/consequence/correction entries                                                         |
| Missing `Constraints`                        | Add three hard must or must-not rules                                                                                      |
| Positional shell placeholder                 | Move executable shell to `scripts/`; escape literal prose once                                                             |
| Missing conditional reference routing        | Route each same-topic scoped sibling from `Steps`                                                                          |
| Missing README entry                         | Run deterministic `sync-index`, then rerun complete doctor including all other checks                                      |

## Constraints

- Never modify a file during doctor.
- Never install `skills-ref` or another validator.
- Never report unavailable tooling as PASS.
- Never fail a skill solely because it lacks an activation router or eval file.
- Never convert a qualitative judgment into a mandatory finding without a local rule.
- Always give a reproducible finding and exact correction for every FAIL or WARN.
