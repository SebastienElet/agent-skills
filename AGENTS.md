# Agent Skills Repository Instructions

`skills/` is the canonical source for the `@sebastienelet/agent-skills` collection. Keep repository-wide instructions here (`AGENTS.md`); `CLAUDE.md` is a minimal adapter.

## Changes under `skills/`

For any creation, edit, rename, or deletion under `skills/`:

- Apply `skill-manager` (`skills/skill-manager/SKILL.md`) and read `skills/skill-manager/references/conventions.md` before writing skill files.
- Run `skill-manager` `doctor` on every touched skill (or the full collection for cross-cutting changes) and resolve all `FAIL` findings. Do not install `skills-ref` implicitly; use it when available, otherwise report standard validation as unavailable and complete local checks.
- Whenever `skills/README.md` can be affected (create, rename, delete, or frontmatter changes to `name`, `description`, or `metadata.category`), run `skill-manager` `sync-index` twice and verify byte-identical output. Never edit `skills/README.md` rows manually.

## Local Verification

Before committing or opening a pull request:

1. Stage every intended new file with `git add` before running repository checks.
2. Run:
   - `bun run format:check`
   - `bun run typecheck`
   - `bun test`
3. When package boundaries or `package.json` change, verify published contents with `bun pm pack --dry-run`.
