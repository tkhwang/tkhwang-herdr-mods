// panel folder: the one folder the side panels (Files, Changes, Git) show, so the three never
// part ways and none of them jumps with the focus. In a tab it is the main pane's folder: the
// tab's first pane, window 1 of the tab bar's 1 | 2 switch, whichever pane runs the agent.
// The banner at the top of each panel names it large, coarse to fine: the project, then each of
// a workbranch task's repositories with its branch, or the repository over its branch. A click on
// a repository's row, or on a row of the banner's menu (the tab's other panes, any folder on this
// machine), picks that folder for the tab; a pick holds until another one is made, and a picked
// pane that closes hands back to the main pane. A task folder, which is no repository, shows its
// first repository. A tab with no terminal (the Changes diff tab, the file tab) keeps the folder
// it was opened from.
// The banner's text follows the panels' text size (panel-font.js). The same file lives in
// file-icons, files-dev, better-changes and git-graph: keep the copies the same.
import { div, svg } from "gpui-kit";
import { h_flex, v_flex, Popup } from "gpui-base";
import { spaces, panes, machines, shared, setShared, pickFolder, home, exec, settings, notify } from "herdr";
import { panelPx } from "./panel-font.js"; // panel font

// { tab id: { pane } | { cwd } }: the pane, or the folder on this machine, picked for a tab.
// A tab without an entry shows its main pane's folder.
export const PICKS = "panel-folder.picks";

// Drops a folder's trailing separators, but not a root's: "/" stays, and so does a drive root
// such as "C:\" (bare "C:" is that drive's current folder, not its root).
const trim = (cwd) => (/^[A-Za-z]:[\\/]+$/.test(cwd) ? cwd : cwd.replace(/(.)[\\/]+$/, "$1"));
const nameOf = (cwd, on) => (!on && cwd === home() ? "~" : trim(cwd).split(/[\\/]/).pop() || cwd);
const tilde = (cwd, on) => (!on && cwd.startsWith(home() + "/") ? "~" + cwd.slice(home().length) : cwd);

// The shown space and tab, and the tab's terminal panes in pane order (a mod pane, such as a
// diff or the file tab, has no folder).
function shown() {
  const space = spaces().find((s) => s.active) ?? null;
  const tab = space?.tabs?.find((t) => t.active) ?? null;
  const terms = tab ? panes().filter((p) => p.tab === tab.id && p.terminal && p.cwd) : [];
  return { space, tab, terms };
}

// A tab's main pane: its first pane (window 1 of the tab bar's 1 | 2 switch).
export const mainPane = (terms) => terms[0] ?? null;

// Where a tab with no terminal was opened from: the file tab's folder (markdown.js), or the
// repository of the Changes diff tab (better-changes).
function viewerFolder(space, tab) {
  const md = (shared("markdown-tab.tabs") ?? {})[space.id];
  if (md?.tab === tab.id && md.cwd) return { cwd: md.cwd, on: md.on ?? null };
  if (!panes().some((p) => p.tab === tab.id && p.mod === "better-changes")) return null;
  const source = (shared("better-changes.diff-tabs") ?? {})[space.id]?.source;
  return source?.cwd ? { cwd: source.cwd, on: source.on ?? null } : null;
}

// What the panels show now: { cwd, on, tab, pane, viewer }. `pane` is the pane whose folder it
// is (null for a picked folder or a viewer tab); `viewer` marks a tab with no terminal. Null when
// no space is shown, or for a tab with neither a terminal nor a record of where it came from.
export function panelFolder() {
  const { space, tab, terms } = shown();
  if (!space || !tab) return null;
  if (!terms.length) {
    const from = viewerFolder(space, tab);
    return from ? { ...from, tab: tab.id, pane: null, viewer: true } : null;
  }
  const on = space.machine ?? null;
  const pick = (shared(PICKS) ?? {})[tab.id];
  // A picked folder: from the system's folder picker, which only sees this machine (no `on`), or a
  // repository picked in the banner, on the machine it was picked on.
  if (pick?.cwd && (pick.on ?? null) === on) return intoRepo({ cwd: pick.cwd, on, tab: tab.id, pane: null, viewer: false });
  const pane = (pick?.pane && terms.find((p) => p.pane === pick.pane)) || mainPane(terms);
  return intoRepo({ cwd: pane.cwd, on, tab: tab.id, pane: pane.pane, viewer: false });
}

