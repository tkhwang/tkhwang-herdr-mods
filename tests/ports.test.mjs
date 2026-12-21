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
  const watchPorts = runInNewContext(source + "\nwatchPorts", {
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
  watchPorts({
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

test("apply installs either Spaces publisher before the Agents consumer", () => {
  const { mods } = JSON.parse(readFileSync(new URL("../sources.json", import.meta.url), "utf8"));
  const order = Object.keys(mods);
  for (const name of ["spaces-dev", "better-spaces"]) {
    assert.ok(order.indexOf(name) >= 0 && order.indexOf(name) < order.indexOf("agents-dev"), name);
  }
});
