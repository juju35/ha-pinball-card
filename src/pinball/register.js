import { pickerDefine } from "../card-picker.js";
import { PinballCard } from "./card.js";
import { PinballCardEditor } from "./editor.js";
import { PinballMiniCard } from "./mini.js";

const PINBALL_CARD_VERSION = "__VERSION__";

pickerDefine("pinball-card-editor", PinballCardEditor);
for (const [type, Card] of [
  ["pinball-card", PinballCard],
  ["pinball-mini-card", PinballMiniCard],
]) {
  pickerDefine(type, Card);
  (window.customCards ??= []).push({
    type,
    version: PINBALL_CARD_VERSION,
    name: type === "pinball-card" ? "Pinball & Arcade" : "Pinball & Arcade Mini",
    preview: true,
    description: "Track high scores, power and maintenance across arcade machines",
    documentationURL: "https://github.com/juju35/ha-pinball-card",
  });
}

console.info(`%c HA-PINBALL-CARD %c v${PINBALL_CARD_VERSION} `, "background:#7c3aed;color:#fff;font-weight:700", "");
