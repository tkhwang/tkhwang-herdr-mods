import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../own/shared/listeners.js", import.meta.url), "utf8")
  .replace(/^import .*;$/gm, "").replace(/^export /gm, "");
const { parseScan, spaceOf, serversBySpace, endedShares } =
  runInNewContext(source + "\n({ parseScan, spaceOf, serversBySpace, endedShares })", {});
const plain = (value) => JSON.parse(JSON.stringify(value));

test("a server belongs to the terminal it runs under; agents' own ports and databases stay out", () => {
  const scan = parseScan([
    "p30", "cnode", "f20", "n*:5173", "f21", "n[::1]:5173",
    "p31", "cclaude", "f9", "n127.0.0.1:51282",
    "p32", "cpostgres", "f7", "n127.0.0.1:5433",
    "p40", "cDropbox", "f7", "n127.0.0.1:17600",
    "=", "  10     1", "  20    10", "  30    20", "  31    10", "  32    10", "  40     1", "",
  ].join("\n"));
  assert.deepEqual(plain(serversBySpace(scan, new Map([[10, "s1"]]))), { s1: [{ port: 5173, name: "node" }] });
});

test("a terminal's space: its label, its parent's, then the deepest folder, never home", () => {
  const spaces = [{ id: "home", folder: "/u" }, { id: "a", folder: "/u/a" }, { id: "b", folder: "/u/a/b/" }];
  const parent = { address: "t1", labels: { "herdr.space": "a" }, cwd: "/u" };
  const all = new Map([["t1", parent]]);
  assert.equal(spaceOf(parent, all, spaces, "/u"), "a");
  assert.equal(spaceOf({ parent: "t1", labels: {}, cwd: "/u/a/b" }, all, spaces, "/u"), "a");
  assert.equal(spaceOf({ parent: null, cwd: "/u/a/b/src" }, all, spaces, "/u"), "b");
  assert.equal(spaceOf({ parent: null, cwd: "/u/ab" }, all, spaces, "/u"), null);
  assert.equal(spaceOf({ parent: null, cwd: "/u" }, all, spaces, "/u"), null);
});

test("a share outlives a restart, and ends when its server is gone or another space has the port", () => {
  const shares = { 3011: { owner: "s1" } }, missing = new Map();
  const ended = (ports, bySpace, now) => plain(endedShares(shares, new Set(ports), bySpace, missing, now));
  const own = { s1: [{ port: 3011 }] };
  assert.deepEqual(ended([3011], own, 0), []);
  assert.deepEqual(ended([], {}, 5000), []);
  assert.deepEqual(ended([3011], own, 20000), []); // back: the wait starts over
  assert.deepEqual(ended([], {}, 25000), []);
  assert.deepEqual(ended([], {}, 54999), []);
  assert.deepEqual(ended([], {}, 55000), [3011]);
  assert.deepEqual(ended([3011], { s2: [{ port: 3011 }] }, 60000), [3011]);
});
