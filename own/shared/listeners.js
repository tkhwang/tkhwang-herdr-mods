// Dev servers nobody announced: every 5 s, the TCP ports programs in this computer's Herdr
// terminals listen on, by space, in the shared value "space.listeners" (ports.js draws them
// beside the ports herdr-dev.sh announces). It also ends a Tailscale share (tailscale.js)
// once its server is gone, so the next program on that port isn't shared by accident.
import { checking, exec, hc, home, setShared, shared, spaces, terminals, window } from "herdr";
import { shares, unshare } from "./tailscale.js";

const LISTENERS = "space.listeners";
const EVERY = 5000;
const HIDDEN_EVERY = 30000; // while the window is hidden only the shares need it
const GONE_AFTER = 30000; // a dev server may be away this long to restart
const SCAN = "lsof -nP -iTCP -sTCP:LISTEN -Fpcn 2>/dev/null; echo =; ps -axo pid=,ppid=";

// From here up the system hands out ports by itself: agents (claude, codex) and tools listen there.
const EPHEMERAL = 49152;
// Databases, brokers and debuggers: nothing a browser can open.
const NOT_WEB = new Set([2181, 3306, 4369, 5432, 5672, 6379, 9092, 9229, 9230, 11211, 27017]);
const NOT_WEB_NAME = /^(postgres|redis|mysqld|mariadbd|mongod|memcached|beam|epmd|rabbitmq|nats|clickhouse|etcd)/i;

/** @param {string} out what SCAN printed */
export function parseScan(out) {
  const [files, tree = ""] = out.split(/^=$/m);
  const listens = [];
  let pid = 0, name = "";
  for (const line of files.split("\n")) {
    const rest = line.slice(1);
    if (line[0] === "p") { pid = Number(rest); name = ""; }
    else if (line[0] === "c") name = rest;
    else if (line[0] === "n") {
      const port = Number(rest.slice(rest.lastIndexOf(":") + 1));
      if (port > 0) listens.push({ port, pid, name });
    }
  }
  const parents = new Map();
  for (const line of tree.split("\n")) {
    const [child, parent] = line.trim().split(/\s+/).map(Number);
    if (child > 0) parents.set(child, parent);
  }
  return { listens, parents };
}

/** The space a terminal belongs to: its own label, else that of the terminal it was started
 *  from (`hc run` sets no label), else the space whose folder it is in.
 *  @param {any} terminal @param {Map<string, any>} byAddress @param {any[]} spaceList @param {string} homeDir */
export function spaceOf(terminal, byAddress, spaceList, homeDir) {
  const known = new Set(spaceList.map((s) => s.id));
  for (let t = terminal, hops = 0; t && hops < 16; t = byAddress.get(t.parent), hops++) {
    const label = t.labels?.["herdr.space"];
    if (known.has(label)) return label;
  }
  const cwd = terminal.cwd ?? "";
  let best = null;
  for (const s of spaceList) {
    const folder = (s.folder ?? "").replace(/\/+$/, "");
    if (!folder || folder === homeDir || !(cwd === folder || cwd.startsWith(`${folder}/`))) continue;
    if (!best || folder.length > best.folder.length) best = { id: s.id, folder };
  }
  return best?.id ?? null;
}

/** space id -> its servers, lowest port first. `roots`: terminal pid -> space id.
 *  @param {ReturnType<typeof parseScan>} scan @param {Map<number, string>} roots */
export function serversBySpace({ listens, parents }, roots) {
  /** @type {Record<string, { port: number, name: string }[]>} */
  const out = Object.create(null);
  for (const { port, pid, name } of [...listens].sort((a, b) => a.port - b.port)) {
    if (port >= EPHEMERAL || NOT_WEB.has(port) || NOT_WEB_NAME.test(name)) continue;
    for (let p = pid, hops = 0; p > 1 && hops < 64; p = parents.get(p) ?? 0, hops++) {
      const space = roots.get(p);
      if (!space) continue;
      const list = (out[space] ??= []);
      if (!list.some((s) => s.port === port)) list.push({ port, name }); // IPv4 and IPv6
      break;
    }
  }
  return out;
}