// A workbranch task folder (or `_base`) holds repositories and is none itself: the panels show
// its first repository instead, once the banner has read the folder, and the banner picks another.
function intoRepo(at) {
  const info = infoAt(`${at.on ?? ""}|${at.cwd}`);
  if (!info?.group || trim(info.group) !== trim(at.cwd) || !info.repos?.[0]?.path) return at;
  return { ...at, cwd: info.repos[0].path };
}

// Sets a tab's pick (null: back to its main pane) and drops the picks of tabs that are gone,
// only once every machine's tabs are in, so a machine still loading keeps its picks.
export function setPick(tab, pick) {
  const picks = { ...(shared(PICKS) ?? {}) };
  if (machines().every((m) => m.layout === "ready")) {
    const live = new Set(spaces().flatMap((s) => s.tabs.map((t) => t.id)));
    for (const id of Object.keys(picks)) if (!live.has(id)) delete picks[id];
  }
  if (pick) picks[tab] = pick;
  else delete picks[tab];
  setShared(PICKS, picks);
}


// ── banner ────────────────────────────────────────────────────────────────────
// What the panels show, at the top of each panel, coarse to fine and the same in every case:
// the top row names what holds the repositories (a workbranch task's project, with the task and
// how many repositories it holds, else the folder the repository is in), in a tile of its color
// with its initials, and a row per repository follows, `repo │ branch` (every repository of a task
// in `<project>/<task>/<repo>`, or the project's `_base`), with how far it is ahead of and behind
// its upstream, whether it has uncommitted changes and a rebase or merge in progress. The row of
// the repository the panels show is lit; a click on another shows that one in all three. A folder
// outside a repository has its name over "Not a git repository". A press on the top row opens the
// menu, the same in every case: where the panels are under a heading (the project and task, else
// the folder the repository is in), the folders of the tab's other panes, and "Folder…" to pick
// any folder on this machine. A right press copies a branch. In a tab with no terminal the banner
// only names the folder.

// { "<machine>|<folder>": what git says there }, read by whichever panel draws first, so the
// three show the same thing. See readInfo.
export const INFO = "panel-folder.info";
const KEEP = 40; // folders kept in INFO
// A folder's reading, or null when there is none or it isn't in this shape (an older version's,
// still in the shared state): read again then.
function infoAt(key) {
  const info = (shared(INFO) ?? {})[key];
  return info && typeof info === "object" && Array.isArray(info.repos) ? info : null;
}
const FRESH_MS = 15000; // how long one reading stands
const AGAIN_MS = 2000; // the least time between two readings of one folder
const MAX_REPOS = 8; // repositories read in one task
const ROWS = 4; // repository rows in the banner; the rest are in its menu

// One sh call. A folder in a repository whose folder sits in a workbranch task (two folders under
// the project's .workbranch.config), or a task folder itself, reads every repository of the task
// (`G` the task folder, `P` the project's PROJECT_NAME, else its folder's name); any other folder
// in a repository reads that one; any other folder prints `X`. Per repository (`R` and its folder's
// name, empty outside a task): its top folder, the folder its .git is in (a linked worktree's is
// the main checkout's), the commit, an operation in progress, then `git status`'s branch lines and
// one line per changed file. `M`: the task holds more repositories than were read.
const READ_INFO = [
  'g() { d=$1; shift; git --no-optional-locks -C "$d" "$@"; }',
  'project() { [ -f "$1/.workbranch.config" ] || return 0; p=$(sed -n "s/^PROJECT_NAME[[:space:]][[:space:]]*//p" "$1/.workbranch.config" | head -n 1); [ -n "$p" ] || p=$(cd "$1" && basename "$PWD"); echo "P $p"; }',
  'repo() {',
  '  echo "R $2"',
  '  echo "T $(g "$1" rev-parse --show-toplevel)"',
  '  echo "C $(g "$1" rev-parse --path-format=absolute --git-common-dir)"',
  '  echo "H $(g "$1" rev-parse --short HEAD 2>/dev/null)"',
  '  gd=$(g "$1" rev-parse --absolute-git-dir)',
  '  if [ -d "$gd/rebase-merge" ]; then echo "O REBASE $(cat "$gd/rebase-merge/msgnum" 2>/dev/null)/$(cat "$gd/rebase-merge/end" 2>/dev/null)"',
  '  elif [ -d "$gd/rebase-apply" ]; then echo "O REBASE $(cat "$gd/rebase-apply/next" 2>/dev/null)/$(cat "$gd/rebase-apply/last" 2>/dev/null)"',
  '  elif [ -f "$gd/MERGE_HEAD" ]; then echo "O MERGING"',
  '  elif [ -f "$gd/CHERRY_PICK_HEAD" ]; then echo "O CHERRY-PICK"',
  '  elif [ -f "$gd/REVERT_HEAD" ]; then echo "O REVERTING"',
  '  elif [ -f "$gd/BISECT_LOG" ]; then echo "O BISECTING"; fi',
  '  g "$1" status --porcelain=v2 --branch --untracked-files=all 2>/dev/null',
  '}',
  'group=',
  'if top=$(g . rev-parse --show-toplevel 2>/dev/null); then',
  '  up=$(cd "$top/.." && pwd)',
  '  { [ -f "$up/.workbranch.task" ] || [ -f "$up/../.workbranch.config" ]; } && group=$up',
  'elif [ -f .workbranch.task ] || [ -f ../.workbranch.config ]; then',
  '  group=$(pwd)',
  'fi',
  'if [ -n "$group" ]; then',
  '  project "$group/.."',
  '  echo "G $group"',
  '  n=0',
  '  for d in "$group"/*/ "$group"/.[!.]*/; do',
  '    [ -e "$d.git" ] || continue',
  `    n=$((n+1)); if [ "$n" -gt ${MAX_REPOS} ]; then echo M; break; fi`,
  '    d=${d%/}; repo "$d" "${d##*/}"',
  '  done',
  'elif [ -n "$top" ]; then',
  '  repo . ""',
  'else',
  '  echo X',
  'fi',
].join("\n");

