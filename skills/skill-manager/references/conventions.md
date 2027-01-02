# Skill Conventions

This file is the source of truth for skills under `skills/` and `.agents/skills/`. It
separates the agentskills.io standard from this repository's stricter local quality, scope, and
indexing rules.

## 1. Progressive disclosure

Skills expose three levels of context:

1. Frontmatter `name` and `description`, always available for discovery.
2. `SKILL.md`, loaded when the skill activates and kept below 500 lines.
3. `references/`, `scripts/`, and `assets/`, loaded or executed only when needed.

Keep core procedure and routing in `SKILL.md`. Move detailed variants, large tables, reusable
commands, fixtures, and assets to the appropriate resource directory.

## 2. Standard frontmatter

The agentskills.io standard allows exactly six top-level fields:

```yaml
---
name: example-skill
description: >
  Handle a specific reusable workflow. Use when its concrete trigger or implicit case occurs,
  even if unnamed. Excludes unrelated adjacent work.
license: MIT
compatibility: Requires a POSIX shell.
allowed-tools: Read Grep
metadata:
  category: ops
  version: "1.0"
---
```

Only `name` and `description` are required by the standard. This repository additionally requires
`metadata.category` for its index.

### Field constraints

| Field           | Type   | Constraint                                                                                                                  |
| --------------- | ------ | --------------------------------------------------------------------------------------------------------------------------- |
| `name`          | string | 1–64 lowercase ASCII letters, digits, and hyphens; no leading, trailing, or consecutive hyphen; equals the parent directory |
| `description`   | string | non-empty, at most 1024 characters (standard); local target at most 250 characters                                          |
| `license`       | string | optional license name or reference                                                                                          |
| `compatibility` | string | optional, non-empty when present, at most 500 characters; also declares external skill prerequisites                        |
| `allowed-tools` | string | optional space-separated pre-approved tools; experimental support varies by host                                            |
| `metadata`      | map    | optional string keys to string values; quote version-like values                                                            |

Fields such as `disable-model-invocation`, `user-invocable`, `paths`, `argument-hint`, `model`,
`context`, `hooks`, and top-level `category` are host-specific or non-standard. Remove them unless
the skill intentionally abandons portability, which requires explicit user approval and a revised
local convention.

Do not move an unknown field under `metadata` automatically. Preserve it there only when its meaning
is scalar metadata, its value is a string, and the user approves the semantic change.

### Manual-only invocation exception

`disable-model-invocation: true` is the sole approved top-level host extension. Use it only after
the user explicitly chooses manual activation for a skill, and pair it with an
`agents/openai.yaml` file setting `policy.allow_implicit_invocation: false`. Claude Code, Cursor,
and Antigravity consume the frontmatter field (Antigravity omits the skill from automatic model
discovery while keeping explicit invocation); Codex consumes the paired product metadata. Gemini CLI
gates skill activation through interactive confirmation and `/skills disable` rather than relying on
frontmatter suppression alone, so the explicit-invocation prose contract in `description` remains
mandatory. The skill description must permit only explicit `$<slug>` or `/<slug>` invocation, and
every true activation eval must use one of those two forms. This exception intentionally targets the
supported hosts (Claude Code, Codex, Cursor, and Antigravity / Gemini CLI) rather than arbitrary
Agent Skills implementations; no other non-standard top-level field is allowed.

### Explicit invocation with composition

When a skill must also be invoked by another authorized workflow, keep model invocation available:
omit `disable-model-invocation` and any `policy.allow_implicit_invocation: false` setting. Name the
allowed caller and delegated scope in the description and Usage; state phase and side-effect
limits in Usage. This is an instruction-level selection contract,
not a host-enforced manual-only guarantee; prose cannot override a host's invocation refusal.
Keep direct-invocation positives, add composition positives and unrelated-workflow negatives, and
retain standalone natural-language negatives. For `pr-verdict`, only an authorized `pr-fix` may
compose it; that permission does not authorize publication or ticket creation.

### Description format

Descriptions determine discovery. Put the distinguishing case in the first sentence and use this
concise local pattern:

```text
<What it handles>. Use when <explicit or implicit triggers>. Excludes <adjacent non-triggers>.
```

Keep `description` at or below **250 characters** (local target; the standard ceiling remains 1024
characters). Host skill listings truncate longer entries — for example, Claude Code `/skills`
(v2.1.86+) truncates descriptions at 250 characters — and verbose descriptions pressure the global
listing budget (~1% of context). Exceeding 250 characters up to 1024 is a local WARN, not a
standard FAIL; exceeding 1024 characters is a standard FAIL. Fold implicit triggers concisely into
`Use when` (for example `, even if unnamed`) instead of verbose filler such as `Make sure to use
this skill whenever ...`. Avoid generic descriptions, passive labels, and appended trigger keyword
dumps; move process detail to the body.

For a manual-only skill, keep the same 250-character target with:

```text
<What it handles>. Use only on explicit `$<slug>` or `/<slug>`; never select implicitly for <cases>.
```

