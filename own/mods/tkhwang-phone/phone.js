// What a phone needs to take over the terminals of this Mac with the Herdr app, over SSH and
// Tailscale, and the switch that keeps the Mac awake meanwhile. Nothing here turns SSH on.
import { exec, hc, setShared, shared } from "herdr";
import { readTailscale } from "./tailscale.js";

const AWAKE = "phone.awake";

// Off desk is one `caffeinate` of its own, which outlives this window and ends after 12 hours.
// It is found again by its whole command line, so no pid is kept that another program could get;
// the odd number of seconds tells it from a caffeinate someone else started.
export const CAFFEINATE = "/usr/bin/caffeinate -i -s -t 43210";
const FIND = `-U "$(id -u)" -xf '${CAFFEINATE}'`;
const SCRIPTS = {
  read: `pgrep ${FIND} >/dev/null`,
  // The braces keep & to the caffeinate alone: a shell left waiting on it would hold up exec.
  on: `pgrep ${FIND} >/dev/null || { nohup ${CAFFEINATE} </dev/null >/dev/null 2>&1 & }`,
  off: `pkill ${FIND}`,
};

/** @param {string} command @param {string[]} args */
const run = (command, args) => exec(command, args, { timeout: 10000 })
  .catch((/** @type {any} */ e) => ({ code: -1, stdout: "", stderr: String(e?.message ?? e) }));

export const awake = () => Boolean(shared(AWAKE));

/** Whether Off desk is on; every copy of the mod learns it. @returns {Promise<boolean>} */
export async function readAwake() {
  const on = (await run("sh", ["-c", SCRIPTS.read])).code === 0;
  if (on !== awake()) setShared(AWAKE, on);
  return on;
}

/** @param {boolean} on @returns {Promise<string | null>} what went wrong */
export async function setAwake(on) {
  await run("sh", ["-c", on ? SCRIPTS.on : SCRIPTS.off]);
  // The new process has its own command line only a moment after it starts.
  for (let i = 0; i < 5; i++) {
    if ((await readAwake()) === on) return null;
    await run("sleep", ["0.1"]);
  }
  return on ? "Couldn't keep this Mac awake" : "Couldn't turn Off desk off";
}

/** @returns {Promise<{ tailscale: "missing" | "off" | "on" | "error", ssh: boolean, core: boolean, address: string | null }>} */
export async function readPhone() {
  const [tailscale, ssh, core, user] = await Promise.all([
    readTailscale(),
    run("/usr/bin/nc", ["-z", "-G", "2", "127.0.0.1", "22"]),
    hc(["server", "status", "--json"]).catch(() => ({ code: -1 })),
    run("id", ["-un"]),
    readAwake(),
  ]);
  const name = user.code === 0 ? user.stdout.trim() : "";
  return {
    // Reading Serve can fail while Tailscale itself is connected, and SSH doesn't use Serve.
    tailscale: tailscale.host ? "on" : tailscale.state,
    ssh: ssh.code === 0,
    core: core.code === 0,
    address: tailscale.host && name ? `${name}@${tailscale.host}` : null,
  };
}

/** @param {string[]} args */
export const openOnMac = (args) => run("open", args);
