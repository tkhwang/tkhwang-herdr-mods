import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

// Run the shared mod with a controlled filesystem and Herdr callbacks.
const source = readFileSync(new URL("../own/shared/ports.js", import.meta.url), "utf8")
  .replace(/^import .*;$/gm, "").replace(/^export /gm, "");
const settle = () => new Promise(resolve => setImmediate(resolve));

test("a slow scan publishes even when several refreshes arrive, then reads once more", async () => {
  const scans = [], updates = [];
  let tick, changed, now = 0;
  const watchAnnounced = runInNewContext(source + "\nwatchAnnounced", {
    home: () => "/home",
    Date: { now: () => now },
    fs: {
      readdir: () => new Promise(resolve => scans.push(resolve)),
      readFile(path) {
        if (path.endsWith("z.json")) {
          now += 16000; // the web entry expires while the last file is being read
          return "{}";
        }
        return JSON.stringify({ space: "s1", task: "web", until: now / 1000 + 15, fe: { port: 3011, owner: "user" } });
      },
    },
    watchFolder: () => new Promise(resolve => { changed = resolve; }),
    setShared: (key, value) => {
      assert.equal(key, "space.ports");
      updates.push(value.s1?.[0].fe.port ?? null);
    },
  });
  const cx = { spawn: fn => fn(cx) };
  watchAnnounced({
    spawn: cx.spawn,
    timer: { every(ms, fn) { assert.equal(ms, 5000); tick = () => { now += ms; fn(cx); }; } },
  });
  tick();
  tick();
  changed();
  await settle();
  scans[0]([]); // clear saved ports even if the first read takes more than two ticks
  await settle();
  assert.deepEqual(updates, [null]);
  assert.equal(scans.length, 2);

  tick();
  scans[1](["web.json"]);
  await settle();
  assert.deepEqual(updates, [null, 3011]);
  scans[2](["web.json"]); // unchanged heartbeat
  await settle();
  changed();
  await settle();
  scans[3](["web.json", "z.json"]);
  await settle();
  assert.deepEqual(updates, [null, 3011, null]);
  assert.equal(scans.length, 4);
});

test("announced ports come first, and are not repeated among the found ones of their space", () => {
  const { mergePorts, serversOf } = runInNewContext(source + "\n({ mergePorts, serversOf })", {});
  const plain = (value) => JSON.parse(JSON.stringify(value));
  const merged = mergePorts(
    { s1: [{ task: "web", fe: { port: 3011, owner: "user" }, be: { port: 5010, owner: null } }] },
    { s1: [{ port: 3011, name: "node" }, { port: 6006, name: "node" }], s2: [{ port: 3011, name: "node" }] },
  );
  assert.deepEqual([...merged.keys()], ["s1", "s2"]);
  assert.deepEqual(plain(serversOf(merged.get("s2"))), [{ port: 3011, kind: "", by: "node" }]);
  assert.deepEqual(plain(serversOf(merged.get("s1"))), [
    { port: 3011, kind: "fe", by: "User", task: "web" },
    { port: 6006, kind: "", by: "node" },
  ]);
});

test("apply installs either Spaces publisher before the Agents consumer", () => {
  const { mods } = JSON.parse(readFileSync(new URL("../sources.json", import.meta.url), "utf8"));
  const order = Object.keys(mods);
  for (const name of ["spaces-dev", "better-spaces"]) {
    assert.ok(order.indexOf(name) >= 0 && order.indexOf(name) < order.indexOf("agents-dev"), name);
  }
});
