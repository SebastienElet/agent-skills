# Failure classes

Use this catalogue as a targeted checklist when designing, implementing or verifying a change.
Read the domain index first, then inspect only the matching classes; reading this reference does
not invoke `pr-verdict`. Verdict rules live in [SKILL.md](../SKILL.md#verdict-policy).

For a design document, question what it authorizes someone to build; an unresolved failure path
becomes an implementation defect.

## Domain index

Select only the rows matching the diff, then inspect those classes.

| Domain or change surface                                                      | Classes                          |
| ----------------------------------------------------------------------------- | -------------------------------- |
| Local services, CLIs, subprocesses, signals and environment                   | 17, 18, 19, 20, 21, 24           |
| Transactions, locks, leases, retries and bounded storage                      | 1, 2, 3, 14, 24                  |
| Authorization, tenant scope, validation, paths and hostile output             | 4, 5, 8, 9, 11, 12, 16, 20       |
| Normative contracts, doc-vs-code drift, claims and data lifecycle             | 6, 7, 10, 13, 18, 22, 29, 30, 31 |
| Simulated tests vs real contracts, task graphs, CI selection and caches       | 1, 13, 14, 16, 19, 21, 28        |
| Performance, operational cost, rewritten instructions and dependency upgrades | 13, 15, 23                       |
| Schemas, migrations, references, collections and date/calendar rules          | 3, 25, 26, 27, 28, 30, 31, 32    |

## 1. Atomicity, locks and ordering

- **Broken when:** a read, count or precheck runs outside the transaction or without a shared lock
  (`sum <= capacity` races); a refusal happens after persisting a resource, consuming a
  non-reusable ID or calling an external system; or parallel tasks read files written by an
  unordered producer behind an unrelated lock.
- **Lift:** execute state-dependent reads, shared row/resource locks and writes in one atomic
  transaction proven by overlapping separate-connection real-store tests (not sequential mocks).
  Finish read-only refusals before irreversible effects with zero side effects. Define cross-store
  write order and durable recovery (classes 2, 24). In parallel task graphs, declare written
  outputs, order readers after producers and verify with the native plan and execution trace.

## 2. Retry idempotence, leases and locks

- **Broken when:** retry replays a stale write; transitions omit an expected version precondition;
  creation or upload lacks an idempotence/integrity contract; a UI form resubmits a consumed
  version; or a stale lease holder releases/finalizes a successor's active write or holds a store
  connection while waiting.
- **Lift:** re-enter read-decide-write or enforce scoped storage idempotency keys (defined
  lifetime, replay response, changed-content rule); verify expected versions on transitions and
  upload digests before reuse. Give locks/leases explicit owners, failure exits and expiry excluding
  active writes without holding connections during waits. Test concurrent retries, stale/missing
  versions, reassignment during slow writes and pool contention against the real store. Refresh or
  close UI forms after writes.

## 3. Invariant without a constraint or coordination

- **Broken when:** service code alone checks uniqueness or single-use consumption; a sequential ID,
  migration, versioned manifest or singleton pin/override collides with destination or open/draft
  PRs; a redefined `CHECK` drops parallel values; or a resync overwrites locally derived state or
  user choices.
- **Lift:** enforce uniqueness, ordering and single-use keys with non-null scoped storage
  constraints or serializing transactions proven by overlapping real-store tests (classes 1, 6).
  Compare new IDs, migrations, manifests and singleton overrides against fetched destination,
  open/draft PRs and remote branches in a disposable composed tree with native checks (class 21);
  never renumber applied migrations, and test `CHECK` migrations on fresh and existing stores.
  Preserve or recompute locally derived state on resync and test its survival.

## 4. Authorization as a side effect

- **Broken when:** access relies on incidental loader filtering or a permissive guard, a general
  parent permission substitutes for a dedicated action permission, or a proposer/preparer can
  approve or sign their own request.
- **Lift:** inventory touched routes/use cases (`route -> permission -> scope -> refusal test`)
  with explicit permission and scope (or documented public contract). Test minimally privileged
  subjects for missing, parent-only and out-of-scope refusals, observing failure when the check is
  removed. In two-step workflows, persist the first actor, refuse self-approval with a named error
  (and store constraint where possible) and settle the single-eligible-actor policy explicitly.

## 5. Tenant and caller scope

- **Broken when:** a client-supplied tenant/org/account ID overrides authenticated scope, a global
  lookup accepts a foreign entity, or a global unique index blocks identical keys across tenants.
- **Lift:** derive scope solely from authentication or reject mismatches with a dedicated test.
  Resolve every referenced entity in caller scope and refuse missing, inactive and foreign items
  without leaking foreign data. Scope uniqueness indexes per tenant and test identical keys across
  two tenants.

## 6. Error and external contract

- **Broken when:** returned status or business codes contradict normative external contracts
  (API/CLI specs, `--help`, ADRs in force, executable examples), a new refusal breaks a versioned
  API, an unmapped rejection escapes as a generic error, or adapters parse free-form error text or
  misclassify unknown technical errors.
- **Lift:** align normative contracts and code and assert the mapping in CI; remove redundant
  mirror prose paraphrasing code/config/`--help` instead of updating it. Preserve versioned
  contracts, add a new version or obtain an owner-approved amendment. Use a total typed error table
  and match structured driver codes at the adapter boundary (including commit-time failures),
  proving rollback, exact status/code and technical-error fallback against the real store.

## 7. Deferred functionality

- **Broken when:** a required regulatory or business control is silently omitted.
- **Lift:** declare what is missing, why deferral is acceptable now and its lift condition in code
  and PR. Silence is the defect; a stated deferral with a named lift condition does not break this
  class.

## 8. Parsing versus silent coercion

- **Broken when:** fallback logic (`input.mode === "strict" ? "strict" : "lenient"`) coerces
  typos or nulls to defaults, invalid values enter a workflow, ambiguous multi-source lookups pick
  the first match, or shared allocations fail to conserve totals.
- **Lift:** validate external values with an explicit schema/parser and reject invalid or
  out-of-domain inputs diagnostically. Validate drafts on transition into finalization, keep
  ambiguity explicit and conserve totals in shared allocations through the owning boundary.

## 9. Upstream control as a trust boundary

- **Broken when:** an upstream allowlist, index, internal view or client checksum substitutes for
  validation or confinement at the consuming boundary.
- **Lift:** enforce validation and confinement independently at consumption. For files/artifacts,
  verify real binary signatures/structure (or explicit text decoding), compute digests from
  received bytes and verify retrieved bytes before release, testing disguised, valid, tampered and
  absent payloads.

## 10. Claim stronger than mechanism

- **Broken when:** wording overstates what a mechanism delivers; a guarantee attributed to a store,
  trigger, permission or OS layer is guarded only in app code or mocked tests; displayed labels or
  help text contradict real queries/refusals; or refactors leave stale normative claims or untracked
  dead code.
- **Lift:** narrow claims or prove them at the claimed layer by bypassing upper layers (e.g. direct
  store calls). Search the integrated tree before changing factual assertions or gap tables, update
  normative contracts, remove redundant mirror paraphrases instead of syncing them and reconcile
  conflicting open PRs (class 3). Trace UI labels, amounts and help restrictions to real queries
  and refusals; remove or explicitly track dead symbols.

## 11. Hostile input in normalization and redaction

- **Broken when:** an ad hoc regex (e.g. `[^/@]*@`) misparses URLs, paths or credentials, turns a
  query/fragment into authority, leaks secrets, aliases malformed/foreign endpoints to trusted
  ones, misses case-variant private files, or rejects equivalent Git remote forms.
- **Lift:** use a real parser or grammar-aware authority analysis with an executed hostile-input
  table (multiple `@`, `@` in query/fragment, backslashes, control chars, newlines, bidi controls,
  encoded delimiters, malformed inputs). For Git remotes (`[user@]host:path` and URLs), normalize
  optional SCP user, default SSH port `22`, case-insensitive DNS host (e.g. `git.example.com`),
  provider-defined path casing and final `.git`/trailing slash while distinguishing/rejecting
  non-default ports, foreign hosts and local paths; cover case-variant private files (`.ENV`,
  `ID_RSA`, `backup.P12`). Class 12 covers output surfaces.

## 12. Complete display-output coverage

- **Broken when:** only the main error or one stream is sanitized while credentials, untrusted
  metadata or terminal controls leak through stdout, stderr, logs or another report field.
- **Lift:** inventory every display output and report field, test hostile values across success and
  failure paths, keep raw values for internal logic and list excluded internal-only fields.

## 13. Unchanged public contract without exported comparison

- **Broken when:** source types, shared schemas or passing fixtures stand in for comparing the
  exported public schema, RPC/API or CLI contract, hiding dropped descriptions or metadata.
- **Lift:** run the public export command on base and head with pinned dependencies and recorded
  environment and compare raw bytes including descriptions and metadata. Restore equality or
  declare the change; otherwise record `unproven` with the exact gap.

## 14. Selection accounting, bounded storage and verification caches

- **Broken when:** candidates disappear silently, a missing target yields an empty pass,
  eligibility/routing breaks its contract, omitted task inputs (manifests, lockfiles, configs,
  test-read docs) let a required job pass with zero tasks, `&&` masks planner failures, an API list
  or local storage (queue, cache, log, buffer) grows unboundedly or scans full tables, or a failed
  or interrupted run publishes a cache success entry.
- **Lift:** observe `input = retained + diagnosed rejections`, validate targets before filtering
  and keep ambiguity explicit. Hash all runtime-read manifests, lockfiles, tool configs, generated
  files and test-read docs (carrying over removed files' roles), inspect native plans/hashes,
  refuse malformed/empty plans and report cache reuse separately from execution (classes 1, 21).
  Bound API lists and local storage with documented default/max limits, stable unique ordering,
  bounded queries/eviction, read-only reads and no sensitive URL filters (classes 4, 5, 11).
  Publish verification cache entries atomically only after full success; test failure, interruption
  and cross-worktree execution.

## 15. Performance, operational cost or rewritten instructions without comparison

- **Broken when:** shorter wording, passing functional tests or single samples substitute for
  base/head comparison, or an unannounced frequent-route cost (deeper clones, broader cache keys or
  inputs, reduced parallelism, extra installs/network calls) lands without measurement or
  justification.
- **Lift:** compare base and head on fixed pre-declared criteria, exact revisions/inputs, pinned
  dependencies, recorded environment and identical workloads or fresh-context violating/safe
  scenarios ([performance evidence](performance-evidence.md)). Resolve config anchors/inheritance
  to exact affected routes and narrow rare-route settings instead of penalizing frequent routes.
  Keep inconclusive results `unproven` and remove or bound optional claims (class 13).

## 16. A control trusts configuration from the PR it checks

- **Broken when:** a PR weakens its own scanner, linter, role guard or CI workflow and uses that
  run as proof, a history check inspects only `HEAD^..HEAD`, or a new blocking control rolls out
  without open-PR trials.
- **Lift:** enforce using trusted base/external configuration and independent role contracts;
  review evaluator/workflow edits against prior trusted policy. Trial new blocking checks against
  target merged with relevant open/draft PRs, scan full merge-base-to-head/pushed history and test
  CI scripts behaviorally on synthetic repositories rather than YAML assertions.

## 17. An installed tool is assumed usable

- **Broken when:** path existence, byte checks or non-owner execute bits hide a corrupt,
  wrong-architecture or non-owner-executable (`0o100`) binary, a failing probe aborts replacement,
  or setup reinstalls an already usable pinned binary.
- **Lift:** probe the exact installed executable (not PATH) for owner execute permission, host
  architecture and expected version. Repair missing/corrupt/failing binaries without letting the
  probe abort replacement; skip setup silently when usable and test failure, repair and offline
  replay.

## 18. A component is removed without retiring its footprint

- **Broken when:** normative contracts (ADRs, API/CLI specs, `--help`, executable examples), config
  or install/upgrade/runtime commands still point to the retired component, or cleanup stops
  recognizing previously installed hooks, links or artifacts.
- **Lift:** search old names/paths across normative contracts, config, ignore rules and
  install/upgrade/runtime commands; update active normative refs, label historical records and
  remove redundant mirror paraphrases instead of rewriting them. Keep owned legacy entries in
  cleanup inventories and test cleanup on existing installations without touching foreign entries.

## 19. An inconclusive probe authorizes a decision

- **Broken when:** an error, timeout, unchecked child exit, partial page or masked shell status
  falls through to exit `0` or `ok: true` and authorizes an action.
- **Lift:** fail closed on errors, timeouts, unchecked exits and incomplete results with an
  explicit `inconclusive` diagnostic distinct from confirmed failure and legitimate empty results.
  Verify postconditions, fetch all pages and exercise failure, timeout, empty and access-scope
  cases.

## 20. A filesystem path follows an unvalidated symlink

- **Broken when:** a link-following check (`is_file()`) accepts a symlink as regular, a symlinked
  ancestor escapes the root, a path is replaced between check and reopen, or rename overwrites an
  allowed symlink.
- **Lift:** inspect leaf and ancestors without following links (`lstat` or tree modes) or verify
  canonical root containment, then consume the validated handle without reopening the raw path.
  Update the validated target to preserve allowed symlinks on save; test leaf/ancestor/outside/
  dangling links, replacement races and link-preserving saves.

## 21. The execution environment is assumed

- **Broken when:** hard-coded refs (`origin/main`), ambient cwd/branch inference, late target-flag
  parsing (`-C`, `--cd`), inherited flags, UTC-only assumptions, top-level dependency imports in
  dependency-free CI jobs, transpiling runners masking type errors, or untested artifacts/images
  fail outside the author's shell.
- **Lift:** pass targets explicitly and parse target flags before other work regardless of
  position, testing across cwds/branches. Make Git base fallbacks explicit (erroring on an explicit
  missing base), resolve repo roots via Git and preserve declared settings (offline, proxy,
  registry). Test non-UTC timezones, actual CI commit SHAs, executable bits, dependency-free runs
  (e.g. `git archive`), separate project typecheck (tests included), declared local gates, built
  artifacts/started images and pre-production trials for widened quotas/types/origins (classes 3,
  13).

## 22. Personal data outlives its declared lifecycle

- **Broken when:** idempotency payloads, caches, logs or queues persist personal data without a
  retention/erasure path, handwritten lists miss new references, or reads/aggregates keep unused or
  anonymized personal fields contrary to contract.
- **Lift:** inventory personal fields before persistence, redact unnecessary values and assert
  stored bytes directly with a failing witness when redaction is removed. Reconcile export and
  erasure against the integrated schema and all storage paths, testing uncovered references and
  anonymized views; escalate undecided retention policies (class 6).

## 23. A dependency upgrade bypasses a compatibility restriction

- **Broken when:** an upgrade violates a recorded restriction, drops a version-bound patch, pulls
  an unapproved prerelease/branch build, silently downgrades a transitive package via overrides, or
  breaks frozen image builds or startup migrations while unit tests pass.
- **Lift:** verify recorded rationale, upstream docs, patches and effective lockfile resolutions
  rebuilt via the package manager (never hand-merged); require explicit approval for
  prereleases/branch builds. Build and start affected images/services with copied manifests, frozen
  lockfiles, startup migrations and health probes; pin images by digest and report exercised
  platforms.

## 24. Process supervision, cleanup and cross-store recovery

- **Broken when:** a second signal interrupts cleanup, a termination-resistant child survives, a
  wait is unbounded, cleanup failure still yields exit `0` or a success receipt, exit `0` hides
  subprocess errors or truncated output, or a cross-store write reports completion before durable
  finalization and recovery.
- **Lift:** save exit status before cleanup, prevent reentrant exit and keep handled signals
  ignored until cleanup completes. Bound waits, escalate termination across owned process groups
  (`SIGTERM`, bounded wait, `SIGKILL`) and verify the whole group exits even if the direct child
  exits first. Make cleanup failure fail exit `0` without masking an earlier nonzero status (while
  still releasing locks), delay success receipts until cleanup succeeds and check subprocess errors
  and truncated output even on exit `0`. Test repeated signals, termination-resistant children,
  unresponsive workers, truncated output and cleanup failures offline; disclose uncatchable-kill
  and detached-descendant limits. For cross-store writes, test abandonment before finalization,
  idempotent replay or safe compensation preserving externally referenced objects.

## 25. A reference is checked for existence only

- **Broken when:** "must exist" accepts rejected, withdrawn, expired, provisional, open or
  wrong-scope references; reopening a referenced source corrupts dependents; or compliance checks
  report missing, unknown or undated items as "nothing to report".
- **Lift:** validate every required attribute (status, scope, period, owner, provenance, closure,
  cycle) with distinct refusal codes and discriminating tests; enforce preconditions at the
  producing step and guard reverse transitions atomically against concurrent associations (class
  27). Enumerate required compliance evidence kinds so missing, unknown and undated items stay
  distinct from verified compliance unless a rule explicitly makes null expiry unlimited.

## 26. A compound period is applied out of the rule's order

- **Broken when:** successive calendar periods are summed instead of chained, shifting end-of-month
  clamping (e.g. Jan 31 + 1 month + 2 months gives Apr 28, whereas + 3 months gives Apr 30).
- **Lift:** chain steps in the rule's order, cite the source rule beside the code and test start
  days 28–31 across short months and leap/non-leap years with text-derived expectations.

## 27. A schema change leaves existing rows and routines behind

- **Broken when:** a new nullable column stays null on old rows and three-valued predicates
  (`kind <> 'CLOSING'`) exclude them, a new `RESTRICT` foreign key breaks deletion routines, or
  incompatible historical data is deleted arbitrarily.
- **Lift:** backfill or handle nulls explicitly and test rows created without the column. Update
  and test every schema-walking routine (purge, archive, export, erasure, seed) with dependent rows
  and authorized deletion order. Handle incompatible historical data via owner-validated migration
  or diagnostic refusal before modification.

## 28. Tests silently expire with the machine clock

- **Broken when:** tests rely on hardcoded future dates, call `new Date()`/`Date.now()` outside an
  injected clock, or leave fake timers or mounted consumers leaking across tests.
- **Lift:** inject or freeze time in the system under test, derive relative fixtures from that
  clock and test boundaries across multiple controlled dates (past old fixtures) and explicit
  timezones when midnight matters. In `finally`, unmount consumers, drain pending fake timer work,
  clear remaining timers and restore real timers across every matching teardown; replay repeatedly
  and in randomized order without retries.

## 29. Append-only storage remains mutable or blocks authorized erasure

- **Broken when:** immutability exists only in application code, a version collection is missed,
  row triggers leave `TRUNCATE` open, an ordinary-role flag bypasses protection, protections block
  contract-required erasure, or historical reads fall back to latest versions.
- **Lift:** test raw `UPDATE`, `DELETE` and `TRUNCATE` separately under the protected role for
  every immutable collection, specify one-time transitions and qualify administrator scope. Prove
  authorized purge/erasure works without ordinary-role bypass and settle undecided hold/erasure
  policies (class 22). Persist exact deposited versions, verify sealing before finalization and
  refuse missing or corrupted versions without latest-version fallback.

## 30. A derived concept omits a producer or historical input

- **Broken when:** only the new path updates derived state, imports or periodic jobs leave state
  stale or duplicate effects, allocations hit an arbitrary row, or preconditions require objects
  that admitted historical data never had.
- **Lift:** inventory all producers and consumers (imports, jobs, opening data, parallel paths) in
  the PR with their connection, migration or contract-backed exclusion. Converge invariant-sharing
  writes atomically preserving origin/target identity, and test every source, idempotent import
  replay and admitted historical data without fabricating new-workflow objects.

## 31. Collection replacement loses identity or signs unrelated metadata

- **Broken when:** delete-and-reinsert changes IDs of unchanged rows, composite UI keys collide on
  nullable fields, signatures hash display order/defaults/timestamps and break approval, or
  concurrent renames race with first-use freezing.
- **Lift:** diff collection updates in one transaction by stable identity key (retaining unchanged
  IDs, handling duplicates and referenced removals explicitly) and use stable unique UI keys. Sign
  only canonical content fields so unsigned edits keep approval while signed edits invalidate it.
  Coordinate first-use freezing with concurrent renames and test overlap and unchanged replay.

## 32. A dated rule loses its reference date, boundary, exception or counting mode

- **Broken when:** an effective date replaces a required notification or approval date, attribution
  uses period end instead of approval, caps or waivers are dropped, counting modes diverge, date
  ordering is unenforced, or an optional expiry silently bypasses a mandated duration.
- **Lift:** cite the authoritative source version and status, enforce date ordering (`end >= start`)
  across API, domain and store layers and derive mandatory expiries rather than accepting silent
  nulls. Write source-derived tests for before/equal/after boundaries, conflicting attribution
  dates, caps, waivers and every counting mode (classes 25, 26, 28); escalate material ambiguity.
