/**
 * ZB20-N45 / ZB20-SG09 — pre-publish gate checks.
 *
 * The gate accepts the tracked LICENSE and fails closed on a
 * LICENSE-less temporary root.
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it, expect, afterEach } from "vitest";

const repoRoot = new URL("../../", import.meta.url).pathname;
const gate = join(repoRoot, "bin/verify-prepublish-gate.mjs");
const tmps: string[] = [];
afterEach(() => { for (const d of tmps.splice(0)) rmSync(d, { recursive: true, force: true }); });

function runGate(root: string) {
  return spawnSync(process.execPath, [gate, root], { encoding: "utf8" });
}

describe("ZB20-N45 prepublish gate (no LICENSE => fail-closed)", () => {
  it("accepts the tracked LICENSE at the repo root", () => {
    const r = runGate(repoRoot);
    expect(r.status).toBe(0);
    expect(r.stdout).toContain("LICENSE present (LICENSE at ");
  });

  it("fails on a LICENSE-less temp copy and passes only with a dummy LICENSE", () => {
    const dir = mkdtempSync(join(tmpdir(), "gtin-prepublish-"));
    tmps.push(dir);
    const before = runGate(dir);
    expect(before.status).not.toBe(0);
    expect(before.stderr).toContain("LICENSE missing");
    writeFileSync(join(dir, "LICENSE"), "dummy license for negative-control test only\n");
    const after = runGate(dir);
    expect(after.status).toBe(0);
    expect(after.stdout).toContain("LICENSE present");
    console.log(`ZB20-N45 negative control: without=${before.status} with-dummy=${after.status}`);
  });
});
