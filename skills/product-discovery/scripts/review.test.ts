import { afterEach, expect, test } from "bun:test";
import {
  chmodSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  applyDecisionMutation,
  mutateFile,
  review,
  reviewDetailed,
  RevisionConflictError,
  revisionOf,
} from "./review.ts";

const tempDirs: string[] = [];

afterEach(() => {
  while (tempDirs.length > 0) {
    rmSync(tempDirs.pop()!, { force: true, recursive: true });
  }
});

function makeTempLedger(content: string): string {
  const dir = mkdtempSync(join(tmpdir(), "product-discovery-test-"));
  tempDirs.push(dir);
  const file = join(dir, "inbox.md");
  writeFileSync(file, content, { mode: 0o600 });
  chmodSync(file, 0o600);
  return file;
}

function ledger(rows: string[]) {
  return [
    "| ID | Project | State | Depends on | Subject |",
    "| --- | --- | --- | --- | --- |",
    ...rows.map((row) => "| " + row + " | Example |"),
    "",
    "## Notes",
    ...rows.map((row) => "### " + row.split("|")[0] + "\nEvidence"),
  ].join("\n");
}

test("shares a fact across incoming requests without inventing a choice", () => {
  const input = [
    "# Inbox",
    "",
    "## Suivi",
    "| ID | Projet | État | Dépend de | Sujet |",
    "| --- | --- | --- | --- | --- |",
    "| Q001 | Atlas | reçue | F001 | Search |",
    "| Q002 | Atlas | reçue | F001 | Suggestions |",
    "| F001 | Atlas | à vérifier | — | Existing scope |",
    "",
    "## Notes",
  ].join("\r\n");
  const result = review(input);
  expect(result.facts).toEqual({ F001: ["Q001", "Q002"] });
  expect(result.decisions).toEqual([]);
  expect(result.toDraft).toEqual([]);
});

test("distinguishes a decisive choice from shared, conditional and premature ones", () => {
  const rows = [
    "Q001|A|gap|D001",
    "Q002|A|gap|D001,F001",
    "Q003|A|gap|D001,D002",
    "Q004|A|received|D002",
    "Q005|A|gap|D003",
    "Q006|A|gap|D004",
    "D001|A|proposed|-",
    "D002|A|proposed|-",
    "D003|A|proposed|D002",
    "D004|A|deferred|-",
    "F001|A|blocked|-",
  ];
  const result = review(ledger(rows));
  expect(result.decisions).toEqual([
    { id: "D001", unlocks: ["Q001"], affects: ["Q001", "Q002", "Q003"] },
    { id: "D002", unlocks: [], affects: ["Q003", "Q004", "Q005"] },
  ]);
  expect(result.joint).toEqual({ "D001,D002": ["Q003"] });
  expect(result.toDraft).toEqual([]);
  const next = review(
    ledger(rows).replace("D002|A|proposed", "D002|A|decided"),
  );
  expect(next.decisions.map((d) => d.id)).toEqual(["D001", "D003"]);
  expect(next.decisions[0].unlocks).toEqual(["Q001", "Q003"]);
});

test("rechecks affected work when a shared prerequisite becomes stale", () => {
  const input = ledger([
    "Q001|A|gap|D001",
    "Q002|A|gap|D001",
    "Q003|A|covered|F001",
    "D001|A|decided|F001",
    "F001|A|verified|-",
    "I001|A|draft|Q001,Q002",
    "I002|A|published|Q001",
    "Q004|A|duplicate|-",
  ]);
  expect(review(input)).toMatchObject({
    toDraft: [],
    drafts: ["I001"],
    linked: ["I002"],
  });
  expect(review(input.replace("verified", "open"))).toMatchObject({
    toDraft: [],
    drafts: [],
    recheck: ["I001", "I002"],
    investigate: ["Q003"],
    closed: ["Q004"],
  });
});

test("filters projects, lets a cancelled draft be reconsidered and keeps existing links", () => {
  const input = ledger([
    "Q001|A|gap|-",
    "Q002|B|gap|-",
    "Q003|A|gap|-",
    "I001|A|cancelled|Q001",
    "I002|A|existing|Q003",
  ]);
  expect(review(input, "A")).toMatchObject({
    toDraft: ["Q001"],
    linked: ["I002"],
  });
  expect(() => review(input, "C")).toThrow();
});

test("ranks shared decisions once for fifty questions", () => {
  const rows = Array.from(
    { length: 50 },
    (_, i) =>
      "Q" + String(i + 1).padStart(3, "0") + "|A|gap|D00" + (1 + (i % 3)),
  );
  const input = ledger([
    ...rows,
    "D001|A|proposed|-",
    "D002|A|proposed|-",
    "D003|A|proposed|-",
  ]);
  expect(review(input).decisions.map((d) => d.unlocks.length)).toEqual([
    17, 17, 16,
  ]);
  expect(review(input.replaceAll("proposed", "decided")).toDraft).toHaveLength(
    50,
  );
});

