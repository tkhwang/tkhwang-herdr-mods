import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

// A command line of the test's own, so it never touches an Off desk that is really on.
const source = readFileSync(new URL("../own/mods/tkhwang-phone/phone.js", import.meta.url), "utf8")
  .replace(/^import .*;$/gm, "").replace(/^export /gm, "").replace("-t 43210", `-t ${50000 + process.pid % 10000}`);

function setup({ tailscale = { state: "on", host: "mac.tail1.ts.net" }, ssh = 0, core = 0, real = false, sh } = {}) {
  const kept = {};
  const mod = runInNewContext(source + "\n({ awake, readAwake, setAwake, readPhone, SCRIPTS })", {
    exec: async (command, args) => {
      if (command.endsWith("nc")) return { code: ssh, stdout: "", stderr: "" };
      if (command === "id") return { code: 0, stdout: "me\n", stderr: "" };
      if (command === "sh" && sh) return sh(args[1]);
      if (!real) return { code: 1, stdout: "", stderr: "" };
      const r = spawnSync(command, args, { encoding: "utf8", timeout: 10000 });
      return { code: r.status, stdout: r.stdout, stderr: r.stderr };
    },
    hc: async () => { if (core === null) throw new Error("no hc"); return { code: core }; },
    readTailscale: async () => tailscale,
    shared: (key) => kept[key],
    setShared: (key, value) => { kept[key] = value; },
  });
  return mod;
}
const plain = (v) => JSON.parse(JSON.stringify(v));

test("everything is ready", async () => {
  assert.deepEqual(plain(await setup().readPhone()),
    { tailscale: "on", ssh: true, core: true, address: "me@mac.tail1.ts.net" });
});

test("what is missing is told apart", async () => {
  assert.deepEqual(plain(await setup({ tailscale: { state: "off" }, ssh: 1, core: null }).readPhone()),
    { tailscale: "off", ssh: false, core: false, address: null });
});

test("Tailscale counts as connected when only Serve can't be read", async () => {
  const phone = await setup({ tailscale: { state: "error", host: "mac.tail1.ts.net" } }).readPhone();
  assert.equal(phone.tailscale, "on");
  assert.equal(phone.address, "me@mac.tail1.ts.net");
});

test("Off desk starts one caffeinate, and ends it", { skip: process.platform !== "darwin" }, async (t) => {
  const mod = setup({ real: true });
  t.after(() => mod.setAwake(false));
  assert.equal(await mod.readAwake(), false);
  const start = Date.now();
  assert.equal(await mod.setAwake(true), null);
  assert.ok(Date.now() - start < 5000); // exec doesn't wait for the caffeinate to end
  assert.equal(await mod.setAwake(true), null);
  const found = spawnSync("sh", ["-c", mod.SCRIPTS.read.replace(" >/dev/null", "")], { encoding: "utf8" });
  assert.equal(found.stdout.trim().split("\n").length, 1);
  assert.equal(mod.awake(), true);
  assert.equal(await mod.setAwake(false), null);
  assert.equal(mod.awake(), false);
});

test("a check that fails is not taken for off", async () => {
  let broken = false;
  const mod = setup({ sh: async () => {
    if (broken) throw new Error("timed out");
    return { code: 0, stdout: "", stderr: "" };
  } });
  assert.equal(await mod.setAwake(true), null);
  broken = true;
  assert.equal(await mod.readAwake(), true);
  assert.match(await mod.setAwake(false), /Couldn't check/);
  assert.equal(mod.awake(), true);
});

test("a read from before the switch doesn't undo it", async () => {
  let on = false, hold = null;
  const mod = setup({ sh: async (script) => {
    if (script === mod.SCRIPTS.on) on = true;
    const code = on ? 0 : 1;
    if (hold) { const wait = hold; hold = null; await wait; }
    return { code, stdout: "", stderr: "" };
  } });
  let release;
  hold = new Promise((done) => { release = done; });
  const early = mod.readAwake();
  assert.equal(await mod.setAwake(true), null);
  release();
  assert.equal(await early, true);
  assert.equal(mod.awake(), true);
});
