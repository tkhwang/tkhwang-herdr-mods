// tkhwang-orchestrator: the Orchestrator section, the first list of the sidebar, above Spaces
// and Agents. Spaces are where the work is and Agents who does it; an orchestrator is the
// terminal a piece of work is run from: the coding agent it is talked over with, which hands it
// out to agents in the spaces below and keeps track of them. For now it is a terminal like any
// other, with the agent started in it; what more the section does is still to be decided.
//
//   Orchestrator v                          +
//   [C] herdr left pane control tower   6m  >
//       tkhwang-herdr-mods
//
// A terminal is an orchestrator while it has the hc label `orchestrator` (LABEL). herdr-core
// keeps the label with the terminal, so it is still one after a restart, and another program
// finds them with `hc ls --label orchestrator=1`. A row shows what its agent does (the name of its pane, else the
// title the agent set, else its kind), where it is (its space, with the branch there) and its
// state, with the marks and colors a row of the Agents list has; a click goes to it. The pin at
// the right of a hovered row takes the label off: the terminal goes on running where it is.
//
// + opens the menu (this mod again, as a popup with props { menu: true }): a terminal or one of
// the installed agents, started in a new tab of the space named "orchestrator" (HOME; made when
// there is none, where the focused terminal is, as Herdr's own + starts one), or the focused
// terminal, which stays where it is and only gets the label. The popup closes at the click, so
// it only leaves what was picked in the shared REQUEST; the sidebar's copy, which stays, does it.
//
// The same can be asked for by name, from the command palette (mod.json) or a key in keys.json
// ("tkhwang-orchestrator.<command>"), while the sidebar shows: `new` opens the menu, `terminal`
// starts a terminal, `adopt` marks the focused terminal, and `focus` goes to an orchestrator
// (from one, to the next; from elsewhere, to the one that needs you most).
//
// The section is as tall as its rows (up to MOST of them, then it scrolls): it sizes its own
// layout block when its rows change (the boundaries between the lists aren't dragged: the
// layout's `sidebar-lists` isn't resizable). Its name folds it to its header (section-fold.js, shared with Spaces and Agents).
import { View, div, image, svg } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { agents, terminals, panes, spaces, focused, knownAgents, run, hc, theme, shared, setShared, openOverlay, closeOverlay, nextCommand, notify, props, layout } from "herdr";
import { sectionOf, isFolded, fold, unfold, foldMark } from "./section-fold.js";

const MOD = "tkhwang-orchestrator";
const LABEL = "orchestrator";
const HOME = "orchestrator";
const REQUEST = "tkhwang-orchestrator.request";
// A request in REQUEST older than this is not done.
const STALE_MS = 10000;
// How long a new terminal's pane is waited for, to give it the label: TRIES looks, WAIT_MS apart.
const TRIES = 50;
const WAIT_MS = 100;
// The agents Herdr's own + menu last found installed, by machine ("": this computer): shown at
// once while knownAgents() looks again.
const KNOWN = "new-menu.agents";
const MOST = 4;
const GAP = 3;

function find(node, id) {
  if (node?.id === id) return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}

// The layout block's `font_size` (px for the 13 the list's text is drawn at) and `row_scale`
// (every row height times it), as the Spaces and Agents lists take them.
/** @param {string} key */
const own = (key) => {
  const n = Number(props()?.[key]);
  return Number.isFinite(n) && n > 0 ? n : null;
};
/** @param {number} px */
const fs = (px) => {
  const size = own("font_size");
  return size ? (px * size) / 13 : px;
};
/** @param {number} px */
const rowPx = (px) => {
  const scale = own("row_scale");
  return scale ? Math.round(px * scale) : px;
};

// The sidebar's rail goes by its width, as in the Agents list.
const narrow = () => (find(layout(), "sidebar")?.size?.px ?? Infinity) < 160;

