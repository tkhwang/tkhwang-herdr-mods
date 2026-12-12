// section fold: each section of the sidebar (Orchestrator, Spaces, Agents) folds to its header
// and opens again from it, by a click on the section's name, which has a chevron after it as a
// dropdown has: down while the section is open, right while it is folded. The same file lives
// in tkhwang-orchestrator, better-spaces and agents-dev: keep the copies the same.
//
// A section is the layout block that shows the mod, in a column (the sidebar's lists). Folded
// is not a flag of its own: a section is folded while its block is sized in px and no taller
// than its header, which is what fold() does to it. Herdr keeps that size with the layout's
// other clicks, so a folded section is still folded after a restart, and the room it gave up
// goes to the sections still open. The size a block had before it folded is kept in the shared
// "sidebar.unfolded" ({ [block id]: { px } | { weight } }), for unfold() to go back to.
//
// The layout must let a block get that small: its `min` no more than the header's height.
import { svg } from "gpui-kit";
import { layout, run, shared, setShared } from "herdr";

const SIZES = "sidebar.unfolded";
// A weight under this is a block dragged shut: not a size worth going back to.
const LEAST_WEIGHT = 0.2;

function find(node, test, parent = null) {
  if (!node || typeof node !== "object") return null;
  if (test(node, parent)) return node;
  for (const child of node.children ?? []) {
    const found = find(child, test, node);
    if (found) return found;
  }
  return null;
}

/** The block that shows `mod` among a column's children, or null: the mod is shown somewhere a
 *  section can't fold (a pane, an overlay, a row), or there is no window (`herdr-app check`).
 *  @param {string} mod */
export function sectionOf(mod) {
  return find(layout(), (n, parent) => n.type === "block" && n.content?.mod === mod && parent?.type === "column");
}

/** Whether `section` is folded: sized in px, no taller than its header (`head` px, with any
 *  line the mod draws above or below it).
 *  @param {any} section @param {number} head */
export function isFolded(section, head) {
  const px = section?.size?.px;
  return typeof px === "number" && px <= head + 1;
}

/** Folds `section` to its header, remembering the size it had.
 *  @param {any} section @param {number} head */
export function fold(section, head) {
  if (!section?.id || isFolded(section, head)) return;
  const { px, weight } = section.size ?? {};
  const had = typeof px === "number" ? { px } : typeof weight === "number" && weight >= LEAST_WEIGHT ? { weight } : { weight: 1 };
  setShared(SIZES, { ...(shared(SIZES) ?? {}), [section.id]: had });
  run("layout.resize", { id: section.id, px: head });
}

/** Opens `section` again: to `size` when given (a section that sizes itself), else to the size
 *  it had before it folded, else to an even share of the column.
 *  @param {any} section @param {{ px: number } | { weight: number }} [size] */
export function unfold(section, size) {
  if (!section?.id) return;
  const had = size ?? shared(SIZES)?.[section.id];
  const to = typeof had?.px === "number" ? { px: had.px } : typeof had?.weight === "number" ? { weight: had.weight } : { weight: 1 };
  run("layout.resize", { id: section.id, ...to });
}

/** The chevron after a section's name: down while it is open, right while it is folded.
 *  @param {boolean} open @param {number} [size] */
export function foldMark(open, size = 10) {
  return svg(`mods/workspace-chrome/chevron-${open ? "down" : "right"}.svg`).size(size).flex_none();
}
