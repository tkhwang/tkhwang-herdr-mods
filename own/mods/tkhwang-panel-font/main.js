// tkhwang-panel-font: where the side panels' font is set. Files (file-icons), Changes
// (better-changes, its diff tab too) and Git (git-graph) are drawn in one font, text size and line
// height, the three settings this mod's mod.schema.json describes: Font, Text size and Line height,
// under "Side panel" in Mod settings (better-config, ⌘⌥,).
//
// It draws nothing and sits in an empty 0px block of the layout. Its settings are the `settings`
// block of its own mod.json, which better-config writes; Herdr starts the mod again whenever that
// file is saved, so each start reads the block and publishes it as the shared
// "tkhwang-panel-font.look" (panel-font.js). Every mod draws again when a shared value changes, so
// the panels, which read the look as they draw, follow at once. The look is kept across restarts,
// so the panels have it before this mod's first start.
import { View, div } from "gpui-kit";
import { readTextFile, appHome } from "herdr";
import { publishLook } from "./panel-font.js";

const NAME = "tkhwang-panel-font";

export default class PanelFont extends View {
  init(_props, cx) {
    cx.spawn(async () => {
      let manifest;
      try {
        manifest = JSON.parse((await readTextFile(`${appHome()}/mods/${NAME}/mod.json`)) ?? "null");
      } catch {
        return;
      }
      // A mod.json that is missing or broken leaves the look as it was; one without a `settings`
      // block (everything reset) is the defaults.
      if (manifest === null || typeof manifest !== "object" || Array.isArray(manifest)) return;
      publishLook(manifest.settings);
    });
  }

  render() {
    return div();
  }
}