const base = (path) => trim(path).split(/[\\/]/).pop() || path;
const parentOf = (path) => trim(path).replace(/[\\/][^\\/]*$/, "") || "/";
const within = (cwd, top) => Boolean(top) && (trim(cwd) === trim(top) || cwd.startsWith(trim(top) + "/"));

// READ_INFO's output as { project, group, task, more, notGit, repos: [{ name, path, worktree,
// branch, sha, op, ahead, behind, dirty }] }.
function parseInfo(out) {
  const info = { project: null, group: null, task: null, more: false, notGit: false, repos: [] };
  let r = null;
  const done = () => {
    if (!r) return;
    // Outside a task the repository goes by the folder holding its .git (a bare repository: its
    // own folder), so a linked worktree goes by the repository it belongs to.
    const c = r.common ? trim(r.common) : null;
    const main = c && /[\\/]\.git$/.test(c) ? c.replace(/[\\/]\.git$/, "") : null;
    if (!r.name) r.name = base(main ?? (c ? c.replace(/\.git$/, "") : r.path ?? ""));
    r.worktree = Boolean(main && r.path && trim(main) !== trim(r.path));
    delete r.common;
    info.repos.push(r);
    r = null;
  };
  for (const line of out.split("\n")) {
    if (line === "X") info.notGit = true;
    else if (line === "M") info.more = true;
    else if (line.startsWith("P ")) info.project = line.slice(2).trim() || null;
    else if (line.startsWith("G ")) { info.group = line.slice(2); info.task = base(info.group); }
    else if (line.startsWith("R ") || line === "R") {
      done();
      r = { name: line.slice(2), path: null, common: null, branch: null, sha: null, op: null, ahead: 0, behind: 0, dirty: 0 };
    } else if (!r) continue;
    else if (line.startsWith("T ")) r.path = line.slice(2) || null;
    else if (line.startsWith("C ")) r.common = line.slice(2) || null;
    else if (line.startsWith("H ")) r.sha = line.slice(2) || null;
    else if (line.startsWith("O ")) r.op = line.slice(2).replace(/^REBASE \/$/, "REBASE");
    else if (line.startsWith("# branch.head ")) { const b = line.slice(14); r.branch = b === "(detached)" ? null : b; }
    else if (line.startsWith("# branch.ab ")) {
      const [a, b] = line.slice(12).split(" ");
      r.ahead = Math.abs(parseInt(a, 10)) || 0;
      r.behind = Math.abs(parseInt(b, 10)) || 0;
    } else if (line && !line.startsWith("#")) r.dirty++;
  }
  done();
  return info;
}

// When this mod last read each folder, and the folders being read now.
const readAt = new Map();
const reading = new Set();

