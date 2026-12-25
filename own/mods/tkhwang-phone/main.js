// tkhwang-phone: work on from the phone. The terminals live in herdr-core, so the Herdr app on a
// phone attaches to the same ones over SSH. This is a button at the right of the status bar, and
// the popup it opens, which tells what is still missing for that:
//
//   ● Tailscale                       Connected
//   ○ SSH (Remote Login)                Turn on
//   ● herdr-core                        Running
//   me@mac.tail1234.ts.net                 Copy
//   Off desk: keep this Mac awake          (o )
//
// Turn on only opens System Settings: who may log in to this Mac is decided there. The button has
// a dot while Off desk is on (phone.js).
import { View, div, svg } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { props, theme, settings, openOverlay } from "herdr";
import { awake, openOnMac, readAwake, readPhone, setAwake } from "./phone.js";

const GET_TAILSCALE = "https://tailscale.com/download/mac";
const REMOTE_LOGIN = "x-apple.systempreferences:com.apple.Sharing-Settings.extension?Services_RemoteLogin";
// The popup looks again this often, for what was just turned on in System Settings.
const LOOK_EVERY = 5000;
// The button looks this often: Off desk ends by itself after 12 hours.
const AWAKE_EVERY = 60000;

export default class Phone extends View {
  init(_props, cx) {
    this.popup = Boolean(props()?.overlay);
    this.phone = null; // not read yet
    this.reading = false;
    this.busy = false;
    this.problem = null;
    this.copied = false;
    const look = (cx) => this.look(cx);
    look(cx);
    cx.timer.every(this.popup ? LOOK_EVERY : AWAKE_EVERY, look);
  }

  look(cx) {
    // A read that crosses the switch could show what was before it.
    if (this.reading || this.busy) return;
    this.reading = true;
    cx.spawn(async (cx) => {
      try {
        if (this.popup) this.phone = await readPhone();
        else await readAwake();
      } finally {
        this.reading = false;
        cx.notify();
      }
    });
  }

  toggle(on, cx) {
    if (this.busy) return;
    this.busy = true;
    this.problem = null;
    cx.notify();
    cx.spawn(async (cx) => {
      try {
        this.problem = await setAwake(on);
      } finally {
        this.busy = false;
        cx.notify();
      }
    });
  }

  render() {
    return this.popup ? this.renderPopup() : this.renderButton();
  }

  // Drawn as the status bar beside it (workspace-status).
  renderButton() {
    const t = theme();
    const on = awake();
    return h_flex().size_full().px(14).items_center().justify_end().bg(t.chrome).border_t(1).border_color(t.border)
      .child(h_flex().id("phone-open").gap(6).items_center().text_size(11.8).text_color(on ? t.foreground : t.muted)
        .cursor_pointer().hover((s) => s.text_color(t.foreground))
        .tooltip(on ? "Off desk is on: this Mac stays awake" : "Work on from your phone")
        .on_click(() => openOverlay({ mod: "tkhwang-phone", kind: "popup", width: 340, height: 256 }))
        .when(on, (el) => el.child(div().size(6).rounded(3).bg(t.accent)))
        .child(svg("mods/tkhwang-phone/phone.svg").size(13).flex_none().text_color(on ? t.foreground : t.muted))
        .child("Phone"));
  }

  renderPopup() {
    const t = theme();
    const p = this.phone;
    const on = awake();
    const link = (id, label, action) =>
      div().id(id).flex_none().text_size(12).text_color(t.accent).cursor_pointer()
        .hover((s) => s.opacity(0.75)).on_click(action).child(label);
    const row = (id) => h_flex().id(id).h(30).px(10).gap(8).flex_none().items_center().justify_between().rounded(7);
    const state = (text) => div().flex_none().text_size(11.5).text_color(t.dim).child(text);
    const check = (id, label, ok, right) => row(id)
      .child(h_flex().gap(8).items_center()
        .child(div().size(6).rounded(3).flex_none().bg(!p ? t.dim : ok ? t.done : t.blocked))
        .child(label))
      .child(p ? right : state("Checking…"));

    const tailscale = p?.tailscale === "on" ? state("Connected")
      : p?.tailscale === "missing" ? link("phone-get", "Get it", () => { openOnMac([GET_TAILSCALE]); })
      : link("phone-connect", "Connect", () => { openOnMac(["-a", "Tailscale"]); });
    const ssh = p?.ssh ? state("On") : link("phone-ssh", "Turn on", () => { openOnMac([REMOTE_LOGIN]); });

    const address = row("phone-address");
    if (p?.address) {
      address.child(div().id("phone-host").min_w(0).flex_1().truncate().font_family(settings().font_family ?? "JetBrains Mono")
        .text_size(11).text_color(t.muted).tooltip(p.address).child(p.address))
        .child(link("phone-copy", this.copied ? "Copied" : "Copy", (_e, cx) => {
          cx.write_to_clipboard(p.address);
          this.copied = true;
          cx.notify();
        }));
    } else address.child(state(p ? "The address shows once Tailscale is connected." : ""));

    const knob = h_flex().w(30).h(17).p(2).flex_none().rounded(9).bg(on ? t.accent : t.input)
      .when(on, (el) => el.justify_end())
      .child(div().size(13).rounded(7).bg(on ? t.accent_foreground : t.foreground));
    const offDesk = row("phone-awake")
      .when(!this.busy, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => this.toggle(!on, cx)))
      .when(this.busy, (el) => el.opacity(0.55))
      .child("Off desk: keep this Mac awake")
      .child(knob);

    const note = this.problem ?? (on
      ? "Awake for up to 12 hours. Keep it plugged in, with the lid open."
      : "In the Herdr app on your phone, add this Mac with the address above.");
    return v_flex().size_full().p(6).gap(2).text_size(13).text_color(t.foreground)
      .child(div().px(6).pt(3).pb(3).flex_none().text_size(11.5).text_color(t.dim).child("Work on from your phone"))
      .child(check("phone-tailscale", "Tailscale", p?.tailscale === "on", tailscale))
      .child(check("phone-login", "SSH (Remote Login)", p?.ssh, ssh))
      .child(check("phone-core", "herdr-core", p?.core, state(p?.core ? "Running" : "Not running")))
      .child(address)
      .child(offDesk)
      .child(div().px(10).pt(2).flex_none().text_size(11.5).text_color(this.problem ? t.blocked : t.dim).child(note));
  }
}
