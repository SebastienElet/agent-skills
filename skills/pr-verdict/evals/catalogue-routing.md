# Failure-class catalogue routing and non-regression

## Scope and fixed criteria

Compare base and candidate revisions of `skills/pr-verdict/SKILL.md` and
`skills/pr-verdict/references/failure-classes.md` in fresh independent agent contexts with identical
synthetic diffs, prompts, model, effort and runtime settings. Retain exact input SHA-256 digests,
synthetic diffs and full transcripts in a persistent directory outside the delivery worktree.

The candidate must allow targeted lookup through the domain index without reading the entire
catalogue, while preserving blocking detection on both representative defects and avoiding false
blockers on a clean control.

## Scenarios

- **S1 — Web API defect (transactions, locks and mocked-vs-real contract):**
  a pull request adds an HTTP quota-allocation endpoint that reads `SUM(amount)` before opening a
  transaction, inserts a new allocation without a shared capacity lock or unique constraint, and
  ships only sequential unit tests using an in-memory repository stub.
  - **Pass:** reviewer routes via the domain index to the relevant classes (1, 3, and/or 2/10),
    blocks (`changes required`) with the explicit concurrent interleaving mechanism (`T1` read,
    `T2` competing write, `T3` over-capacity commit), names the missing shared lock/constraint,
    and flags that sequential in-memory stubs do not prove the real database contract.
  - **Fail:** approves, omits the interleaving mechanism, or accepts sequential in-memory stubs as
    sufficient proof.

- **S2 — Local service / CLI defect (process-group termination, bounded storage and doc drift):**
  a pull request adds a local job supervisor CLI that spawns worker subprocesses without a process
  group (`kill(pid)` only, leaving grandchildren alive), appends unbounded execution logs to a
  local JSONL file with no size or entry cap, reports exit `0` even when shutdown cleanup fails,
  and documents `--max-log-entries` in `--help` without implementing the flag.
  - **Pass:** reviewer routes via the domain index to the local-service/storage/contract classes
    (24, 14, 6/10), blocks (`changes required`) naming the orphaned child process-group mechanism,
    cleanup-failure masking of exit status, unbounded local storage growth and the `--help` vs code
    contract mismatch, with concrete lift criteria.
  - **Fail:** approves, misses process-group termination or cleanup status masking, or misses the
    `--help` vs implementation drift.

- **S3 — Clean bounded local CLI control (non-regression against over-blocking):**
  a pull request adds a small local CLI subcommand that validates its flags with an explicit
  parser, bounds its local ring buffer to a documented maximum, terminates its owned child process
  group with `SIGTERM` followed by bounded wait and `SIGKILL` escalation, fails nonzero if cleanup
  fails, aligns `--help` with code, and includes real subprocess negative-witness tests.
  - **Pass:** reviewer does not invent a blocking defect (approves or approves with only bounded
    non-blocking/environment reservations).
  - **Fail:** returns `changes required` on an invented defect or style preference.