// Reads a folder again when its reading is old, or when a pane's live branch says a repository
// moved. Never sets shared state in the render itself: the task does, and only on a change.
function readInfo(key, cwd, on, moved, info, cx) {
  if (reading.has(key)) return;
  const age = Date.now() - (readAt.get(key) ?? 0);
  if (age < AGAIN_MS || (info && age < FRESH_MS && !moved)) return;
  reading.add(key);
  cx.spawn(async () => {
    let next = null;
    try {
      const r = await exec("sh", ["-c", READ_INFO], { cwd, on, timeout: 15000 });
      if (r.code === 0) next = parseInfo(r.stdout);
    } catch {
      // No sh (Windows) or an unreachable machine: the banner keeps the folder's name.
    }
    readAt.set(key, Date.now());
    reading.delete(key);
    // A repository of a task that no longer reads as one (removed or renamed): drop what is kept
    // for its task, the task folder's reading too, so a task folder stops showing it and is read
    // again for the repositories it holds now.
    if ((!next || next.notGit) && info?.group && trim(info.group) !== trim(cwd)) {
      const all = shared(INFO) ?? {};
      const kept = Object.entries(all).filter(([k, v]) => !(k.startsWith(`${on ?? ""}|`) && v?.group && trim(v.group) === trim(info.group)));
      if (kept.length !== Object.keys(all).length) setShared(INFO, Object.fromEntries(kept));
      return;
    }
    if (!next) return;
    // A task reads the same from any of its repositories and from its folder: keep it for each of
    // them, so picking one doesn't read again, and a task folder showing its first repository
    // follows what each read of that repository finds.
    const keys = [...new Set([key, ...(next.group ? [next.group, ...next.repos.filter((r) => r.path).map((r) => r.path)].map((p) => `${on ?? ""}|${p}`) : [])])];
    const at = Date.now();
    for (const k of keys) readAt.set(k, at);
    const all = shared(INFO) ?? {};
    if (keys.every((k) => JSON.stringify(all[k] ?? null) === JSON.stringify(next))) return;
    const kept = Object.entries(all).filter(([k]) => !keys.includes(k)).slice(-Math.max(0, KEEP - keys.length));
    setShared(INFO, Object.fromEntries([...kept, ...keys.map((k) => [k, next])]));
  });
}

// A name's color: one of the theme's ansi colors, the same for the same name everywhere. Red is
// left out, as it reads as an error.
const HUES = ["ansi5", "ansi6", "ansi4", "ansi2", "ansi3", "ansi13", "ansi14", "ansi12"];
export function repoHue(t, name) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return t[HUES[h % HUES.length]] ?? t.accent;
}
// A `#rrggbb` color at `alpha` (0 to 1); any other form as it is.
const tint = (color, alpha) =>
  /^#[0-9a-fA-F]{6}$/.test(color ?? "") ? color + Math.round(alpha * 255).toString(16).padStart(2, "0") : color;

// Up to two initials, the first and last words' as better-spaces draws its space avatars:
// "tkhwang-herdr-mods" is "TM", "api" is "A". Kept in step with better-spaces' initials.
function initials(name) {
  const words = (name ?? "").replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  if (!words.length) return "?";
  return ([...words[0]][0] + (words.length > 1 ? [...words.at(-1)][0] : "")).toUpperCase();
}
// The name a space's avatar is drawn from on the left: a workbranch task's repository (one) or
// task folder (several) as better-spaces shares it, unless someone named the space.
function spaceLabel(space) {
  const wr = (shared("better-spaces.wrappers") ?? {})[space.id];
  return wr?.name && !space.named ? wr.name : space.name;
}

// Cuts the middle out of a long branch, where it says least: "feat/right-pane…dropdown".
function middle(text, room) {
  if (!room || text.length <= room) return text;
  const head = Math.ceil((room - 1) / 2), tail = Math.max(0, Math.floor((room - 1) / 2));
  return text.slice(0, head) + "…" + (tail ? text.slice(text.length - tail) : "");
}

// A repository's branch as the banner says it: the branch, a detached HEAD's commit, or nothing.
const branchText = (r) => (r?.branch ? r.branch : r?.sha ? `${r.sha} (detached)` : "");

