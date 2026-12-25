import assert from "node:assert/strict";
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../own/shared/tailscale.js", import.meta.url), "utf8")
  .replace(/^import .*;$/gm, "").replace(/^export /gm, "");

// The mod runs its real shell wrapper against a stand-in `tailscale` first on the PATH, which
// keeps a serve config in a file as the real one answers `serve status --json`.
const FAKE = `#!/usr/bin/env node
const fs = require("fs"), file = process.env.FAKE_STATE, s = JSON.parse(fs.readFileSync(file, "utf8"));
const a = process.argv.slice(2), save = () => fs.writeFileSync(file, JSON.stringify(s));
if (a[0] === "status") console.log(JSON.stringify({ BackendState: s.backend, Self: { DNSName: "mac.tail1.ts.net." } }));
else if (a[1] === "status") console.log(JSON.stringify(s.serve));
else if (s.disabled) { console.log("Serve is not enabled on your tailnet.\\nTo enable, visit:\\n\\n  https://login.tailscale.com/f/serve?node=n1\\n"); process.exit(1); }
else {
  s.calls.push(a.join(" "));
  const port = a.find((x) => x.startsWith("--https=")).slice(8), host = "mac.tail1.ts.net:" + port;
  if (a.at(-1) === "off") { delete s.serve.TCP[port]; delete s.serve.Web[host]; }
  else { (s.serve.TCP ??= {})[port] = { HTTPS: true }; (s.serve.Web ??= {})[host] = { Handlers: { "/": { Proxy: a.at(-1) } } }; }
  save();
  if (s.breaks) { s.backend = "Stopped"; save(); }
}
`;

function setup(t, state) {
  const dir = mkdtempSync(join(tmpdir(), "tailscale-"));
  t.after(() => rmSync(dir, { recursive: true }));
  writeFileSync(join(dir, "tailscale"), FAKE);
  chmodSync(join(dir, "tailscale"), 0o755);
  const file = join(dir, "state.json");
  writeFileSync(file, JSON.stringify({ backend: "Running", serve: {}, calls: [], ...state }));
  const kept = {}, seen = [];
  const mod = runInNewContext(source + "\n({ share, unshare, shares, readTailscale })", {
    exec: async (command, args) => {
      if (args.includes("--bg")) seen.push({ ...kept["space.shares"] });
      const r = spawnSync(command, args, { encoding: "utf8", env: { ...process.env, PATH: `${dir}:${process.env.PATH}`, FAKE_STATE: file } });
      return { code: r.status, stdout: r.stdout, stderr: r.stderr };
    },
    shared: (key) => kept[key],
    setShared: (key, value) => { kept[key] = value; },
  });
  return { mod, seen, calls: () => JSON.parse(readFileSync(file, "utf8")).calls, plain: (v) => JSON.parse(JSON.stringify(v)) };
}
const served = (port, proxy, extra = {}) => ({
  TCP: { [port]: { HTTPS: true } }, Web: { [`mac.tail1.ts.net:${port}`]: { Handlers: { "/": { Proxy: proxy } } } }, ...extra,
});

test("share, then unshare", async (t) => {
  const { mod, calls, plain } = setup(t, {});
  assert.deepEqual(plain(await mod.share(3011, "s1")), { url: "https://mac.tail1.ts.net:3011/" });
  assert.deepEqual(plain(mod.shares()), { 3011: { url: "https://mac.tail1.ts.net:3011/", owner: "s1" } });
  assert.deepEqual(plain(await mod.unshare(3011)), {});
  assert.deepEqual(plain(mod.shares()), {});
  assert.deepEqual(calls(), ["serve --bg --yes --https=3011 http://localhost:3011", "serve --yes --https=3011 off"]);
});

test("another Serve entry, or a Funnel, on the port is left alone", async (t) => {
  for (const serve of [
    served(3011, "http://localhost:9000"),
    served(3011, "http://localhost:3011", { AllowFunnel: { "mac.tail1.ts.net:3011": true } }),
  ]) {
    const { mod, calls, plain } = setup(t, { serve });
    assert.match((await mod.share(3011, "s1")).error, /already serves/);
    await mod.unshare(3011);
    assert.deepEqual(calls(), []);
    assert.deepEqual(plain(mod.shares()), {});
  }
});

test("a share set up by hand is shown but not recorded, so it never ends by itself", async (t) => {
  const { mod, plain } = setup(t, { serve: served(3011, "http://127.0.0.1:3011") });
  assert.equal((await mod.share(3011, "s1")).url, "https://mac.tail1.ts.net:3011/");
  assert.deepEqual(plain(mod.shares()), {});
});

test("Serve off for the tailnet gives the page that turns it on", async (t) => {
  const { mod, plain } = setup(t, { disabled: true });
  assert.equal((await mod.share(3011, "s1")).enable, "https://login.tailscale.com/f/serve?node=n1");
  assert.deepEqual(plain(mod.shares()), {});
});

test("Tailscale signed out", async (t) => {
  const { mod } = setup(t, { backend: "NeedsLogin" });
  assert.equal((await mod.readTailscale()).state, "off");
  assert.match((await mod.share(3011, "s1")).error, /isn't connected/);
});

test("a share is recorded before Tailscale sets it up, and kept when the outcome can't be read", async (t) => {
  const { mod, seen, plain } = setup(t, { breaks: true });
  assert.ok((await mod.share(3011, "s1")).error);
  assert.equal(seen[0][3011].owner, "s1");
  assert.deepEqual(plain(mod.shares()), { 3011: { url: "https://mac.tail1.ts.net:3011/", owner: "s1" } });
});