For explicit invocation with composition, name the authorized caller in `Use only` and retain the
exclusion of standalone natural-language requests, staying within 250 characters.

## 3. Canonical collections and adapters

Select exactly one canonical collection before operating:

| Scope     | Canonical source  | Purpose                                                        |
| --------- | ----------------- | -------------------------------------------------------------- |
| `user`    | `skills/`         | Reusable capabilities selected for agent user directories      |
| `project` | `.agents/skills/` | Skills relevant only while working in this repository checkout |

Resolve the canonical source from an explicit path or the target project’s declared source.
The paths in this table describe this collection; do not impose them on other repositories.
An installed package is a consumption artifact, not an editable checkout.

An existing slug in exactly one collection selects its scope. An explicit scope overrides the
default. New skills and collection-wide operations default to `user`. In the procedures below,
`<skills-root>` means the selected canonical source.

Every skill physically lives at:

```text
<skills-root>/<slug>/
  SKILL.md
  agents/       optional product-specific machine metadata
  references/   optional detailed guidance
  scripts/      optional executable reusable logic
  assets/       optional output resources
  evals/        optional source-only evaluation scenarios and fixtures
```

In this collection, maintain reusable evaluations under `skills/<slug>/evals/` in the source
checkout. The package omits these directories. Keep operational references, scripts and assets
with the skill and project its directory from the installed package. For another collection,
verify its evaluation and distribution paths in its documentation.

Do not create a local `rules/` directory. Add only tracked resource directories the skill actually
needs; ignore untracked or gitignored runtime artifacts during repository audits.

Project skills are exposed through `.agents/skills/` and relative repository adapters:

| Consumer                             | Project path      | Repository state               |
| ------------------------------------ | ----------------- | ------------------------------ |
| Codex, Antigravity, Gemini CLI, etc. | `.agents/skills/` | project canonical directory    |
| Claude Code                          | `.claude/skills`  | symlink to `../.agents/skills` |
| Cursor                               | `.cursor/skills`  | symlink to `../.agents/skills` |
| Codex compatibility adapter          | `.codex/skills`   | symlink to `../.agents/skills` |

Antigravity and Gemini CLI discover project skills directly from `.agents/skills/`, so no
`.gemini/skills` project symlink is needed (keeping `.agents/skills/` canonical avoids duplicate
discovery).

User skills are selected from an exact installed package version and projected individually into the
chosen agent’s user skill directory by the consumer:

| Host                     | User discovery directory                  |
| ------------------------ | ----------------------------------------- |
| Claude Code              | `~/.claude/skills/`                       |
| Codex                    | `~/.agents/skills/` or `~/.codex/skills/` |
| Cursor                   | `~/.cursor/skills/`                       |
| Antigravity / Gemini CLI | `~/.gemini/skills/`                       |

Never point a project adapter at `skills/`, place one slug in both collections, or edit through a
deployed destination.

### External skill dependencies

When a skill invokes, delegates to, or requires a skill distributed in another package outside both
canonical collections (`skills/` and `.agents/skills/`):

- **Declare it in `compatibility`** (within the 500-character standard limit), naming the external
  skill slug, its external package or distribution when known, and whether the requirement is
  unconditional or conditional (for example: `Requires external skill <slug> when <condition>.`).
- **Define unavailability behavior in `SKILL.md`**: if the external skill is a mandatory gate or
  verification check, stop or refuse to declare that gate passed and report the unmet prerequisite
  rather than silently skipping it; if optional or conditional, state the explicit fallback or
  scope limit.
- **Never duplicate it locally**: consumers acquire an external companion from its own declared,
  versioned distribution. Never copy it into `skills/` or `.agents/skills/` or depend on a
  neighboring checkout.

## 4. Reference segmentation

Split reference files by scope only when behavior differs materially between packages or
applications. Use `<topic>-<scope>.md`, for example `integration-api.md` and
`integration-worker.md`. Keep identical rules in one shared reference.

When scoped siblings exist, route them explicitly from `SKILL.md`:

