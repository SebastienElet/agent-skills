import { afterEach, expect, test } from "bun:test";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const temporaryDirectories: string[] = [];

afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((path) => rm(path, { recursive: true, force: true })),
  );
});

async function packedPaths() {
  const destination = await mkdtemp(join(tmpdir(), "agent-skills-pack-"));
  temporaryDirectories.push(destination);
  const pack = Bun.spawn(
    ["bun", "pm", "pack", "--ignore-scripts", "--destination", destination],
    { cwd: join(import.meta.dir, ".."), stdout: "pipe", stderr: "pipe" },
  );
  const [stderr, status] = await Promise.all([
    new Response(pack.stderr).text(),
    pack.exited,
  ]);
  expect(status).toBe(0);
  expect(stderr).toBe("");
  const archive = (await readdir(destination)).find((name) =>
    name.endsWith(".tgz"),
  );
  expect(archive).toBeDefined();
  const listing = Bun.spawn(["tar", "tzf", join(destination, archive!)], {
    stdout: "pipe",
    stderr: "pipe",
  });
  const [stdout, listStatus] = await Promise.all([
    new Response(listing.stdout).text(),
    listing.exited,
  ]);
  expect(listStatus).toBe(0);
  return stdout
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

test("published archive excludes skill evals", async () => {
  const paths = await packedPaths();
  expect(paths.filter((path) => path.includes("/evals/"))).toEqual([]);
});

test("published archive excludes TypeScript tests", async () => {
  const paths = await packedPaths();
  expect(paths.filter((path) => path.endsWith(".test.ts"))).toEqual([]);
});
