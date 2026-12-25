import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../own/mods/tkhwang-ports/main.js", import.meta.url), "utf8")
  .replace(/^import .*;$/gm, "").replace("export default class", "class");
const settle = () => new Promise((resolve) => setImmediate(resolve));

// An element that takes any builder call, and keeps the text of what is put in it.
function element() {
  const texts = [];
  const el = new Proxy({}, {
    get: (_, name) => name === "texts" ? texts : (...args) => {
      if (name === "when" && args[0]) args[1](el);
      if (name === "child" || name === "children") {
        for (const c of [args[0]].flat()) texts.push(...(typeof c === "string" ? [c] : c?.texts ?? []));
      }
      return el;
    },
  });
  return el;
}

function open() {
  const state = { shares: { 3011: {} }, on: true, timers: [], owner: null, answers: null, elsewhere: false };
  const Ports = runInNewContext(source + "\nPorts", {
    View: class {}, div: element, v_flex: element, h_flex: element,
    props: () => ({ space: "s1", port: 3011, overlay: "o1" }), theme: () => ({}), settings: () => ({}), closeOverlay() {},
    sharedPorts: () => new Map([["s1", []]]), serversOf: () => [{ port: 3011, kind: "", by: "node" }],
    listeners: () => ({}), heldElsewhere: () => state.elsewhere,
    shares: () => state.shares, shareUrl: (host, port) => `https://${host}:${port}/`, isShare: Boolean,
    readTailscale: () => {
      const answer = { state: "on", host: "mac", served: new Map(state.on ? [[3011, true]] : []) };
      return state.answers ? new Promise((resolve) => state.answers.push(() => resolve(answer))) : Promise.resolve(answer);
    },
    share: async (_port, owner) => { state.owner = owner; state.on = true; state.shares = { 3011: {} }; return {}; },
    unshare: async () => { state.on = false; state.shares = {}; return {}; },
  });
  const cx = { spawn: (fn) => fn(cx), notify() {}, timer: { after: (_ms, fn) => state.timers.push(() => fn(cx)) } };
  const popup = new Ports();
  popup.init({}, cx);
  const shows = (text) => popup.render(cx).texts.includes(text);
  return { state, popup, cx, shows };
}
const URL_TEXT = "https://mac:3011/";

test("the popup follows a share that ends while it is open", async () => {
  const { state, shows } = open();
  await settle();
  assert.ok(shows(URL_TEXT));
  assert.equal(state.timers.length, 0); // nothing changed: Tailscale isn't asked on every render
  state.on = false;
  state.shares = {};
  shows(URL_TEXT);
  assert.equal(state.timers.length, 1);
  state.timers.shift()();
  await settle();
  assert.ok(!shows(URL_TEXT));
  assert.equal(state.timers.length, 0);
});

test("an answer from before the switch does not undo what the switch shows", async () => {
  const { state, popup, cx, shows } = open();
  await settle();
  state.answers = [];
  popup.read(cx); // still shared when asked
  popup.toggle(false, cx);
  await settle();
  state.answers[1]();
  await settle();
  state.answers[0]();
  await settle();
  assert.ok(!shows(URL_TEXT));
});

test("a share is the clicked badge's space's, and never of another space's server", async () => {
  const { state, popup, cx } = open();
  await settle();
  state.elsewhere = true;
  popup.toggle(true, cx);
  await settle();
  assert.equal(state.owner, null);
  state.elsewhere = false;
  popup.toggle(true, cx);
  await settle();
  assert.equal(state.owner, "s1");
});
