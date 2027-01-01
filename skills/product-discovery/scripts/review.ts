import { strict as check } from "node:assert";
import { createHash } from "node:crypto";
import {
  closeSync,
  fsyncSync,
  openSync,
  readFileSync,
  renameSync,
  statSync,
  unlinkSync,
  writeSync,
} from "node:fs";
import { dirname, join } from "node:path";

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
  subject: string;
};
type ParsedOption = {
  key: string;
  label: string;
  recommended: boolean;
  source_date: string | null;
};
type DetailedDecision = {
  id: string;
  project: string;
  subject: string;
  state: string;
  affects: string[];
  unlocks: string[];
  note: string;
  options: ParsedOption[];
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

const frenchStates = new Map([
  ["decided", "actée"],
  ["deferred", "différée"],
]);

const OPTION_LINE = /^([A-Z])(?:[.):]|\s+(?=\())\s*(.+)$/;
const INLINE_OPTION =
  /(^|\s+)([A-Z])(?:\s*\((?:[Rr]ecommended|[Rr]ecommand[ée]e?)\))?(?:\s*[.):])?\s+/g;
const RECOMMENDED_TAG = /\((?:recommended|recommand[ée]e?)\)/i;
const DATE_PREFIX = /\b(\d{4}-\d{2}-\d{2})\b/;
const LOCK_STALE_MS = 30_000;
const LOCK_WAIT_MS = 5_000;
const LOCK_RETRY_MS = 25;

