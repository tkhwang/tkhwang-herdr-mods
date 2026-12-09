// panel font: the font, text size and line height the side panels (Files, Changes, Git) and the
// Changes diff tab are drawn in, set once for all of them in Mod settings (⌘⌥,) under
// "Side panel". The tkhwang-panel-font mod holds the settings: it reads them from its mod.json and
// publishes them as the shared "tkhwang-panel-font.look", which each panel reads here as it draws,
// so a change shows in all of them at once. The same file lives in tkhwang-panel-font, file-icons,
// files-dev, better-changes and git-graph: keep the copies the same.
import { shared, setShared, fonts } from "herdr";

export const LOOK = "tkhwang-panel-font.look";
// A setting left out, or one that isn't what it should be. tkhwang-panel-font's mod.schema.json
// says the same, for the settings dialog.
export const DEFAULTS = { font: "", font_size: 13, line_height: 160 };
const LIMITS = { font_size: [9, 24], line_height: [100, 220] };

const within = (value, [min, max], fallback) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;

// The look a settings block asks for: every key present, each within its limits.
export function lookOf(given) {
  const g = given !== null && typeof given === "object" && !Array.isArray(given) ? given : {};
  return {
    font: typeof g.font === "string" ? g.font.trim() : DEFAULTS.font,
    font_size: within(g.font_size, LIMITS.font_size, DEFAULTS.font_size),
    line_height: within(g.line_height, LIMITS.line_height, DEFAULTS.line_height),
  };
}

// Publishes a settings block's look, when it isn't the one out already. Never from a render:
// shared state must not change while the window draws.
export function publishLook(given) {
  const look = lookOf(given);
  if (JSON.stringify(shared(LOOK) ?? null) !== JSON.stringify(look)) setShared(LOOK, look);
}

// The look now. Before tkhwang-panel-font has ever run (and in `herdr-app check`, which starts
// with no shared state), the defaults.
const look = () => lookOf(shared(LOOK));

// The set font when this machine has it; null leaves a panel in Herdr's fonts (the interface font,
// and the terminals' font for code). fonts() is empty where no fonts are loaded
// (`herdr-app check`), so the name is used as given there.
const installed = new Map();
export function panelFont() {
  const name = look().font;
  if (!name) return null;
  if (!installed.has(name)) {
    const list = fonts();
    if (!list.length) return name;
    installed.set(name, list.includes(name));
  }
  return installed.get(name) ? name : null;
}

// The panels' body text size, in px at zoom 1.
export const panelSize = () => look().font_size;

// `px` as it is with the body text at the set size, for a panel written around `base` px body
// text: its other sizes keep their share of it.
export const panelPx = (px, base = DEFAULTS.font_size) => (px * look().font_size) / base;

// The line height as a multiple of the text size (the setting is in percent).
export const panelLeading = () => look().line_height / 100;

// One line of `size` px text, in whole px.
export const panelLine = (size = look().font_size) => Math.ceil((size * look().line_height) / 100);

// A list row (a file, a folder, a commit): a line of body text and 2px above and below it, never
// under `min`.
export const panelRow = (min = 22) => Math.max(min, panelLine() + 4);