/** @returns {Record<string, { port: number, name: string }[]>} */
export const listeners = () => /** @type {any} */ (shared(LISTENERS)) ?? {};

/** The space whose terminal runs what listens on this port, or null.
 *  @param {Record<string, { port: number }[]>} bySpace @param {number} port */
export const ownerOf = (bySpace, port) =>
  Object.keys(bySpace).find((id) => bySpace[id].some((s) => s.port === port)) ?? null;

/** The shares to end now. `missing` keeps since when each port has had no server.
 *  @param {Record<string, { owner: string | null }>} shared @param {Set<number>} listening
 *  @param {Record<string, { port: number }[]>} bySpace @param {Map<number, number>} missing @param {number} now */
export function endedShares(shared, listening, bySpace, missing, now) {
  const ended = [];
  for (const [key, { owner }] of Object.entries(shared)) {
    const port = Number(key);
    if (listening.has(port)) {
      missing.delete(port);
      const current = ownerOf(bySpace, port);
      if (owner && current && current !== owner) ended.push(port); // another space's server took the port
    } else if (!missing.has(port)) missing.set(port, now);
    else if (now - /** @type {number} */ (missing.get(port)) >= GONE_AFTER) ended.push(port);
  }
  for (const port of missing.keys()) if (!shared[port]) missing.delete(port);
  return ended;
}

/** @param {import("gpui-kit").AsyncContext} cx */
export function watchListeners(cx) {
  if (checking()) return;
  /** @type {Map<string, number>} */
  const pids = new Map(); // terminal address -> its program's pid
  /** @type {Map<number, number>} */
  const missing = new Map();
  let key = "", busy = false, last = 0;

  const scan = async () => {
    const all = terminals();
    const byAddress = new Map(all.map((t) => [t.address, t]));
    const here = all.filter((t) => t.state === "live" && !t.address.includes("/")); // machine/t3: elsewhere
    for (const address of pids.keys()) if (byAddress.get(address)?.state !== "live") pids.delete(address);
    await Promise.all(here.filter((t) => !pids.has(t.address)).map(async (t) => {
      try {
        const pid = JSON.parse((await hc(["get", t.address, "--json"])).stdout).pid;
        if (pid > 0) pids.set(t.address, pid);
      } catch { /* it just ended, or the core is starting: the next scan asks again */ }
    }));
    const result = parseScan((await exec("sh", ["-c", SCAN])).stdout);
    if (!result.parents.size) return; // ps failed: says nothing about what runs
    const local = spaces().filter((s) => !s.machine);
    const roots = new Map();
    for (const t of here) {
      const pid = pids.get(t.address);
      if (!pid) continue;
      if (!result.parents.has(pid)) { pids.delete(t.address); continue; } // recovered with a new pid
      const space = spaceOf(t, byAddress, local, home());
      if (space) roots.set(pid, space);
    }
    const bySpace = serversBySpace(result, roots);
    const next = JSON.stringify(bySpace);
    if (next !== key) {
      setShared(LISTENERS, bySpace);
      key = next;
    }
    const now = Date.now();
    for (const port of endedShares(shares(), new Set(result.listens.map((l) => l.port)), bySpace, missing, now)) {
      // Tailscale may be off: wait before asking it again.
      if ((await unshare(port)).error) missing.set(port, now);
      else missing.delete(port);
    }
  };

  /** @param {import("gpui-kit").AsyncContext} cx */
  const tick = (cx) => {
    const now = Date.now();
    if (busy || (window()?.visible === false && now - last < HIDDEN_EVERY)) return;
    busy = true;
    last = now;
    cx.spawn(async () => {
      try { await scan(); } catch { /* the next scan tries again */ } finally { busy = false; }
    });
  };
  tick(cx);
  cx.timer.every(EVERY, tick);
}