const RANK = { blocked: 4, done: 3, working: 2, idle: 1 };
// The Agents list's colors (agents-dev): done green and needs you orange for the marks, each
// kind of agent's own color for the tile its icon sits on.
const GLOW = { done: "#22c55e", blocked: "#f97316" };
const BRAND = { claude: "#d97757", codex: "#7a9dff" };
const tint = (color, aa) => (/^#[0-9a-f]{6}$/i.test(color ?? "") ? color + aa : color);
// A row's background says what its agent does; the current row's is the accent blue its bar has.
function rowTint(current, state, t) {
  if (current) return state === "blocked" ? tint(GLOW.blocked, "40") : tint(t.accent ?? t.working, "38");
  const color = state === "blocked" ? GLOW.blocked : state === "working" ? t.working : state === "done" ? GLOW.done : null;
  return color ? tint(color, "24") : null;
}
const currentBar = (t) => div().absolute().left(0).top(6).bottom(6).w(3).rounded(2).bg(t.accent ?? t.working);

const clean = (s) => (s ?? "").replace(/^[^\p{L}\p{N}]+/u, "").trim();
const plain = (s) => (s ?? "").toLowerCase();
// The title a program set on its terminal, when it says something: a shell's is a path or
// user@host, which doesn't.
function says(title) {
  const raw = title ?? "";
  const live = clean(raw);
  if (!live || live.includes("@") || /^[~/]|^[A-Za-z]:\\/.test(raw.replace(/^[^\p{L}\p{N}~/]+/u, ""))) return "";
  return live;
}
const folderName = (path) => (path ?? "").replace(/[\\/]+$/, "").split(/[\\/]/).pop() ?? "";

function duration(ms) {
  const m = Math.floor(ms / 60000);
  if (m < 1) return "<1m";
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  return h < 24 ? `${h}h` : `${Math.floor(h / 24)}d`;
}

// Goes to an orchestrator's terminal: its pane, or the terminal itself when no pane shows it.
const go = (o) => (o.pane ? run("pane.focus", { pane: o.pane.pane }) : run("terminal.peek", { terminal: o.address }));

// A program's icon from the app's program table: a one-color glyph or a picture.
function icon(p, size, color) {
  if (!p?.icon) return null;
  return p.tint ? svg(p.icon).size(size).flex_none().text_color(color) : image(p.icon).w(size).h(size).flex_none();
}

export default class Orchestrator extends View {
  init(_props, cx) {
    if (props()?.menu) {
      this.known = shared(KNOWN)?.[""] ?? [];
      cx.spawn(async (cx) => {
        try {
          this.known = await knownAgents();
        } catch {
          this.failed = true;
        }
        cx.notify();
      });
      return;
    }
    this.hovered = null;
    this.starting = false; // the menu's request is being read
    this.launching = false; // a start is under way (launch())
    this.fitted = null; // the height the block was last sized to
    cx.timer.every(30000, (cx) => cx.notify()); // how long each has been in its state
    cx.spawn(async (cx) => {
      for (;;) {
        const command = await nextCommand();
        if (command === "new") this.openMenu();
        else if (command === "terminal") await this.launch(cx, {});
        else if (command === "adopt") await this.launch(cx, { adopt: focused()?.terminal ?? null });
        else if (command === "focus") this.visit();
        cx.notify();
      }
    });
  }

  // Sets or takes off a terminal's orchestrator label.
  async mark(address, on) {
    try {
      const r = await hc(["label", address, `${LABEL}=${on ? "1" : ""}`]);
      if (r.code !== 0) throw new Error((r.stderr || r.stdout).trim() || `hc label ended with ${r.code}`);
    } catch (e) {
      notify({ title: "Orchestrator", body: `Could not ${on ? "mark" : "release"} ${address}: ${e?.message ?? e}`, level: "error" });
    }
  }

  // Does what was asked for, one at a time whether it came from the menu or a command: a second
  // start waits for the first, so each finds its own terminal.
  async launch(cx, req) {
    while (this.launching) await cx.sleep(WAIT_MS);
    this.launching = true;
    try {
      await this.start(cx, req);
    } finally {
      this.launching = false;
    }
  }

  // Does what was asked for (the menu's REQUEST, or a command): marks the focused terminal
  // (`adopt`, its address), or starts a terminal (with an agent, given its `argv`) and marks it
  // once its pane is there.
  async start(cx, req) {
    if ("adopt" in req) {
      if (req.adopt) return this.mark(req.adopt, true);
      return notify({ title: "Orchestrator", body: "No terminal is focused: focus the one to use first.", level: "warning" });
    }
    // Its terminal is the one in a pane, and a tab, that weren't there before, in the space
    // named HOME: not one that showed up elsewhere meanwhile.
    const before = new Set(panes().map((p) => p.pane));
    const tabsBefore = new Set(spaces().flatMap((s) => s.tabs.map((tab) => tab.id)));
    const homeTabs = () => new Set(spaces().filter((s) => s.named && s.name === HOME).flatMap((s) => s.tabs.map((tab) => tab.id)));
    const home = spaces().find((s) => s.named && s.name === HOME);
    const what = Array.isArray(req.argv) ? { argv: req.argv } : {};
    if (home) run("tab.new", { space: home.id, ...what });
    else run("space.new", { name: HOME, ...what });
    for (let i = 0; i < TRIES; i++) {
      const mine = homeTabs();
      const made = panes().find((p) => p.terminal && !before.has(p.pane) && !tabsBefore.has(p.tab) && mine.has(p.tab));
      if (made) return this.mark(made.terminal, true);
      await cx.sleep(WAIT_MS);
    }
    notify({ title: "Orchestrator", body: "The new terminal's pane didn't show up, so it isn't marked: focus it and pick \"Use the focused terminal\" from +.", level: "warning" });
  }

  // The orchestrators: the live terminals with the label, oldest first, each with what its row
  // shows.
  orchestrators() {
    const here = focused();
    const allPanes = panes();
    const allSpaces = spaces();
    const live = agents();
    const wrappers = shared("better-spaces.wrappers") ?? {}; // a workbranch task space's name, as the Spaces list gives it
    return terminals()
      .filter((k) => k.state === "live" && k.labels?.[LABEL])
      .sort((a, b) => (a.created_ms ?? 0) - (b.created_ms ?? 0))
      .map((k) => {
        const pane = allPanes.find((p) => p.terminal === k.address) ?? null;
        const agent = live.find((a) => a.address === k.address) ?? null;
        const space = pane ? allSpaces.find((s) => s.tabs.some((tab) => tab.id === pane.tab)) : null;
        const program = agent?.program ?? pane?.program ?? k.program;
        const kind = program?.name || "Terminal";
        const title = says(agent?.title ?? pane?.title);
        const telling = title && plain(title) !== plain(kind) && plain(title) !== plain(program?.key);
        const wr = space ? wrappers[space.id] : null;
        const spaceName = space ? (wr && !space.named ? wr.name : space.name) : "";
        const common = wr?.repos?.length && wr.repos.every((r) => r.branch && r.branch === wr.repos[0].branch) ? wr.repos[0].branch : null;
        // In the orchestrators' own space the space's name says nothing: the folder does.
        const place = space?.named && space.name === HOME ? folderName(pane?.cwd) || spaceName : spaceName;
        return {
          address: k.address,
          pane,
          program,
          state: agent?.status ?? pane?.status ?? null,
          since: agent?.since ?? null,
          name: pane?.name || (telling ? title : kind),
          where: [place, pane?.branch ?? common].filter(Boolean).join(" \u00b7 "),
          current: Boolean(pane?.focused) || (here?.terminal === k.address && !here?.pane),
        };
      });
  }

  // The `focus` command: from an orchestrator to the next one, from elsewhere to the one that
  // needs you most (then done, working, idle; the oldest among equals).
  visit() {
    const list = this.orchestrators();
    if (!list.length) return notify({ title: "Orchestrator", body: "None yet: + in the Orchestrator section starts one.", level: "info" });
    const at = list.findIndex((o) => o.current);
    go(at >= 0 ? list[(at + 1) % list.length] : list.reduce((m, o) => ((RANK[o.state] ?? 0) > (RANK[m.state] ?? 0) ? o : m)));
  }

  openMenu() {
    const known = (shared(KNOWN)?.[""] ?? []).filter((a) => a.installed).length;
    const rows = Math.min(6, Math.max(1, known));
    openOverlay({ mod: MOD, kind: "popup", width: 280, height: 124 + 31 * rows, props: { menu: true } });
  }

  // The + menu. Sizes are Herdr's own + menu's, not the sidebar's.
  menu(t) {
    const pick = (request) => {
      setShared(REQUEST, { ...request, at: Date.now() });
      closeOverlay(props().overlay);
    };
    // A row: with `under`, a second, dim line that says what the row is about.
    const item = (id, pic, name, request, under = "", enabled = true) =>
      h_flex().id(id).h(under ? 44 : 31).px(9).gap(10).rounded(7).items_center().flex_none()
        .text_color(enabled ? t.foreground : t.dim)
        .when(enabled, (el) => el.cursor_pointer().hover((s) => s.bg(t.selected)).on_click(() => pick(request)))
        .child(h_flex().w(14).flex_none().items_center().justify_center().child(pic))
        .child(v_flex().flex_1().min_w(0).gap(1)
          .child(div().min_w(0).truncate().child(name))
          .when(Boolean(under), (el) => el.child(div().min_w(0).truncate().text_size(11).text_color(t.dim).child(under))));
    // The focused terminal, for the last row: which one it is, or why it can't be used.
    const here = focused()?.terminal ?? null;
    const term = here ? terminals().find((k) => k.address === here) : null;
    const already = Boolean(term?.labels?.[LABEL]);
    const pane = term ? panes().find((p) => p.terminal === here) : null;
    const which = !term ? "No terminal is focused"
      : already ? "It already is one"
      : [pane?.program?.name ?? term.program?.name ?? "Terminal", pane?.name || says(pane?.title)].filter(Boolean).join(" \u00b7 ");
    const installed = this.known.filter((a) => a.installed);
    return v_flex().size_full().min_h(0).bg(t.popover).p(5).text_size(12.8)
      .child(item("orc-terminal", svg("icons/shell.svg").size(14), "Terminal", {}))
      .child(div().px(9).pt(8).pb(4).flex_none().text_size(11).text_color(t.dim).child("Start an agent"))
      .child(v_flex().flex_1().min_h(0).overflow_y_scrollbar()
        .children(installed.map((a) => item(`orc-${a.key}`, a.tint ? svg(a.icon).size(14).text_color(t.foreground) : image(a.icon).size(14), a.name, { argv: a.run })))
        .when(installed.length === 0, (el) => el.child(div().px(9).py(6).text_color(t.dim).child(this.failed ? "Could not check installed agents" : "Checking installed agents…"))))
      .child(div().h(1).mx(4).my(5).flex_none().bg(t.border))
      .child(item("orc-adopt", svg("mods/workspace-chrome/pin.svg").size(14), "Use the focused terminal", { adopt: here }, which, Boolean(term) && !already));
  }

  // A state's mark, as the Spaces and Agents lists draw it: working, a blue play; needs you, an
  // orange pause that breathes; done, a green stop; idle, a ring. A terminal with no agent in
  // it has none, and keeps the slot.
  status(t, state, id) {
    const slot = h_flex().w(14).h(14).flex_none().items_center().justify_center();
    const button = (name, color) => svg(`mods/${MOD}/${name}.svg`).size(12).flex_none().text_color(color);
    if (state === "working") return slot.child(button("play", t.working));
    if (state === "blocked")
      return slot.child(div().id(`orc-need-${id}`).flex_none().tooltip("Needs you")
        .loop("opacity", { from: 0.6, to: 1, period: 1400, easing: "ease-in-out" }).child(button("pause", GLOW.blocked)));
    if (state === "done") return slot.child(button("stop", GLOW.done));
    if (state === "idle") return slot.child(div().size(7).flex_none().rounded(4).border(1.5).border_color(t.idle ?? t.dim));
    return slot;
  }

  render(cx) {
    const t = theme();
    if (props()?.menu) return this.menu(t);

    // What the menu asked for, done after this render: shared state must not change during one.
    if (shared(REQUEST) && !this.starting) {
      this.starting = true;
      cx.timer.after(0, (cx) => cx.spawn(async (cx) => {
        try {
          const req = shared(REQUEST);
          setShared(REQUEST, null);
          // An old one was left by a copy that never got to it (the app quit): dropped.
          if (req && Date.now() - (req.at ?? 0) <= STALE_MS) await this.launch(cx, req);
        } finally {
          this.starting = false;
        }
        cx.notify();
      }));
    }

    const rail = narrow();
    const now = Date.now();
    const list = this.orchestrators();

    const section = sectionOf(MOD);
    const headPx = rowPx(31) + 1; // the header and the line under the section
    const shut = isFolded(section, headPx);
    const rowH = rowPx(rail ? 26 : 44);
    const shown = Math.min(list.length, MOST);
    // Open and empty, the section is still taller than its header (the rail's has only a little
    // room under it): at its header's height it would be taken for folded, which hides its +.
    const body = shown ? shown * rowH + (shown - 1) * GAP + rowPx(8) : rail ? rowPx(8) : rowPx(28);
    const fit = headPx + body;
    // As tall as its rows: sized when what it shows changes, not on every render.
    if (shut) this.fitted = null;
    else if (section && this.fitted !== fit) {
      this.fitted = fit;
      if (section.size?.px !== fit) cx.timer.after(0, () => run("layout.resize", { id: section.id, px: fit }));
    }

    const top = list.reduce((m, o) => ((RANK[o.state] ?? 0) > (RANK[m] ?? 0) ? o.state : m), null);

    const row = (o) => {
      const bg = rowTint(o.current, o.state, t);
      if (rail) {
        return h_flex().id(`orc-${o.address}`).relative().rounded(8).h(rowH).px(8).flex_none().items_center().justify_center().gap(4)
          .when(Boolean(bg), (el) => el.bg(bg))
          .when(o.current, (el) => el.child(currentBar(t)))
          .cursor_pointer().hover((s) => s.bg(t.hover)).tooltip(o.name)
          .on_click(() => go(o))
          .child(icon(o.program, 14, t.foreground) ?? div().w(14))
          .child(this.status(t, o.state, o.address));
      }
      const tile = Math.min(22, rowPx(30) - 4);
      const brand = BRAND[o.program?.key] ?? t.foreground;
      const release = div().id(`orc-release-${o.address}`).flex_none().p(2).rounded(4).text_color(t.dim).cursor_pointer()
        .hover((s) => s.bg(t.hover).text_color(t.foreground))
        .tooltip("Take out of Orchestrator (the terminal keeps running)")
        .on_click((_e, cx) => {
          cx.stop_propagation();
          this.hovered = null; // the row goes from under the pointer, and no hover-out comes
          cx.spawn(async (cx) => {
            await this.mark(o.address, false);
            cx.notify();
          });
        })
        .child(svg("mods/workspace-chrome/pin-off.svg").size(13));
      return h_flex().id(`orc-${o.address}`).relative().px(8).h(rowH).flex_none().rounded(8).items_center().gap(9)
        .when(Boolean(bg), (el) => el.bg(bg))
        .when(o.current, (el) => el.child(currentBar(t)))
        .cursor_pointer().hover((s) => s.bg(t.hover))
        .on_hover((on, cx) => {
          if (on) this.hovered = o.address;
          else if (this.hovered === o.address) this.hovered = null;
          cx.notify();
        })
        .on_click(() => go(o))
        .child(div().size(tile).flex_none().rounded(6).flex().items_center().justify_center()
          .bg(tint(brand, "26")).border(1).border_color(tint(brand, "99"))
          .child(icon(o.program, tile - 6, t.foreground) ?? div()))
        .child(v_flex().id(`orc-text-${o.address}`).flex_1().min_w(0).gap(1).tooltip(o.name)
          .child(div().min_w(0).truncate().text_color(o.state === "idle" && !o.current ? t.muted : t.foreground)
            .when(o.current, (el) => el.font_semibold()).child(o.name))
          .when(Boolean(o.where), (el) => el.child(div().min_w(0).truncate().text_size(fs(10.5)).text_color(t.dim).child(o.where))))
        .when(this.hovered === o.address, (el) => el.child(release))
        .when(this.hovered !== o.address && Boolean(o.since), (el) => el.child(div().flex_none().text_size(fs(11)).text_color(t.dim).child(duration(now - o.since))))
        .child(this.status(t, o.state, o.address));
    };

    // The section's name folds it; in the rail, where there is no name, a folded section still
    // has its chevron to open it by.
    const name = h_flex().id("orc-fold").gap(4).items_center()
      .when(Boolean(section), (el) => el.cursor_pointer().hover((s) => s.text_color(t.foreground))
        .tooltip(shut ? "Show the orchestrators" : "Fold")
        .on_click(() => (shut ? unfold(section, { px: fit }) : fold(section, headPx))))
      .when(!rail, (el) => el.child("Orchestrator"))
      .when(Boolean(section) && (!rail || shut), (el) => el.child(foldMark(!shut)));
    const plus = div().id("orc-new").size(26).flex_none().flex().items_center().justify_center().rounded(6).cursor_pointer()
      .hover((s) => s.bg(t.hover).text_color(t.foreground))
      .tooltip("Start an orchestrator")
      .on_click(() => this.openMenu())
      .child(svg("mods/workspace-chrome/plus.svg").size(14));

    // Folded, the header still says the most urgent state under it.
    const urgent = shut && top !== "idle" ? top : null;
    return v_flex().size_full().min_h(0).bg(t.chrome).border_b(1).border_color(t.border).text_size(fs(13))
      .child(h_flex().h(rowPx(31)).flex_none().items_center().text_size(fs(11.5)).font_medium().text_color(t.dim)
        // In the rail a folded section's header is laid out as a rail row is: the chevron where
        // a row has its icon, the state where a row has its mark.
        .when(rail && shut, (el) => el.px(8).justify_center().gap(4).child(name).child(this.status(t, urgent, "top")))
        .when(!(rail && shut), (el) => el.pl(16).pr(10).justify_between()
          .when(!rail, (el) => el.child(name))
          .child(h_flex().flex_none().gap(2).items_center()
            .when(Boolean(urgent), (el) => el.child(this.status(t, urgent, "top")))
            .child(plus))))
      .when(!shut && list.length > 0, (el) => el.child(
        v_flex().id("orc-list").flex_1().min_h(0).px(rail ? 0 : 8).pb(rowPx(8)).gap(GAP).overflow_y_scrollbar().children(list.map(row))))
      .when(!shut && list.length === 0 && !rail, (el) => el.child(
        div().px(16).h(rowPx(28)).flex_none().truncate().text_size(fs(11.5)).text_color(t.dim).child("None yet: + starts one.")));
  }
}