```markdown
1. Identify the target.
2. For `services/api/**`, read `references/integration-api.md`.
3. For `services/worker/**`, read `references/integration-worker.md`.
4. Follow the selected procedure.
```

A two-word filename without a same-topic sibling is an ordinary reference, not a scoped file.

## 5. Local body convention

The agentskills.io standard does not prescribe body sections. This repository requires these in
order:

1. Frontmatter
2. One H1 title
3. `## Overview`
4. `## Usage`
5. `## Steps` or `## Workflow`
6. `## Gotchas`
7. `## Constraints`

`## References` and examples are optional. `Gotchas` and `Constraints` each need at least three
concrete entries. This is a local quality barrier, not a portability claim.

## 6. Writing principles

- Explain non-obvious reasons inside a skill, where the procedure loads on demand.
- Prefer one default and state when an alternative applies.
- Write numbered actions instead of abstract declarations.
- Keep one job per skill.
- Show one strong neutral example instead of several organization-specific variants.
- Front-load search terms in the description and overview.
- Put repeated or deterministic executable logic in `scripts/`.
- Write all skill and reference content in English.
- Keep reusable skill guidance generic: no PR or issue references (`#N`) or repository anecdotes; use abstract examples.

## 7. Positional shell placeholders

Some hosts template a `SKILL.md` body as a slash command before an agent reads it. Literal shell
tokens such as `$0` through `$9`, `$@`, and `$ARGUMENTS` can therefore be replaced by invocation
arguments. The rewritten command may still run and silently produce the wrong result.

Apply these rules:

- Put executable shell containing positional argument placeholders in `scripts/`.
- Let `SKILL.md` invoke the script without reproducing its internals.
- Escape a literal token in explanatory prose with one backslash immediately before the dollar
  sign.
- Do not double the backslash.
- References and scripts are read as files and are not body-templated.
- Treat named host substitutions as host-specific unless the standard adopts them.

Doctor searches `SKILL.md` bodies for unescaped positional placeholders. A match is a local FAIL
unless it is proven non-executable prose and correctly escaped.

## 8. Gotchas

Every skill lists at least three repository-specific failure modes. Each entry names the cause, its
consequence, and the correction. Avoid generic advice that a capable agent already knows.

```markdown
## Gotchas

- **Editing an adapter** — parallel copies diverge. Edit the selected canonical collection only.
- **Skipping a failed probe** — the audit becomes a false PASS. Report the unavailable check.
- **Using a vague trigger** — the skill never loads. Name the concrete situation first.
```

## 9. Activation routing

The description is the default router. An absent external router rule is never a doctor or
cross-check finding.

Add a router rule only when identical realistic prompts, run at least three times without the rule,
reproduce a missed or wrong activation. Preserve the prompts and results, add the smallest
relational rule that distinguishes sibling skills, then rerun the same prompts. A rule that exists
only to prevent a broken skill from activating is evidence that the skill should be removed.

## 10. Evals

Critical skills may store `<skills-root>/<slug>/evals/trigger-queries.json` in the source checkout. When present, doctor requires:

- `skill`: string equal to the directory slug;
- `version`: string;
- `queries`: non-empty array;
- every query has string `query`, boolean `should_activate`, and string `reason`;
- at least one positive and one negative case.

Use the qualified public interface of `agent-experiments` when available. Scenario files alone
provide inputs for evaluation. Retain campaign journals, reports and snapshots as PR or campaign
artifacts with their source revision, exact input provenance and fingerprints. Preserve those
bindings when relocating evidence. Inspect the native package and a disposable installed
projection when changing this distribution boundary.

## 11. README index

`<skills-root>/README.md` is derived from `name`, folded `description`, and `metadata.category`.
Never edit table rows manually. Run `sync-index` after create, fix, rename, or delete, and require a
second run to produce byte-identical output.

Categories are local indexing metadata:

| Category  | Scope                                                  |
| --------- | ------------------------------------------------------ |
| `dev`     | development workflow, tests, review, architecture      |
| `support` | customer or user support workflows                     |
| `product` | product and feature planning                           |
| `ops`     | tools, configuration, infrastructure, agent management |

## 12. Validation checklist

When `skills-ref` (or another installed `agentskills.io`-conformant validator) exists, run:

```bash
skills-ref validate ./<skills-root>/<slug>
```

When absent, report `Standard validation: unavailable (skills-ref not installed)`, continue local
checks, and never claim standard validation succeeded. Do not install validation tooling implicitly.

Keep the three diagnostic layers distinct:

- **Standard FAIL**: violates the `agentskills.io` specification (`name`, `description` missing/empty
  or `> 1024` chars, invalid field types, `compatibility > 500` chars, or unapproved top-level
  frontmatter fields).
- **Approved extension**: `disable-model-invocation: true` when it is the only extra top-level
  field and all paired local checks pass (preserve any validator diagnostic beside the
  approved-extension status).
- **Local rules**: mandatory repository conventions (category, section order, gotchas/constraints
  counts, templated shell safety, duplicate scope, index integrity) are local FAIL; host-budget and
  qualitative targets (such as `description` between 251 and 1024 chars, weak description wording,
  or undeclared external skill prerequisites) are local WARN.

Before declaring a skill clean, verify:

- standard field names, types, and limits (`description <= 1024`, `compatibility <= 500`);
- local category and directory-name match;
- description pattern and local length target (`<= 250` characters);
- external skill dependencies declared in `compatibility` with explicit unavailability handling;
- required sections in order;
- at least three gotchas and constraints;
- fewer than 500 `SKILL.md` lines or appropriate progressive disclosure;
- no executable positional placeholders in the body;
- valid eval JSON when present;
- README membership and deterministic regeneration;
- a slug does not exist in both canonical collections;
- project adapter symlinks still point to `../.agents/skills`;
- user installations resolve to the selected canonical source for every declared target host
  (Claude Code, Codex, Cursor, Antigravity / Gemini CLI);
- no unapproved activation router rule.
