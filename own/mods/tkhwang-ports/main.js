// tkhwang-ports: the popup a click on a port badge opens, in Spaces and in Agents (ports.js).
// It opens the server in the browser here, and shares it with the devices of the tailnet, a phone
// for one, through `tailscale serve` (tailscale.js): the switch turns that on and off, and the
// address under it can be copied. A space with several servers has them all at the top.
//
//   (FE 3011) [BE 5010] :5173
//   Open in browser                localhost:3011
//   Share on Tailscale                        (o )
//   https://mac.tail1234.ts.net:3011/        Copy
//
// Props: space, port. Sharing ends by itself once the server is gone (listeners.js).
import { View, div } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { props, theme, settings, closeOverlay } from "herdr";
import { sharedPorts, serversOf } from "./ports.js";
import { heldElsewhere, listeners } from "./listeners.js";
import { isShare, readTailscale, share, shares, shareUrl, unshare } from "./tailscale.js";

const GET_TAILSCALE = "https://tailscale.com/download/mac";

export default class Ports extends View {
  init(_props, cx) {
    this.port = props()?.port ?? null;
    this.tailscale = null; // not read yet
    this.busy = false;
    this.problem = null; // { port, error, enable }
    this.copied = null; // the port whose address was copied
    this.reads = 0;
    this.shared = Object.keys(shares()).join(); // the shares this.tailscale was read with
    if (props()?.overlay) this.read(cx);
  }

  read(cx) {
    cx.spawn(async (cx) => {
      await this.load();
      cx.notify();
    });
  }

  // Only the newest read counts: one started before a switch may answer after it.
  async load() {
    const read = ++this.reads;
    const tailscale = await readTailscale();
    if (read === this.reads) this.tailscale = tailscale;
  }

  toggle(on, cx) {
    if (this.busy) return;
    const port = this.port;
    const space = props().space;
    // An announcement can outlive its server by some seconds: never share another space's.
    if (on && heldElsewhere(listeners(), port, space)) {
      this.problem = { port, error: `Another space's server has port ${port} now. Share it from there.` };
      cx.notify();
      return;
    }
    this.busy = true;
    this.problem = null;
    this.copied = null;
    cx.notify();
    cx.spawn(async (cx) => {
      try {
        const r = on ? await share(port, space) : await unshare(port);
        if (r.error) this.problem = { ...r, port };
        await this.load();
      } catch (e) {
        this.problem = { port, error: String(e?.message ?? e) };
      } finally {
        this.busy = false;
        cx.notify();
      }
    });
  }

  render(cx) {
    // A share can end while the popup is open (listeners.js): ask Tailscale again, after this render.
    const shared = Object.keys(shares()).join();
    if (shared !== this.shared && !this.busy) {
      this.shared = shared;
      cx.timer.after(0, (cx) => this.read(cx));
    }
    const t = theme();
    const port = this.port;
    const servers = serversOf(sharedPorts().get(props()?.space) ?? []);
    const running = servers.some((s) => s.port === port);
    const ts = this.tailscale;
    const on = isShare(ts?.served.get(port), port);
    const url = on ? shareUrl(ts.host, port) : null;
    const mono = settings().font_family ?? "JetBrains Mono";
    const problem = this.problem?.port === port ? this.problem : null;

    const link = (id, label, action) =>
      div().id(id).flex_none().text_size(12).text_color(t.accent).cursor_pointer()
        .hover((s) => s.opacity(0.75)).on_click(action).child(label);
    const row = (id) => h_flex().id(id).h(34).px(10).gap(8).flex_none().items_center().justify_between().rounded(7);

    const chips = h_flex().id("tp-ports").gap(5).px(6).pb(6).flex_none().flex_wrap().children(servers.map((s) =>
      h_flex().id(`tp-port-${s.port}`).h(22).px(7).gap(4).items_center().rounded(5).border_1()
        .border_color(s.port === port ? t.accent : t.border).bg(s.port === port ? t.selected : t.raised)
        .cursor_pointer().tooltip([s.task, s.by].filter(Boolean).join(" · "))
        .on_click((_e, cx) => { this.port = s.port; cx.notify(); })
        .when(Boolean(s.kind), (el) => el.child(div().text_size(10).font_bold().text_color(t.muted).child(s.kind.toUpperCase())))
        .child(div().text_size(12).font_semibold().child(s.kind ? String(s.port) : `:${s.port}`))));

    const open = row("tp-open").cursor_pointer().hover((s) => s.bg(t.hover))
      .on_click((_e, cx) => { cx.open_url(`http://localhost:${port}/`); closeOverlay(props().overlay); })
      .child("Open in browser")
      .child(div().text_size(11.5).text_color(t.dim).child(`localhost:${port}`));

    const ready = ts?.state === "on" && !this.busy && (on || running);
    const knob = h_flex().w(30).h(17).p(2).flex_none().rounded(9).bg(on ? t.accent : t.input)
      .when(on, (el) => el.justify_end())
      .child(div().size(13).rounded(7).bg(on ? t.accent_foreground : t.foreground));
    const toggle = row("tp-share")
      .when(ready, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => this.toggle(!on, cx)))
      .when(!ready, (el) => el.opacity(0.55))
      .child("Share on Tailscale")
      .child(this.busy ? div().text_size(11.5).text_color(t.dim).child(on ? "Stopping…" : "Starting…") : knob);

    const note = (text, color = t.dim) => div().min_w(0).flex_1().text_size(11.5).text_color(color).child(text);
    const below = h_flex().px(10).pt(2).gap(8).items_start().flex_none();
    if (problem) {
      below.child(note(problem.error, t.blocked))
        .when(Boolean(problem.enable), (el) => el.child(link("tp-enable", "Turn on", (_e, cx) => cx.open_url(problem.enable))));
    } else if (!ts) below.child(note("Asking Tailscale…"));
    else if (ts.state === "missing") {
      below.child(note("Tailscale isn't installed on this computer."))
        .child(link("tp-get", "Get it", (_e, cx) => cx.open_url(GET_TAILSCALE)));
    } else if (ts.state === "off") {
      below.child(note("Tailscale isn't connected. Turn it on, then"))
        .child(link("tp-again", "Try again", (_e, cx) => this.read(cx)));
    } else if (ts.state === "error") below.child(note(ts.error, t.blocked));
    else if (url) {
      below.child(div().id("tp-url").min_w(0).flex_1().truncate().font_family(mono).text_size(11).text_color(t.muted).tooltip(url).child(url))
        .child(link("tp-copy", this.copied === port ? "Copied" : "Copy", (_e, cx) => {
          cx.write_to_clipboard(url);
          this.copied = port;
          cx.notify();
        }));
    } else if (!running) below.child(note("This server has stopped."));
    else below.child(note("Only devices your tailnet lets in can open it, not the internet."));

    return v_flex().size_full().p(6).gap(2).text_size(13).text_color(t.foreground)
      .child(div().px(6).pt(3).pb(5).flex_none().text_size(11.5).text_color(t.dim).child("Dev servers"))
      .child(chips)
      .child(open)
      .child(toggle)
      .child(below);
  }
}
