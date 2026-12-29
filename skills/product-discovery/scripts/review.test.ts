import { expect, test } from "bun:test";
import { review } from "./review.ts";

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
    valid + "\n### Q999\nX",
    valid + "\n### Q001\nX",
    valid.replace("Project", "Unknown"),
    valid.replace("| Q001", "Q001"),
  ]) {
    expect(() => review(input)).toThrow();
  }
});
