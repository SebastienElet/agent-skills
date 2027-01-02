# Create a Skill

## Inputs

Gather before writing:

- one-sentence purpose;
- concrete explicit and implicit triggers;
- inputs, outputs, and hard constraints;
- local category: `dev`, `support`, `product`, or `ops`;
- required `agents/`, `references/`, `scripts/`, or `assets/` resources;
- scopes whose behavior genuinely differs.

Ask one question at a time when an unknown answer changes behavior. Do not invent domain rules.

## Procedure

1. Read `conventions.md` completely.
2. Normalize the requested slug and verify it is 1–64 lowercase letters, digits, or hyphens, with
   no leading, trailing, or consecutive hyphen.
3. Select `<skills-root>` from the requested scope and confirm the slug exists in neither canonical
   collection. Never overwrite it.
4. Create `<skills-root>/<slug>/` and only the resource directories established by the inputs:
   `agents/`, `references/`, `scripts/`, or `assets/`. Put maintenance scenarios and campaigns
   under the separate evaluation root declared in `conventions.md`.
5. Write `SKILL.md` from the minimal template below.
6. Add optional frontmatter fields only when they have a real valid value.
7. Put executable shell with positional argument placeholders in `scripts/`, never in `SKILL.md`.
8. Route scoped sibling references from `## Steps` when behavior differs by scope.
9. Keep the source separate from installation. Use the consuming project’s declared package
   version, skill selection and native deployment mechanism for requested agents. Do not install
   globally, add every skill to every host, or overwrite an existing destination implicitly.
10. Run `sync-index` twice and verify the second run is byte-identical.
11. Validate standard rules with `skills-ref` when available, run complete local doctor including
    the index check, and validate any eval JSON and required scenarios. Report all failures.

## Minimal template

```markdown
---
name: <slug>
description: >
  <What it handles>. Use when <explicit or implicit triggers>. Excludes <adjacent non-triggers>.
metadata:
  category: dev | support | product | ops
---

# <Title>

## Overview

<Purpose, boundary, and core principle in two to four sentences.>

## Usage

<Invocation syntax and at least one realistic example.>

## Steps

1. <First complete action.>
2. <Second complete action.>
3. <Verification action.>

## Gotchas

- **<Specific cause>** — <consequence and correction>.
- **<Specific cause>** — <consequence and correction>.
- **<Specific cause>** — <consequence and correction>.

## Constraints

- <Hard must or must-not rule.>
- <Hard must or must-not rule.>
- <Hard must or must-not rule.>
```

Keep `description` at or below 250 characters (standard limit 1024). Optional `license`,
`compatibility`, and `allowed-tools` fields go before `metadata` and are omitted unless established.
When the skill depends on an external skill distributed outside the collection, declare it in
`compatibility` (`<= 500` chars) and document unavailability handling in the body rather than
copying it locally. `allowed-tools` is experimental and must be a space-separated string.

## Validation

If `skills-ref` (or another installed `agentskills.io`-conformant validator) is available:

```bash
skills-ref validate ./<skills-root>/<slug>
```

Otherwise report standard validation unavailable and continue doctor. Creation is complete only
when doctor passes, eval JSON passes when present, the skill is indexed, and a second `sync-index`
run changes no byte.

## Constraints

- Never overwrite an existing skill.
- Never create `rules/` or an unused resource directory.
- Never emit an empty optional frontmatter field.
- Never install validation tooling implicitly.
- Never add an activation router without repeated behavioral evidence.
- Always run doctor and deterministic `sync-index` before completion.
