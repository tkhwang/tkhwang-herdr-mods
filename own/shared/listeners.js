// Dev servers nobody announced: every 5 s, the TCP ports programs in this computer's Herdr
// terminals listen on, by space, in the shared value "space.listeners" (ports.js draws them
// beside the ports herdr-dev.sh announces). It also ends a Tailscale share (tailscale.js)
// once its server is gone, so the next program on that port isn't shared by accident.
import { checking, exec, hc, home, setShared, shared, spaces, terminals, window } from "herdr";
import { shares, unshare } from "./tailscale.js";

const LISTENERS = "space.listeners";
const ANNOUNCED = "space.ports"; // what ports.js reads from herdr-dev.sh
const EVERY = 5000;
const HIDDEN_EVERY = 30000; // while the window is hidden only the shares need it
const GONE_AFTER = 30000; // a dev server may be away this long to restart
const SCAN = 'lsof -w -nP -iTCP -sTCP:LISTEN -Fpcn; echo "=$?"; ps -axo pid=,ppid=';

// From here up the system hands out ports by itself: agents (claude, codex) and tools listen there.
const EPHEMERAL = 49152;
// Databases, brokers and debuggers: nothing a browser can open.
const NOT_WEB = new Set([2181, 3306, 4369, 5432, 5672, 6379, 9092, 9229, 9230, 11211, 27017]);
const NOT_WEB_NAME = /^(postgres|redis|mysqld|mariadbd|mongod|memcached|beam|epmd|rabbitmq|nats|clickhouse|etcd)/i;

/** What SCAN printed, or null when lsof or ps failed: that says nothing about what runs. lsof
 *  exits with 1 both when nothing listens and on an error, and only an error prints why.
 *  @param {string} out @param {string} errors */
export function parseScan(out, errors) {
  const [files, code, tree = ""] = out.split(/^=(\d+)$/m);
  if (code !== "0" && !(code === "1" && !errors.trim())) return null;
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
  return parents.size ? { listens, parents } : null;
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
 *  @param {NonNullable<ReturnType<typeof parseScan>>} scan @param {Map<number, string>} roots */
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

/** The spaces whose terminals run what listens on this port.
 *  @param {Record<string, { port: number }[]>} bySpace @param {number} port */
export const holdersOf = (bySpace, port) => Object.keys(bySpace).filter((id) => bySpace[id].some((s) => s.port === port));

/** True when other spaces' servers hold the port and none of `space`'s does.
 *  @param {Record<string, { port: number }[]>} bySpace @param {number} port @param {string} space */
export function heldElsewhere(bySpace, port, space) {
  const holders = holdersOf(bySpace, port);
  return holders.length > 0 && !holders.includes(space);
}

/** The shares to end now. A share's server is there while something listens on the port and the
 *  scan finds it in the share's space, or herdr-dev.sh announces it there (agent-dev.sh's servers
 *  run under no terminal). Anything else on the port doesn't count: the share ends after the time
 *  a restart gets, or at once when the scan finds the port in another space.
 *  `missing` keeps since when each port has had no server.
 *  @param {Record<string, { owner: string }>} shared @param {Set<number>} listening
 *  @param {Record<string, { port: number }[]>} bySpace @param {Record<string, any[]>} announced
 *  @param {Map<number, number>} missing @param {number} now */
export function endedShares(shared, listening, bySpace, announced, missing, now) {
  const ended = [];
  for (const [key, { owner }] of Object.entries(shared)) {
    const port = Number(key);
    const there = listening.has(port) && (holdersOf(bySpace, port).includes(owner)
      || (announced[owner] ?? []).some((r) => [r.fe, r.be].some((s) => s?.owner && Number(s.port) === port)));
    if (heldElsewhere(bySpace, port, owner)) ended.push(port);
    else if (there) missing.delete(port);
    else if (!missing.has(port)) missing.set(port, now);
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
    const out = await exec("sh", ["-c", SCAN]);
    const result = parseScan(out.stdout, out.stderr);
    if (!result) return;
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
    const listening = new Set(result.listens.map((l) => l.port));
    const announced = /** @type {any} */ (shared(ANNOUNCED)) ?? {};
    for (const port of endedShares(shares(), listening, bySpace, announced, missing, now)) {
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
