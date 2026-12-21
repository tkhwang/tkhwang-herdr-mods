// Dev server ports under each space, like the herdr TUI sidebar's
// $fe $be $fe_agent $be_agent tokens. A herdr-dev.sh watcher (monask-fullstack)
// writes ~/.local/state/herdr-dev/<folder path>.json every 5 s while one of its
// task's servers listens:
//   { space, base, task, until (epoch s), fe: { port, owner }, be: { port, owner } }
// owner: "user" (a herdr tab or a person), "agent" (agent-dev.sh), or null (off).
// An entry past `until` (its watcher died) is ignored.
import * as fs from "fs/promises";
import { div } from "gpui-kit";
import { h_flex } from "gpui-base";
import { home, shared, setShared, watchFolder } from "herdr";

const portsDir = () => `${home()}/.local/state/herdr-dev`;
const PORTS = "space.ports";

/** @returns {Map<string, any[]>} */
export function sharedPorts() {
  return new Map(Object.entries(shared(PORTS) ?? {}));
}

/** space id -> its entries, sorted by task. Missing folder: none. */
async function readPorts() {
  const dir = portsDir();
  /** @type {Record<string, any[]>} */
  const out = Object.create(null); // a space named "__proto__" stays a plain key
  let names;
  try { names = await fs.readdir(dir); } catch { return out; }
  const records = [];
  for (const name of names.sort()) {
    if (!name.endsWith(".json")) continue;
    try { records.push(JSON.parse(await fs.readFile(`${dir}/${name}`, "utf8"))); } catch { continue; }
  }
  // Entries can expire while the scan waits for the rest of the files.
  const now = Date.now() / 1000;
  for (const r of records) {
    if (!r?.space || !(r.until > now) || !(r.fe?.owner || r.be?.owner)) continue;
    // Share only the fields the lists draw. The watcher renews 'until' every 5 s.
    (out[r.space] ??= []).push({ task: r.task, fe: r.fe, be: r.be });
  }
  for (const list of Object.values(out)) list.sort((/** @type {any} */ a, /** @type {any} */ b) => String(a.task).localeCompare(String(b.task)));
  return out;
}

/** The Spaces list keeps watching even when folded. Both lists redraw on setShared,
 *  so Agents needs no second watch. Publish the first read even when empty to clear
 *  ports saved by a previous session. Poll for expiry and for a folder created later.
 *  @param {import("gpui-kit").AsyncContext} cx */
export function watchPorts(cx) {
  let key = "", watching = false, reading = false, pending = false;
  // A scan can take longer than the timer interval. Publish its result and
  // coalesce all ticks and folder changes during it into one follow-up scan.
  /** @param {import("gpui-kit").AsyncContext} cx */
  const load = (cx) => {
    if (reading) {
      pending = true;
      return;
    }
    reading = true;
    cx.spawn(async () => {
      try {
        do {
          pending = false;
          const next = await readPorts();
          const nextKey = JSON.stringify(next);
          if (key !== nextKey) {
            setShared(PORTS, next);
            key = nextKey;
          }
        } while (pending);
      } finally {
        reading = false;
      }
    });
  };
  /** @param {import("gpui-kit").AsyncContext} cx */
  const refresh = (cx) => {
    load(cx);
    if (watching) return;
    watching = true;
    cx.spawn(async (cx) => {
      try {
        for (;;) {
          await watchFolder(portsDir());
          load(cx);
        }
      } catch {
        watching = false;
      }
    });
  };
  refresh(cx);
  cx.timer.every(5000, refresh);
}

export const PORT_LINE = 20;

// On light sidebar backgrounds the theme's cyan can be too faint for a small label.
/** @param {import("gpui-kit").Color} color @param {string} chrome */
function labelColor(color, chrome) {
  if (!/^#([89a-f][0-9a-f]){3}$/i.test(chrome) || !/^#[0-9a-f]{6}$/i.test(color)) return color;
  const ink = color.replace(/[0-9a-f]{2}/gi, (pair) => Math.round(parseInt(pair, 16) * 0.64).toString(16).padStart(2, "0"));
  return /** @type {import("gpui-kit").Color} */ (ink);
}

/** Keep the ports at the start of each line. The service label carries the
 *  owner's color, the number uses the theme's foreground in both light and dark.
 *  The tooltip spells out ownership even when the colors look alike.
 *  @param {any[]} entries @param {Record<string, string>} theme
 *  @param {{height: number, size: number, indent: number}} style */
export function portLines(entries, theme, { height, size, indent }) {
  const t = /** @type {Record<string, import("gpui-kit").Color>} */ (theme);
  return entries.map((r) => {
    const tip = r.task ? [r.task] : [];
    // Let the indent give way to two five-digit ports on a narrow sidebar.
    const gap = 4;
    const line = h_flex().h(height).flex_none().gap(gap).items_center().text_size(size).overflow_hidden()
      .child(div().w(indent - gap).min_w(0).flex_shrink(1));
    for (const key of ["fe", "be"]) {
      const server = r[key];
      if (!server?.owner) continue;
      const agent = server.owner === "agent";
      const color = (agent ? t.ansi6 : t.ansi5) ?? t.foreground;
      /** @type {import("gpui-kit").Color} */
      const fill = /^#[0-9a-f]{6}$/i.test(color) ? `${color}1a` : t.raised;
      tip.push(`${key === "fe" ? "Frontend" : "Backend"} ${server.port} · ${agent ? "Agent" : "User"}`);
      line.child(h_flex().flex_none().h(height - 3).px(4).gap(3).items_center().rounded(4).bg(fill)
        .child(div().text_size(size * 0.88).font_bold().text_color(labelColor(color, t.chrome)).child(key.toUpperCase()))
        .child(div().font_semibold().text_color(t.foreground).child(String(server.port))));
    }
    return line.tooltip(tip.join("\n"))
      .when(entries.length > 1 && Boolean(r.task), (el) => el.child(div().flex_1().min_w(0).truncate().text_color(t.muted).child(r.task)));
  });
}
