// The illustrated header (90 px, by day and by night) and the icons.
import { disc, line, oval, place, rect, sceneSvg, shadow, shape, text, times } from "./scene-kit.js";

export const PB_ICONS = {
  // mdi:space-invaders
  arcade: "M7,6H5V4H7V6M17,6H19V4H17V6M23,12V18H21V14H19V18H17V16H7V18H5V14H3V18H1V12H3V10H5V8H7V6H9V8H15V6H17V8H19V10H21V12H23M15,10V12H17V10H15M7,12H9V10H7V12M11,18H7V20H11V18M17,18H13V20H17V18Z",
  expand: "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse: "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
};

// An arcade room: a cabinet per machine, three at most. `lit`: whether the screen of each is on.
function drawArcade({ lit }) {
  const bricks = (x, y, w, h, colour) => {
    let d = "";
    for (let r = 0; r * 4 < h; r++) {
      d += `M${x} ${y + r * 4}H${x + w}`;
      for (let i = r % 2 ? 4 : 0; i < w; i += 8) d += `M${x + i} ${y + r * 4}v4`;
    }
    return line(d, colour, 0.45);
  };
  const cab = (x, c, d, hi, on, art) => place(x, 82, shadow(0, 0, 21, 0.42) + shape("M-19 0V-34L-16-42L-19-52V-72H17L19-69V-52L16-42L19-34V0Z", d) + shape("M-19 0V-34L-16-42L-19-52V-72H13V-52L10-42L13-34V0Z", c) + rect(-16, -70, 26, 9, on ? hi : "#4b4a63", 1) + line("M-12-65.5H5", on ? "#ffffff" : "#6d6c86", 2.2, 'stroke-dasharray="4 2"') + rect(-15, -58, 24, 18, "#0f0f22", 1.6) + (on ? art : line("M-11-44L-3-54", "#2b2b45", 2)) + shape("M-17-36H11L14-30H-19Z", "#22203a") + line("M-10-33V-38", "#dfe5e9", 1) + disc(-10, -39, 1.8, "#e5383b") + [0, 4, 8].map((q, i) => disc(q, -33, 1.3, on ? ["#ffbf48", "#52eae5", "#ff5188"][i] : "#55546e")).join("") + rect(-9, -23, 13, 15, "#22203a", 1) + rect(-7, -20, 3.6, 5, on ? "#ffbf48" : "#55546e", 0.6) + rect(-1, -20, 3.6, 5, on ? "#ffbf48" : "#55546e", 0.6) + shape("M-19-10H13V-7H-19Z", hi, 'opacity=".8"'));
  const invaders = `<g class="inv">${times(3, (j) => times(5, (i) => rect(-12.6 + i * 4.2, -56 + j * 3.4, 2.8, 2, ["#ff5188", "#ffbf48", "#52eae5"][j])))}</g><g class="ship">${shape("M-4-42.4L-2.4-45L-.8-42.4Z", "#ffffff")}</g><g class="shot">${rect(-2.8, -47, 0.8, 2, "#ffffff")}</g>`;
  const paddles = line("M-3-56V-42", "#4b6a9c", 0.8, 'stroke-dasharray="1.6 1.6"') + `<g class="pad1">${rect(-13, -53, 1.8, 6, "#52eae5")}</g><g class="pad2">${rect(5.2, -49, 1.8, 6, "#ff5188")}</g><g class="ball">${disc(0, -51, 1.4, "#ffffff")}</g>`;
  const road = shape("M-15-46H9V-40H-15Z", "#2f8f55") + shape("M-5-46H-1L6-40H-12Z", "#55546e") + disc(-3, -50, 4, "#ffbf48") + rect(-5.4, -43.4, 4.8, 2.6, "#e5383b", 0.6);
  const CABINETS = [["#c8325f", "#8a1f42", "#ff7ba6", invaders], ["#2f6fb0", "#1f4b7a", "#7fb8f0", paddles], ["#d98a1f", "#9c5f10", "#ffd07a", road]];
  const places = { 1: [402], 2: [379, 425] }[lit.length] || [356, 402, 448];
  const shown = places.map((x, i) => ({ x, on: lit[i], look: CABINETS[i] }));
  const neon = place(298, 30, shape("M-26 10V-10Q-26-16-20-16H20Q26-16 26-10V10Z", "#1b1535", 'opacity=".55"') + text(0, 0, 13, "#ff6fa5", "ARCADE", 'textLength="44" lengthAdjust="spacingAndGlyphs"') + line("M-21 5H21", "#52eae5", 1.6));
  return {
    sky: ["#2b2350", "#3b2c6b"],
    back: rect(0, 0, 520, 82, "#35285f") + bricks(0, 0, 520, 82, "#43357a") + rect(0, 60, 520, 22, "#231b45") + rect(0, 59, 520, 1.6, "#6a56b0"),
    front: `<g class="near">${shown.map(({ x, on, look: [c, d, hi, art] }) => cab(x, c, d, hi, on, art)).join("")}</g>` + `<g class="far">${place(496, 82, shadow(0, 0, 17, 0.4) + rect(-14, -62, 28, 62, "#3f8f7b", 2) + rect(-14, -62, 9, 62, "#6fc0aa", 2) + rect(-11, -56, 22, 26, "#e6f2f6", 1) + times(4, (i) => times(3, (j) => rect(-9 + i * 5, -54 + j * 8, 3.6, 6, ["#e5383b", "#ffbf48", "#3f8fff"][(i + j) % 3], 0.8))) + rect(-9, -22, 18, 7, "#22303a", 1))}</g>` + `<g class="wide">${place(300, 82, shadow(0, 0, 17, 0.4) + rect(-1.8, -18, 3.6, 18, "#8f9aa3") + rect(-9, -2, 18, 2, "#8f9aa3", 1) + oval(0, -20, 14, 3.4, "#8a1f42") + oval(0, -21.6, 14, 3.6, "#d23b6a"))}</g>`,
    ground: rect(0, 82, 520, 8, "#3a2c6e") + times(40, (i) => rect(i * 13 + (i % 2) * 3, 84 + (i % 3) * 1.6, 5, 1.4, ["#ff5188", "#52eae5", "#ffbf48"][i % 3], 0.7)) + rect(0, 82, 520, 0.9, "#6a56b0"),
    // What gives light keeps its colours by night.
    light: (night) => `<g class="wide">${neon}</g><g class="near">` + shown.filter((m) => m.on).map(({ x, look: [, , hi, art] }) => shape(`M${x - 16} 82H${x + 10}L${x + 16} 90H${x - 22}Z`, hi, 'opacity=".35"') +
      (night ? place(x, 82, rect(-15, -58, 24, 18, "#0f0f22", 1.6) + art + rect(-16, -70, 26, 9, hi, 1) + line("M-12-65.5H5", "#ffffff", 2.2, 'stroke-dasharray="4 2"')) : "")).join("") + "</g>",
  };
}

export const arcade = (state) => sceneSvg(drawArcade, state);