test("rejects malformed or ambiguous state before computing readiness", () => {
  for (const rows of [
    ["Q001|A|gap|D001"],
    ["Q001|A|gap|F001", "F001|B|verified|-"],
    ["Q001|A|gap|Q002", "Q002|A|gap|-"],
    ["D001|A|decided|D002", "D002|A|decided|D001"],
    ["I001|A|draft|-"],
    ["Q001|A|verified|-"],
    ["Q001|A|gap|-", "Q001|A|gap|-"],
    ["Q001|A|gap|D001,D001", "D001|A|decided|-"],
    ["Q001|A|gap|-|extra"],
    ["Q001||gap|-"],
    ["Q001|A|gap|"],
  ])
    expect(() => review(ledger(rows))).toThrow();
  const valid = ledger(["Q001|A|gap|-"]);
  for (const input of [
    "",
    valid.replace("Evidence", ""),
    valid.replace("Evidence", "#### Acceptance criteria"),
    valid + "\n### Q999\nX",
    valid + "\n### Q001\nX",
    valid.replace("Project", "Unknown"),
    valid.replace("| Q001", "Q001"),
  ]) {
    expect(() => review(input)).toThrow();
  }
});

test("reviewDetailed keeps nested headings and their text in the current note", () => {
  const note =
    "2026-01-15. Search.\n#### Acceptance criteria\nFind archived records.";
  const input = ledger(["D001|A|proposed|-", "Q001|A|gap|D001"]).replace(
    "Evidence",
    note,
  );
  expect(reviewDetailed(input).decisions[0].note).toBe(note);
});

test("reviewDetailed returns subject, project, structured options and revision", () => {
  const input = [
    "# Product inbox",
    "",
    "| ID | Project | State | Depends on | Subject |",
    "| --- | --- | --- | --- | --- |",
    "| Q001 | Atlas | gap | D001 | Archive search |",
    "| Q002 | Atlas | gap | D002 | Retention window |",
    "| D001 | Atlas | proposed | - | Include archives by default? |",
    "| D002 | Atlas | proposed | - | Default retention days? |",
    "",
    "## Notes",
    "### Q001",
    "2026-01-15. Confirmed gap.",
    "### Q002",
    "2026-01-15. Confirmed gap.",
    "### D001",
    "2026-01-15. Search scope.",
    "- A. (recommended) Opt in to preserve active results.",
    "- B. Include all by default.",
    "### D002",
    "No date on this note.",
    "- A. (recommended) 30 days.",
    "- B. 90 days.",
  ].join("\n");

  const detailed = reviewDetailed(input, "Atlas");
  expect(detailed.revision).toBe(revisionOf(input));
  expect(detailed.decisions).toHaveLength(2);
  expect(detailed.decisions[0]).toEqual({
    id: "D001",
    project: "Atlas",
    subject: "Include archives by default?",
    state: "proposed",
    affects: ["Q001"],
    unlocks: ["Q001"],
    note: [
      "2026-01-15. Search scope.",
      "- A. (recommended) Opt in to preserve active results.",
      "- B. Include all by default.",
    ].join("\n"),
    options: [
      {
        key: "A",
        label: "Opt in to preserve active results.",
        recommended: true,
        source_date: "2026-01-15",
      },
      {
        key: "B",
        label: "Include all by default.",
        recommended: false,
        source_date: null,
      },
    ],
  });
  // Undated recommendation is stripped so UI never displays an unsourced recommendation.
  expect(detailed.decisions[1].options[0]).toEqual({
    key: "A",
    label: "30 days.",
    recommended: false,
    source_date: null,
  });
});

test("decide and defer mutate atomically under lock, preserve permissions and reject stale revisions", () => {
  const input = [
    "# Product inbox",
    "",
    "| ID | Project | State | Depends on | Subject |",
    "| --- | --- | --- | --- | --- |",
    "| Q001 | Atlas | gap | D001 | Archive search |",
    "| Q002 | Atlas | gap | D002 | Retention window |",
    "| D001 | Atlas | proposed | - | Include archives by default? |",
    "| D002 | Atlas | proposed | - | Default retention days? |",
    "",
    "## Notes",
    "### Q001",
    "2026-01-15. Gap.",
    "### Q002",
    "2026-01-15. Gap.",
    "### D001",
    "2026-01-15. Options A/B.",
    "### D002",
    "2026-01-15. Options A/B.",
  ].join("\n");

  const file = makeTempLedger(input);
  const rev0 = revisionOf(input);

  const res1 = mutateFile(file, {
    id: "D001",
    action: "decide",
    expectedRevision: rev0,
    note: "Option A chosen by Sébastien.",
    date: "2026-12-31",
  });
  expect(res1.state).toBe("decided");
  expect(res1.revision).not.toBe(rev0);
  expect(statSync(file).mode & 0o777).toBe(0o600);

  // Stale revision is rejected cleanly without mutating the file.
  const beforeConflict = readFileSync(file, "utf8");
  expect(() =>
    mutateFile(file, {
      id: "D002",
      action: "defer",
      expectedRevision: rev0,
      note: "Wait for Q2.",
      date: "2026-12-31",
    }),
  ).toThrow(RevisionConflictError);
  expect(readFileSync(file, "utf8")).toBe(beforeConflict);

  // Deferring with the current revision succeeds and keeps ledger valid.
  const res2 = mutateFile(file, {
    id: "D002",
    action: "defer",
    expectedRevision: res1.revision,
    note: "Wait for Q2.",
    date: "2026-12-31",
  });
  expect(res2.state).toBe("deferred");
  const after = readFileSync(file, "utf8");
  expect(after).toContain(
    "2026-12-31. [decided] Option A chosen by Sébastien.",
  );
  expect(after).toContain("2026-12-31. [deferred] Wait for Q2.");
  const summary = reviewDetailed(after, "Atlas");
  expect(summary.toDraft).toEqual(["Q001"]);
  expect(summary.decisions).toEqual([]);
});

