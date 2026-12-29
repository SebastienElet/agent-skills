import { strict as check } from "node:assert";
import { readFileSync } from "node:fs";

const states = {
  Q: ["received", "revisit", "gap", "covered", "dropped", "duplicate"],
  F: ["open", "blocked", "verified"],
  D: ["proposed", "decided", "deferred", "revisit"],
  I: ["draft", "published", "existing", "cancelled"],
};
type Kind = keyof typeof states;
type Row = {
  id: string;
  kind: Kind;
  project: string;
  state: string;
  needs: string[];
};
const targets = { Q: "FD", F: "", D: "FD", I: "Q" };

const importedStates = new Map([
  ["reçue", "received"],
  ["à revoir", "revisit"],
  ["écart", "gap"],
  ["couverte", "covered"],
  ["écartée", "dropped"],
  ["doublon", "duplicate"],
  ["à vérifier", "open"],
  ["bloquée", "blocked"],
  ["vérifiée", "verified"],
  ["proposée", "proposed"],
  ["actée", "decided"],
  ["différée", "deferred"],
  ["brouillon", "draft"],
  ["publiée", "published"],
  ["existante", "existing"],
  ["annulée", "cancelled"],
]);

function parse(text: string) {
  const rows = new Map<string, Row>();
  const notes = new Set<string>();
  let header = false;
  let separator = false;
  let note: string | undefined;
  const seen = new Set<string>();
  for (const raw of text.normalize().split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      note = line.match(/^### ([QFDI]\d{3,})$/)?.[1];
      if (note) {
        check(
          rows.has(note) && !seen.has(note),
          "Unknown or repeated note " + note,
        );
        seen.add(note);
      }
      continue;
    }
    if (note && !line.startsWith("|")) {
      notes.add(note);
      continue;
    }
    check(
      line.startsWith("|") && line.endsWith("|") && !seen.size,
      "Expected one Markdown table before notes",
    );
    const cells = line
      .slice(1, -1)
      .split("|")
      .map((s) => s.trim());
    check(
      cells.length === 5 && cells.every(Boolean),
      "Expected five nonempty fields",
    );
    if (!header) {
      check(
        [
          "ID|Project|State|Depends on|Subject",
          "ID|Projet|État|Dépend de|Sujet",
        ].includes(cells.join("|")),
        "Unexpected header",
      );
      header = true;
      continue;
    }
    if (!separator) {
      check(
        cells.every((cell) => /^:?-{3,}:?$/.test(cell)),
        "Missing table separator",
      );
      separator = true;
      continue;
    }
    const [id, project, rawState, links] = cells;
    check(
      /^[QFDI]\d{3,}$/.test(id) && !rows.has(id),
      "Invalid or repeated ID " + id,
    );
    const kind = id[0] as Kind;
    const state = importedStates.get(rawState) ?? rawState;
    check(states[kind].includes(state), "Unknown state for " + id);
    const needs = ["-", "—"].includes(links)
      ? []
      : links.split(",").map((s) => s.trim());
    check(kind !== "I" || needs.length, "Issue without request " + id);
    check(new Set(needs).size === needs.length, "Repeated link on " + id);
    rows.set(id, { id, kind, state, project, needs });
  }
  check(separator, "Missing table");
  for (const row of rows.values()) {
    check(
      ["received", "open"].includes(row.state) || notes.has(row.id),
      "Missing note " + row.id,
    );
    for (const key of row.needs) {
      const dep = rows.get(key);
      check(
        dep &&
          dep.project === row.project &&
          targets[row.kind].includes(dep.kind),
        "Invalid dependency " + row.id + " -> " + key,
      );
    }
  }
  return rows;
}

export function review(text: string, project?: string) {
  const rows = parse(text);
  const pending = new Map<string, string[]>();
  const visiting = new Set<string>();
  function blockers(id: string): string[] {
    const cached = pending.get(id);
    if (cached) return cached;
    check(!visiting.has(id), "Cycle at " + id);
    visiting.add(id);
    const { kind, state, needs } = rows.get(id)!;
    const missing = new Set(needs.flatMap(blockers));
    if (
      (kind === "F" && state !== "verified") ||
      (kind === "D" && state !== "decided")
    )
      missing.add(id);
    visiting.delete(id);
    const sorted = [...missing].sort();
    pending.set(id, sorted);
    return sorted;
  }
  for (const id of rows.keys()) blockers(id);
  const scope = [...rows.values()].filter(
    (r) => project === undefined || r.project === project,
  );
  check(project === undefined || scope.length, "Unknown project");
  const eligible = new Set<string>();
  const affected = new Map<string, string[]>();
  const investigate: string[] = [],
    closed: string[] = [];
  const waiting: Record<string, string[]> = {};
  for (const { id, kind, state } of scope) {
    if (kind !== "Q") continue;
    const missing = blockers(id);
    if (state === "gap") {
      if (!missing.length) eligible.add(id);
    } else if (missing.length || state === "received" || state === "revisit")
      investigate.push(id);
    else closed.push(id);
    if (!missing.length) continue;
    waiting[id] = missing;
    for (const key of missing) {
      if (!affected.has(key)) affected.set(key, []);
      affected.get(key)!.push(id);
    }
  }
  const decisions = [...affected]
    .filter(
      ([id]) => rows.get(id)!.state === "proposed" && blockers(id).length === 1,
    )
    .map(([id, affects]) => ({
      id,
      affects,
      unlocks: affects.filter(
        (q) => rows.get(q)!.state === "gap" && blockers(q).length === 1,
      ),
    }))
    .sort(
      (a, b) =>
        b.unlocks.length - a.unlocks.length ||
        b.affects.length - a.affects.length ||
        a.id.localeCompare(b.id),
    );
  const actionable = new Set(decisions.map((d) => d.id));
  const joint: Record<string, string[]> = {};
  for (const [id, missing] of Object.entries(waiting)) {
    if (
      rows.get(id)!.state === "gap" &&
      missing.length > 1 &&
      missing.every((key) => actionable.has(key))
    )
      (joint[missing.join(",")] ??= []).push(id);
  }
  const drafts: string[] = [],
    linked: string[] = [],
    recheck: string[] = [];
  const represented = new Set<string>();
  for (const { id, kind, state, needs } of scope) {
    if (kind !== "I" || state === "cancelled") continue;
    needs.forEach((q) => represented.add(q));
    if (!needs.every((q) => eligible.has(q))) recheck.push(id);
    else if (state === "draft") drafts.push(id);
    else linked.push(id);
  }
  const facts = Object.fromEntries(
    [...affected].filter(([id]) => id.startsWith("F")),
  );
  const toDraft = [...eligible].filter((id) => !represented.has(id));
  return {
    investigate,
    facts,
    decisions,
    joint,
    waiting,
    toDraft,
    drafts,
    linked,
    recheck,
    closed,
  };
}

if (import.meta.main) {
  try {
    const [file, project, ...extra] = Bun.argv.slice(2);
    check(file && !extra.length, "Usage: bun review.ts FILE [PROJECT]");
    console.log(
      JSON.stringify(review(readFileSync(file, "utf8"), project), null, 2),
    );
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