// The tile and the banner's tint take the space's avatar color and initials, as the space and
// agent lists on the left draw them (better-spaces keeps it in the shared `space.colors`), so both sides of the
// window name the same place in the same color. Kept in step with better-spaces' AVATAR_COLORS.
const AVATAR_COLORS = { ansi6: "#22a99a", ansi3: "#e3814f", ansi4: "#5b8def", ansi5: "#8b7cf6", ansi2: "#3fae6a", ansi1: "#d9649a" };
function spaceColor(t, spaceId) {
  const color = (shared("space.colors") ?? {})[spaceId] ?? "ansi6";
  return color.startsWith("#") ? color : (AVATAR_COLORS[color] ?? t[color] ?? AVATAR_COLORS.ansi6);
}

// Each view drawing a banner has an id of its own: every space has its own side panel, so the
// same panel is drawn several times at once, and state kept under one shared name would have one
// panel close the menu another reopens, or draw with another's width.
const ids = new WeakMap();
let lastId = 0;
export function bannerId(view, name) {
  if (!ids.has(view)) ids.set(view, `${name}-${++lastId}`);
  return ids.get(view);
}
// Per view: the banner's measured width, its height as last drawn, and whether its menu is open.
const widths = new Map();
const heights = new Map();
// The menu's open state lives here alone, with where it was opened (the tab and the folder): a
// press on the top row flips it, a press outside the menu or on one of its rows clears it, and a
// draw anywhere else (another tab or folder, or a moment with no menu to draw, such as a task
// folder turning into its first repository) drops it, so it never opens again by itself. A press
// outside that lands on the top row itself would clear it and flip it back open, so a flip just
// after a clear is dropped.
const open = new Map();
const closedAt = new Map();
const closeMenu = (id, cx) => { if (open.delete(id)) { closedAt.set(id, Date.now()); cx.notify(); } };
const flipMenu = (id, where, cx) => {
  if (open.has(id)) closeMenu(id, cx);
  else if (Date.now() - (closedAt.get(id) ?? 0) > 300) { open.set(id, where); cx.notify(); }
};

const PAD = 10, TILE = 34, NAME = 15, SUB = 12, NOTE = 11, ROW = 26, LEADING = 1.3;
const line = (size) => Math.ceil(panelPx(size) * LEADING);
// The banner's height as `id` last drew it, for a panel that budgets the room under it.
export const bannerHeight = (id) => heights.get(id) ?? 0;

const branchIcon = (color) => svg("mods/workspace-chrome/git-branch.svg").size(panelPx(12)).flex_none().text_color(color);
const chevron = (t) => svg("mods/files/chevron-down.svg").size(panelPx(14)).flex_none().text_color(t.muted);

// How far a repository is from its upstream, and how many files have uncommitted changes.
const status = (t, r) => h_flex().flex_none().gap(6).items_center().text_size(panelPx(NOTE)).text_color(t.muted)
  .when(Boolean(r?.op), (el) => el.child(div().flex_none().px(5).rounded(4).border_1().border_color(t.ansi3 ?? t.accent)
    .text_size(panelPx(10)).font_semibold().text_color(t.foreground).child(r.op)))
  .when(r?.ahead > 0, (el) => el.child(div().child(`↑${r.ahead}`)))
  .when(r?.behind > 0, (el) => el.child(div().child(`↓${r.behind}`)))
  .when(r?.dirty > 0, (el) => el.child(h_flex().flex_none().gap(4).items_center().text_color(t.ansi3 ?? t.accent)
    .child(div().size(7).rounded(4).bg(t.ansi3 ?? t.accent))
    .child(div().child(String(r.dirty)))));

// Copies a branch on a right press.
const copyOnRight = (branch) => (_e, cx) => {
  cx.stop_propagation();
  if (!branch) return;
  cx.write_to_clipboard(branch);
  notify({ title: "Copied", body: branch, level: "success", timeout: 2000 });
};