test.each([
  [
    "the documented prose options",
    "2026-01-15. Search and home. A (recommended) opt in to preserve active results.\nB include all for users who do not know the record status. Revisit if lookup failures rise.",
    "opt in to preserve active results.",
    "include all for users who do not know the record status. Revisit if lookup failures rise.",
  ],
  [
    "inline options at the start of a line",
    "2026-01-15. Search and home.\nA (recommended) : opt in. B : include all.",
    "opt in.",
    "include all.",
  ],
  [
    "inline options with a wrapped label",
    "2026-01-15. A (recommended): opt in. B: include all,\nbut only for active users.",
    "opt in.",
    "include all, but only for active users.",
  ],
  [
    "unpunctuated options on separate lines",
    "2026-01-15. Search and home.\nA (recommended) opt in\nB include all",
    "opt in",
    "include all",
  ],
  [
    "options after an introductory article",
    "2026-01-15. A user asked about search. A (recommended) opt in. B include all.",
    "opt in.",
    "include all.",
  ],
])("reviewDetailed extracts %s", (_, note, first, second) => {
  const input = ledger(["D001|A|proposed|-", "Q001|A|gap|D001"]).replace(
    "Evidence",
    note,
  );
  expect(reviewDetailed(input).decisions[0].options).toEqual([
    { key: "A", label: first, recommended: true, source_date: "2026-01-15" },
    { key: "B", label: second, recommended: false, source_date: null },
  ]);
});

test("reviewDetailed ignores letters inside ordinary prose", () => {
  const input = ledger(["D001|A|proposed|-", "Q001|A|gap|D001"]).replace(
    "Evidence",
    "2026-01-15. A backup for group B is available.",
  );
  expect(reviewDetailed(input).decisions[0].options).toEqual([]);
});

test("reviewDetailed extracts inline prose options (A (recommandée) : ... B : ...)", () => {
  const input = [
    "| ID | Projet | État | Dépend de | Sujet |",
    "| --- | --- | --- | --- | --- |",
    "| Q001 | Atlas | écart | D001 | Flux export |",
    "| D001 | Atlas | proposée | - | Format par défaut ? |",
    "",
    "## Notes",
    "### Q001",
    "2026-12-29. Écart vérifié.",
    "### D001",
    "2026-12-29. Scope export. A (recommandée) : conserver CSV strict. B : autoriser JSON libre.",
  ].join("\n");
  const detailed = reviewDetailed(input, "Atlas");
  expect(detailed.decisions[0].options).toEqual([
    {
      key: "A",
      label: "conserver CSV strict.",
      recommended: true,
      source_date: "2026-12-29",
    },
    {
      key: "B",
      label: "autoriser JSON libre.",
      recommended: false,
      source_date: null,
    },
  ]);
});

test("CLI --detailed, decide and conflict exit code 5", () => {
  const input = [
    "| ID | Projet | État | Dépend de | Sujet |",
    "| --- | --- | --- | --- | --- |",
    "| Q001 | Atlas | écart | D001 | Recherche archives |",
    "| D001 | Atlas | proposée | - | Inclure par défaut ? |",
    "",
    "## Notes",
    "### Q001",
    "2026-01-15. Constat.",
    "### D001",
    "2026-01-15. Options.",
  ].join("\n");
  const file = makeTempLedger(input);
  const script = join(import.meta.dir, "review.ts");

  const detailed = Bun.spawnSync(["bun", script, "--detailed", file, "Atlas"]);
  expect(detailed.exitCode).toBe(0);
  const parsed = JSON.parse(detailed.stdout.toString());
  expect(parsed.decisions[0].subject).toBe("Inclure par défaut ?");

  const conflict = Bun.spawnSync([
    "bun",
    script,
    "decide",
    file,
    "D001",
    "--if-revision",
    "deadbeef",
    "--note",
    "A",
  ]);
  expect(conflict.exitCode).toBe(5);

  const ok = Bun.spawnSync([
    "bun",
    script,
    "decide",
    file,
    "D001",
    "--if-revision",
    parsed.revision,
    "--note",
    "Option A actée",
    "--date",
    "2026-12-31",
  ]);
  expect(ok.exitCode).toBe(0);
  expect(readFileSync(file, "utf8")).toContain("| D001 | Atlas | actée |");

  expect(() =>
    applyDecisionMutation(input, {
      id: "Q001",
      action: "decide",
      expectedRevision: parsed.revision,
      note: "invalid kind",
    }),
  ).toThrow();
});