export function revisionOf(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function parse(text: string) {
  const rows = new Map<string, Row>();
  const noteLines = new Map<string, string[]>();
  const notes = new Set<string>();
  let header = false;
  let frenchHeader = false;
  let separator = false;
  let note: string | undefined;
  const seen = new Set<string>();
  for (const raw of text.normalize().split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      if (note && line.startsWith("####")) {
        noteLines.get(note)!.push(line);
        continue;
      }
      note = line.match(/^### ([QFDI]\d{3,})$/)?.[1];
      if (note) {
        check(
          rows.has(note) && !seen.has(note),
          "Unknown or repeated note " + note,
        );
        seen.add(note);
        noteLines.set(note, []);
      }
      continue;
    }
    if (note && !line.startsWith("|")) {
      notes.add(note);
      noteLines.get(note)!.push(line);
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
      const joined = cells.join("|");
      check(
        [
          "ID|Project|State|Depends on|Subject",
          "ID|Projet|État|Dépend de|Sujet",
        ].includes(joined),
        "Unexpected header",
      );
      frenchHeader = joined.includes("Projet");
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
    const [id, project, rawState, links, subject] = cells;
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
    rows.set(id, { id, kind, state, project, needs, subject });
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
  return { rows, noteLines, frenchHeader };
}

function buildOption(
  key: string,
  rawBody: string,
  dated: string | null,
): ParsedOption {
  const hasTag = RECOMMENDED_TAG.test(rawBody);
  const label = rawBody
    .replace(RECOMMENDED_TAG, "")
    .replace(/^[:.)\-\s]+/, "")
    .replace(/\s+/g, " ")
    .trim();
  return {
    key,
    label,
    recommended: hasTag && dated !== null,
    source_date: hasTag ? dated : null,
  };
}

function parseInlineOptions(
  note: string,
  dated: string | null,
): ParsedOption[] {
  const markers: { key: string; start: number; bare: boolean }[] = [];
  for (const match of note.matchAll(INLINE_OPTION)) {
    const [marker, prefix, key] = match;
    const bare = marker.trim() === key;
    if (
      bare &&
      prefix &&
      !prefix.includes("\n") &&
      !/[.!?:]/.test(note[match.index - 1])
    )
      continue;
    if (key === "A" && markers.length === 1 && markers[0].bare) markers.pop();
    if (key !== String.fromCharCode(65 + markers.length)) continue;
    markers.push({ key, start: match.index + prefix.length, bare });
  }
  if (markers.length < 2) return [];
  return markers.map(({ key, start }, index) =>
    buildOption(key, note.slice(start + 1, markers[index + 1]?.start), dated),
  );
}

function parseOptions(note: string): ParsedOption[] {
  const dated = DATE_PREFIX.exec(note)?.[1] ?? null;
  const options: ParsedOption[] = [];
  for (const raw of note.split("\n")) {
    const trimmed = raw.replace(/^[-*]\s+/, "").trim();
    const inline = parseInlineOptions(trimmed, dated);
    if (inline.length) {
      options.push(...inline);
      continue;
    }
    const match = OPTION_LINE.exec(trimmed);
    if (!match) continue;
    options.push(buildOption(match[1], match[2].trim(), dated));
  }
  if (options.length > 1) return options;
  const inline = parseInlineOptions(note, dated);
  return inline.length ? inline : options;
}

export function review(text: string, project?: string) {
  const { rows } = parse(text);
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

export function reviewDetailed(text: string, project?: string) {
  const base = review(text, project);
  const { rows, noteLines } = parse(text);
  const decisions: DetailedDecision[] = base.decisions.map((decision) => {
    const row = rows.get(decision.id)!;
    const note = (noteLines.get(decision.id) ?? []).join("\n");
    return {
      id: decision.id,
      project: row.project,
      subject: row.subject,
      state: row.state,
      affects: decision.affects,
      unlocks: decision.unlocks,
      note,
      options: parseOptions(note),
    };
  });
  return {
    ...base,
    revision: revisionOf(text),
    decisions,
  };
}

export class RevisionConflictError extends Error {
  public readonly expected: string;
  public readonly actual: string;
  constructor(expected: string, actual: string) {
    super(`Revision conflict: expected ${expected}, got ${actual}`);
    this.name = "RevisionConflictError";
    this.expected = expected;
    this.actual = actual;
  }
}

export type MutationOptions = {
  id: string;
  action: "decide" | "defer";
  expectedRevision: string;
  note: string;
  date?: string;
};

export function applyDecisionMutation(
  text: string,
  options: MutationOptions,
): string {
  const actualRevision = revisionOf(text);
  if (actualRevision !== options.expectedRevision) {
    throw new RevisionConflictError(options.expectedRevision, actualRevision);
  }
  const { rows, frenchHeader } = parse(text);
  const row = rows.get(options.id);
  check(row, "Unknown decision " + options.id);
  check(row.kind === "D", "Only decisions (D*) can be decided or deferred");
  check(
    row.state === "proposed",
    `Decision ${options.id} is ${row.state}, expected proposed`,
  );
  const trimmedNote = options.note.trim();
  check(trimmedNote.length > 0, "A non-empty note is required");
  check(!trimmedNote.includes("\n### "), "Note cannot contain a heading");
  const targetState = options.action === "decide" ? "decided" : "deferred";
  const writtenState = frenchHeader
    ? (frenchStates.get(targetState) ?? targetState)
    : targetState;
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const lines = text.split(eol);
  let tableUpdated = false;
  let noteHeadingIndex = -1;
  let notesSectionIndex = -1;
  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trim();
    if (!tableUpdated && trimmed.startsWith("|") && trimmed.endsWith("|")) {
      const rawCells = trimmed.slice(1, -1).split("|");
      if (rawCells.length === 5 && rawCells[0].trim() === options.id) {
        rawCells[2] = ` ${writtenState} `;
        lines[i] = `|${rawCells.join("|")}|`;
        tableUpdated = true;
      }
    }
    if (trimmed === `### ${options.id}`) {
      noteHeadingIndex = i;
    }
    if (trimmed === "## Notes") {
      notesSectionIndex = i;
    }
  }
  check(tableUpdated, "Could not locate table row for " + options.id);
  const stamp = options.date ?? new Date().toISOString().slice(0, 10);
  const entry = `${stamp}. [${targetState}] ${trimmedNote.replace(/\r?\n/g, " ")}`;
  if (noteHeadingIndex !== -1) {
    let insertAt = noteHeadingIndex + 1;
    while (insertAt < lines.length && !lines[insertAt].trim().startsWith("#")) {
      insertAt += 1;
    }
    while (
      insertAt > noteHeadingIndex + 1 &&
      lines[insertAt - 1].trim() === ""
    ) {
      insertAt -= 1;
    }
    lines.splice(insertAt, 0, entry);
  } else {
    if (notesSectionIndex === -1) {
      lines.push("", "## Notes");
    }
    lines.push("", `### ${options.id}`, "", entry);
  }
  const candidate = lines.join(eol);
  review(candidate);
  return candidate;
}

function acquireExclusiveLock(filePath: string): string {
  const lockPath = `${filePath}.lock`;
  const deadline = Date.now() + LOCK_WAIT_MS;
  for (;;) {
    try {
      const fd = openSync(lockPath, "wx", 0o600);
      try {
        writeSync(fd, `${process.pid}\n`);
      } finally {
        closeSync(fd);
      }
      return lockPath;
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code !== "EEXIST") throw error;
      try {
        const age = Date.now() - statSync(lockPath).mtimeMs;
        if (age > LOCK_STALE_MS) {
          unlinkSync(lockPath);
          continue;
        }
      } catch {
        // Lock disappeared between EEXIST and stat; retry immediately.
      }
      if (Date.now() >= deadline) {
        throw new Error(`Could not acquire exclusive lock on ${lockPath}`);
      }
      Bun.sleepSync(LOCK_RETRY_MS);
    }
  }
}

function writeAtomically(
  filePath: string,
  content: string,
  mode: number,
): void {
  const tempPath = join(
    dirname(filePath),
    `.inbox.${process.pid}.${Date.now()}.tmp`,
  );
  const fd = openSync(tempPath, "wx", mode);
  try {
    writeSync(fd, content, undefined, "utf8");
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  renameSync(tempPath, filePath);
}

export function mutateFile(
  filePath: string,
  options: MutationOptions,
): { id: string; state: "decided" | "deferred"; revision: string } {
  const lockPath = acquireExclusiveLock(filePath);
  try {
    const mode = statSync(filePath).mode & 0o777;
    const current = readFileSync(filePath, "utf8");
    const updated = applyDecisionMutation(current, options);
    writeAtomically(filePath, updated, mode || 0o600);
    return {
      id: options.id,
      state: options.action === "decide" ? "decided" : "deferred",
      revision: revisionOf(updated),
    };
  } finally {
    try {
      unlinkSync(lockPath);
    } catch {
      // Lock file already removed.
    }
  }
}

function parseMutationArgs(args: string[]): {
  file: string;
  options: MutationOptions;
} {
  const [action, file, id, ...rest] = args;
  check(
    (action === "decide" || action === "defer") && file && id,
    "Usage: bun review.ts decide|defer FILE ID --if-revision REV --note TEXT [--date YYYY-MM-DD]",
  );
  let expectedRevision = "";
  let note = "";
  let date: string | undefined;
  for (let i = 0; i < rest.length; i += 2) {
    const flag = rest[i];
    const value = rest[i + 1];
    check(value !== undefined, `Missing value for ${flag}`);
    if (flag === "--if-revision") expectedRevision = value;
    else if (flag === "--note") note = value;
    else if (flag === "--date") date = value;
    else check(false, `Unknown option ${flag}`);
  }
  check(expectedRevision.length > 0, "--if-revision is required");
  check(note.trim().length > 0, "--note is required");
  return {
    file,
    options: { action, id, expectedRevision, note, date },
  };
}

if (import.meta.main) {
  try {
    const args = Bun.argv.slice(2);
    if (args[0] === "decide" || args[0] === "defer") {
      const { file, options } = parseMutationArgs(args);
      console.log(JSON.stringify(mutateFile(file, options), null, 2));
    } else {
      const detailed = args.includes("--detailed");
      const positional = args.filter((arg) => arg !== "--detailed");
      const [file, project, ...extra] = positional;
      check(
        file && !extra.length,
        "Usage: bun review.ts [--detailed] FILE [PROJECT] | decide|defer FILE ID --if-revision REV --note TEXT",
      );
      const text = readFileSync(file, "utf8");
      const result = detailed
        ? reviewDetailed(text, project)
        : review(text, project);
      console.log(JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = error instanceof RevisionConflictError ? 5 : 1;
  }
}