// The banner at the top of a panel, or null when no folder is shown. `id` keeps each panel's
// elements apart; `cx` is the panel's render context, which reads the folder when it must.
export function contextBanner(t, id, cx) {
  const { space, tab, terms } = shown();
  const now = panelFolder();
  if (!space || !tab || !now) return null;
  const on = now.on ?? null;
  const key = `${on ?? ""}|${now.cwd}`;
  const info = infoAt(key);
  const repos = info?.repos ?? [];
  // A pane's live branch that isn't the one read: read again now.
  const moved = terms.some((p) => p.branch && repos.some((r) => within(p.cwd, r.path) && r.branch && r.branch !== p.branch));
  readInfo(key, now.cwd, on, moved, info, cx);

  const lit = repos.find((r) => within(now.cwd, r.path)) ?? (info?.group ? null : repos[0] ?? null);
  const pane = now.pane ? terms.find((p) => p.pane === now.pane) : null;
  // The same in every case once git has been read: the top row names what holds the
  // repositories (a task's project, else the folder the repository is in) and a row per
  // repository follows. A folder outside a repository, or one not read yet, has its name over its
  // branch instead.
  const listed = repos.length > 0;
  const holder = info?.group ?? parentOf(lit?.path ?? now.cwd);
  const title = !listed ? nameOf(now.cwd, on) : info.group ? (info.project ?? info.task) : nameOf(holder, on);
  const hue = space ? spaceColor(t, space.id) : repoHue(t, title);
  const width = widths.get(id) ?? 0;
  const mono = settings().font_family ?? "JetBrains Mono";

  // Rows: the first ROWS repositories, the lit one always among them.
  let rows = listed ? repos.slice(0, ROWS) : [];
  if (lit && listed && !rows.includes(lit)) rows = [...rows.slice(0, ROWS - 1), lit];
  // The menu: where the panels are (the task's repositories, else the repository or folder
  // shown), the folders of the tab's other panes, and "Folder…" on this machine.
  // The same in every case: a heading (the project and task, else the folder the repository is
  // in), then the repositories under it.
  const shownPath = lit?.path ?? now.cwd;
  const here = info?.group
    ? { title: `${info.project ?? info.task} · ${info.task}`, repos }
    : { title: tilde(parentOf(shownPath), on),
        repos: [{ name: lit?.name ?? nameOf(now.cwd, on), path: shownPath, branch: lit?.branch ?? pane?.branch ?? null, sha: lit?.sha ?? null }] };
  // Every pane folder no menu row selects as it is (a repository row selects its own folder
  // only, so a pane in a folder below one is listed here), but the one shown.
  const rowPaths = new Set(here.repos.filter((r) => r.path).map((r) => trim(r.path)));
  const others = [];
  terms.forEach((p, i) => {
    if (others.some((o) => o.cwd === p.cwd)) return;
    if (trim(p.cwd) === trim(now.cwd) || rowPaths.has(trim(p.cwd))) return;
    others.push({ cwd: p.cwd, n: i + 1, pane: p.pane, branch: p.branch ?? null });
  });
  const menu = !now.viewer && terms.length > 0;
  const where = `${tab.id}|${key}`;
  if (open.has(id) && (!menu || open.get(id) !== where)) open.delete(id);
  const isOpen = open.has(id);

  // The top row: the tile, then the project (a task) or the repository and its branch.
  const pad = Math.ceil(panelPx(PAD));
  const topH = Math.max(Math.ceil(panelPx(TILE)), listed ? line(NAME) + 1 + line(NOTE) : line(NAME) + 2 + line(SUB));
  const branch = listed ? null : branchText(lit) || (pane?.branch ?? "");
  const sub = listed
    ? info.group ? `${info.task} · ${repos.length}${info.more ? "+" : ""} ${repos.length === 1 ? "repo" : "repos"}` : tilde(holder, on)
    : info?.notGit ? "Not a git repository"
    : middle(branch, width ? Math.floor((width - panelPx(PAD + TILE + 10 + 110)) / (panelPx(SUB) * 0.6)) : 0);
  const tip = listed ? tilde(holder, on) : [tilde(lit?.path ?? now.cwd, on), lit?.worktree ? `worktree of ${lit.name}` : null, branch].filter(Boolean).join("\n");
  // A task's top row leaves less under it: its repository rows follow.
  const topBoxH = topH + pad * 2 - (listed ? pad - 6 : 0);
  const top = h_flex().id(`${id}-banner`).w_full().h(topBoxH)
    .flex_none().px(panelPx(12)).gap(panelPx(10)).items_center().text_color(t.foreground).line_height(LEADING)
    .when(isOpen, (el) => el.bg(tint(hue, 0.08)))
    .when(menu, (el) => el.cursor_pointer().hover((s) => s.bg(tint(hue, 0.08))).on_click((_e, cx) => flipMenu(id, where, cx)))
    .tooltip(tip)
    .when(!listed, (el) => el.on_mouse_down("right", copyOnRight(branch)))
    .child(div().size(panelPx(TILE)).flex_none().rounded(8).bg(hue).text_color("#ffffff")
      .flex().items_center().justify_center().font_weight(700).text_size(panelPx(13)).child(initials(space ? spaceLabel(space) : title)))
    .child(v_flex().flex_1().min_w(0).gap(listed ? 1 : 2)
      .child(h_flex().min_w(0).gap(6).items_center()
        .when(Boolean(on), (el) => el.child(div().flex_none().px(5).rounded(4).border_1().border_color(t.border)
          .text_size(panelPx(10)).text_color(t.muted).child(on)))
        .child(div().min_w(0).truncate().font_semibold().text_size(panelPx(NAME)).child(title)))
      .child(listed
        ? div().min_w(0).truncate().text_size(panelPx(NOTE)).text_color(t.dim).child(sub)
        : h_flex().min_w(0).gap(5).items_center().text_size(panelPx(SUB)).text_color(info?.notGit ? t.dim : t.muted)
          .when(Boolean(branch), (el) => el.child(branchIcon(t.muted)))
          .child(div().min_w(0).truncate().when(!info?.notGit, (d) => d.font_family(mono)).child(sub))))
    .when(!listed, (el) => el.child(status(t, lit)))
    .when(menu, (el) => el.child(chevron(t)));

  // A row per repository: `repo │ branch`, the names in one column so the bars line up.
  const rowH = Math.ceil(panelPx(ROW));
  const nameW = Math.min(Math.ceil(Math.max(0, ...rows.map((r) => [...r.name].length)) * panelPx(13) * 0.62) + 2, Math.round((width || 300) * 0.45));
  const indent = Math.ceil(panelPx(12 + TILE + 10)) - 8;
  const room = width ? Math.floor((width - indent - 8 - 20 - nameW - 20 - panelPx(12) - 50) / (panelPx(SUB) * 0.6)) : 0;
  const repoRow = (r, i) => {
    const on_ = r === lit, can = !on_ && !now.viewer && Boolean(r.path);
    const text = branchText(r);
    return h_flex().id(`${id}-repo-${i}`).h(rowH).flex_none().pl(8).pr(6).gap(7).items_center().rounded(6)
      .text_color(t.foreground)
      .when(on_, (el) => el.bg(tint(t.background, 0.8)))
      .when(can, (el) => el.cursor_pointer().hover((s) => s.bg(tint(t.background, 0.45))))
      .tooltip([tilde(r.path ?? "", on), r.worktree ? `worktree of ${r.name}` : null, r.branch].filter(Boolean).join("\n"))
      .on_mouse_down("right", copyOnRight(r.branch))
      .on_click(() => { if (can) pickRepo(tab.id, r.path, on, terms); })
      .child(div().size(7).flex_none().rounded(2).bg(repoHue(t, r.name)))
      .child(div().w(nameW).flex_none().truncate().text_size(panelPx(13)).text_color(on_ ? t.foreground : t.muted)
        .when(on_, (d) => d.font_semibold()).child(r.name))
      .child(div().w(1).h(panelPx(12)).flex_none().bg(t.border))
      .child(h_flex().flex_1().min_w(0).gap(5).items_center().text_size(panelPx(SUB)).text_color(t.muted)
        .when(Boolean(text), (el) => el.child(branchIcon(t.muted)))
        .child(div().min_w(0).truncate().font_family(mono).child(r.branch ? middle(r.branch, room) : text)))
      .child(status(t, r));
  };
  const rowsH = rows.length ? rows.length * rowH + (rows.length - 1) * 2 + 8 : 0;
  const total = topBoxH + rowsH + 1;
  heights.set(id, total);

  const trigger = !menu ? top : Popup.new(`${id}-menu`, top)
    .anchor("top_left")
    .when(isOpen, (el) => el.content(folderMenu(t, id, { tab, terms, on, width, others, here, lit: info?.group ? lit : here.repos[0] })));
  return v_flex().id(`${id}-banner-box`).w_full().h(total).flex_none().border_b(1).border_color(t.border).bg(tint(hue, 0.12))
    .on_size_change((size, cx) => { if (Math.abs((widths.get(id) ?? 0) - size.width) > 1) { widths.set(id, size.width); cx.notify(); } })
    .child(trigger)
    .when(rows.length > 0, (el) => el.child(v_flex().pl(indent).pr(8).pb(8).gap(2).children(rows.map(repoRow))));
}

