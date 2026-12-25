// Shares a dev server on this computer with the devices of its tailnet, through
// `tailscale serve`: https://<this computer>.<tailnet>.ts.net:<port>/ -> localhost:<port>.
// Never Funnel, so nothing is open to the internet. The shares made here are kept in the
// shared value "space.shares", and only those are ever turned off without a click (listeners.js).
import { exec, shared, setShared } from "herdr";

const SHARES = "space.shares";

// The app from tailscale.com keeps its CLI inside the bundle, off the PATH; TAILSCALE_BE_CLI
// makes that binary act as the CLI and not open the app. `serve` waits for a click in the
// browser when the tailnet has Serve off, so it is stopped after 12 s, which keeps the link it printed.
const CLI = `export TAILSCALE_BE_CLI=1
for c in "$(command -v tailscale)" /usr/local/bin/tailscale /opt/homebrew/bin/tailscale /Applications/Tailscale.app/Contents/MacOS/Tailscale; do
  [ -x "$c" ] && break
  c=
done
[ -n "$c" ] || exit 127
"$c" "$@" </dev/null & p=$!
( sleep 12; kill $p ) >/dev/null 2>&1 & k=$!
wait $p; s=$?
kill $k 2>/dev/null
exit $s`;

/** @param {string[]} args */
const tailscale = (args) => exec("sh", ["-c", CLI, "sh", ...args], { timeout: 20000 })
  .catch((/** @type {any} */ e) => ({ code: -1, stdout: "", stderr: String(e?.message ?? e) }));

/** port -> what `tailscale serve` does with it, from `tailscale serve status --json`.
 *  @param {any} config @returns {Map<number, { targets: string[], https: boolean, funnel: boolean }>} */
export function parseServe(config) {
  const served = new Map();
  const at = (/** @type {string | number} */ port) => {
    const n = Number(port);
    if (!served.has(n)) served.set(n, { targets: [], https: false, funnel: false });
    return served.get(n);
  };
  const portOf = (/** @type {string} */ host) => host.slice(host.lastIndexOf(":") + 1);
  // Foreground: what a `tailscale serve` without --bg serves while it runs.
  for (const part of [config, ...Object.values(config?.Foreground ?? {})]) {
    for (const [port, tcp] of Object.entries(part?.TCP ?? {})) at(port).https = Boolean(tcp?.HTTPS);
    for (const [host, web] of Object.entries(part?.Web ?? {})) {
      for (const [path, handler] of Object.entries(web?.Handlers ?? {})) {
        at(portOf(host)).targets.push(`${path} ${handler?.Proxy ?? ""}`);
      }
    }
    for (const [host, on] of Object.entries(part?.AllowFunnel ?? {})) if (on) at(portOf(host)).funnel = true;
  }
  return served;
}

/** True when `entry` is exactly what share() sets up for this port.
 *  @param {{ targets: string[], https: boolean, funnel: boolean } | undefined} entry @param {number} port */
export function isShare(entry, port) {
  return Boolean(entry?.https && !entry.funnel && entry.targets.length === 1
    && new RegExp(`^/ http://(localhost|127\\.0\\.0\\.1):${port}/?$`).test(entry.targets[0]));
}

/** @returns {Promise<{ state: "missing" | "off" | "on" | "error", host?: string, served: ReturnType<typeof parseServe>, error?: string }>} */
export async function readTailscale() {
  const none = new Map();
  const status = await tailscale(["status", "--json"]);
  if (status.code === 127) return { state: "missing", served: none };
  let s;
  try { s = JSON.parse(status.stdout); } catch { return { state: "off", served: none }; }
  const host = String(s.Self?.DNSName ?? "").replace(/\.$/, "");
  if (s.BackendState !== "Running" || !host) return { state: "off", served: none };
  const serve = await tailscale(["serve", "status", "--json"]);
  try {
    if (serve.code !== 0) throw new Error(serve.stderr.trim());
    return { state: "on", host, served: parseServe(JSON.parse(serve.stdout.trim() || "{}")) };
  } catch (e) {
    return { state: "error", host, served: none, error: `Couldn't read Tailscale Serve: ${/** @type {any} */ (e).message}` };
  }
}

/** The shares made here. @returns {Record<string, { url: string, owner: string }>} */
export const shares = () => /** @type {any} */ (shared(SHARES)) ?? {};

/** @param {number} port @param {{ url: string, owner: string } | null} share */
function record(port, share) {
  const next = { ...shares() };
  if (share) next[port] = share;
  else delete next[port];
  setShared(SHARES, next);
}

/** @param {string} host @param {number} port */
export const shareUrl = (host, port) => `https://${host}:${port}/`;

const DOWN = { missing: "Tailscale isn't installed", off: "Tailscale isn't connected", error: "Couldn't read Tailscale Serve" };

/** Turns sharing on. `owner`: the space whose server it is.
 *  `enable`: the page that turns Serve on for the tailnet.
 *  @param {number} port @param {string} owner @returns {Promise<{ url?: string, error?: string, enable?: string }>} */
export async function share(port, owner) {
  const before = await readTailscale();
  if (before.state !== "on" || !before.host) return { error: before.error ?? DOWN[/** @type {"off"} */ (before.state)] };
  const url = shareUrl(before.host, port);
  const entry = before.served.get(port);
  if (isShare(entry, port)) return { url }; // set up by hand: leave it to the person to turn off
  if (entry) return { error: `Tailscale already serves something else on port ${port}` };
  // Recorded first: closing the popup drops this call, and Tailscale may have set the share up by
  // then. One recorded for nothing ends like any other.
  record(port, { url, owner });
  const r = await tailscale(["serve", "--bg", "--yes", `--https=${port}`, `http://localhost:${port}`]);
  const after = await readTailscale();
  if (isShare(after.served.get(port), port)) return { url };
  if (after.state === "on") record(port, null); // else it may be up: leave it to the scan
  const said = `${r.stdout}\n${r.stderr}`;
  const enable = said.match(/https:\/\/login\.tailscale\.com\/\S+/)?.[0];
  if (enable) return { error: "Serve is off for this tailnet", enable };
  return { error: said.trim().split("\n").pop() || "tailscale serve didn't start" };
}

/** Turns sharing off, unless Tailscale serves something else on that port by now.
 *  @param {number} port @returns {Promise<{ error?: string }>} */
export async function unshare(port) {
  const before = await readTailscale();
  if (before.state !== "on") return { error: before.error ?? DOWN[/** @type {"off"} */ (before.state)] };
  if (isShare(before.served.get(port), port)) {
    const r = await tailscale(["serve", "--yes", `--https=${port}`, "off"]);
    const after = await readTailscale();
    if (after.state !== "on" || isShare(after.served.get(port), port)) {
      return { error: r.stderr.trim().split("\n").pop() || "tailscale serve didn't stop" };
    }
  }
  if (shares()[port]) record(port, null);
  return {};
}