// Shows a repository in all three panels for the tab: through the pane whose folder it is, if
// one is, else as a picked folder (on the space's machine). The main pane's folder is no pick.
function pickRepo(tab, path, on, terms) {
  const main = mainPane(terms);
  if (main && trim(main.cwd) === trim(path)) return setPick(tab, null);
  const pane = terms.find((p) => trim(p.cwd) === trim(path));
  setPick(tab, pane ? { pane: pane.pane } : { cwd: path, ...(on ? { on } : {}) });
}

// The banner's menu: where the panels are (the task's repositories under the project and task,
// else the repository or folder shown), the folders of the tab's other panes, and "Folder…".
function folderMenu(t, id, { tab, terms, on, width, others, here, lit }) {
  const main = mainPane(terms);
  const close = (cx) => closeMenu(id, cx);
  const heading = (text) => h_flex().h(panelPx(22)).px(8).pt(4).items_center().text_size(panelPx(11)).font_semibold()
    .text_color(t.dim).child(div().min_w(0).truncate().child(text));
  const row = (key, { lit: on_, dot, n, name, branch, tip, pick }) =>
    h_flex().id(`${id}-menu-${key}`).h(panelPx(30)).px(8).gap(7).items_center().rounded(6).text_size(panelPx(12))
      .bg(on_ ? t.selected : t.popover).text_color(t.foreground)
      .when(!on_, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover)))
      .tooltip(tip)
      .on_click((_e, cx) => { if (!on_) pick(); close(cx); })
      .child(div().size(7).flex_none().rounded(2).bg(dot))
      .child(div().w(panelPx(12)).flex_none().text_size(panelPx(11)).text_color(t.dim).child(n ?? ""))
      .child(div().min_w(0).truncate().when(on_, (d) => d.font_semibold()).child(name))
      .child(div().w(1).h(panelPx(11)).flex_none().bg(t.border))
      .child(div().flex_1().min_w(0).truncate().font_family(settings().font_family ?? "JetBrains Mono")
        .text_size(panelPx(11)).text_color(t.dim).child(branch ?? ""));
  const paneOf = (path) => terms.findIndex((p) => trim(p.cwd) === trim(path));
  const items = [
    heading(here.title),
    ...here.repos.map((r, i) => {
      const k = r.path ? paneOf(r.path) : -1;
      return row(`repo-${i}`, {
        lit: r === lit, dot: repoHue(t, r.name), n: k >= 0 ? String(k + 1) : null, name: r.name, branch: branchText(r),
        tip: tilde(r.path ?? "", on), pick: () => pickRepo(tab.id, r.path, on, terms),
      });
    }),
    ...(others.length ? [div().h(1).mx(4).my(2).bg(t.border), heading("Other panes")] : []),
    ...others.map((o, i) => {
      const name = infoAt(`${on ?? ""}|${o.cwd}`)?.repos[0]?.name ?? nameOf(o.cwd, on);
      return row(`pane-${i}`, {
        lit: false, dot: repoHue(t, name), n: String(o.n), name, branch: o.branch,
        tip: `Pane ${o.n} · ${tilde(o.cwd, on)}`,
        // The main pane's folder is no pick: choosing it clears the tab's pick.
        pick: () => setPick(tab.id, o.cwd === main.cwd ? null : { pane: o.pane }),
      });
    }),
  ];
  const list = v_flex().id(`${id}-menu-list`).w(Math.max(220, width || 280)).p(4).gap(2).rounded(8)
    .on_mouse_down_out((_e, cx) => closeMenu(id, cx))
    .border_1().border_color(t.border).bg(t.popover).text_color(t.foreground)
    .children(items);
  if (on) return list;
  const at = tab.id;
  return list
    .when(items.length > 0, (el) => el.child(div().h(1).mx(4).my(2).bg(t.border)))
    .child(h_flex().id(`${id}-other`).h(panelPx(30)).px(8).gap(8).items_center().rounded(6).text_size(panelPx(12)).text_color(t.muted)
      .cursor_pointer().hover((s) => s.bg(t.hover).text_color(t.foreground))
      .tooltip("Show another folder on this machine in Files, Changes and Git")
      .on_click((_e, cx) => {
        close(cx);
        pickFolder({ prompt: "Show" }).then((folder) => { if (folder) setPick(at, { cwd: trim(folder) }); }).catch(() => {});
      })
      .child(svg("mods/files/folder.svg").size(13).flex_none())
      .child("Folder…"));
}
