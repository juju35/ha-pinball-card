import assert from "node:assert/strict";
import { test } from "node:test";
import * as csstree from "css-tree";
import { mod } from "./source.mjs";

const { PB_CSS, arcade } = mod;

test("all CSS rules parse cleanly with css-tree", () => {
  const errors = [];
  csstree.parse(PB_CSS, { onParseError: (err) => errors.push(err.message) });
  assert.deepEqual(errors, []);
});

test("charter: no filled buttons, 10 px tiles, 90 px banner, 40 px badge", () => {
  const ast = csstree.parse(PB_CSS);
  let buttonTransparent = false;
  let hoverTintOk = false;
  let tileRadiusOk = false;
  let bannerHeightOk = false;
  let badgeSizeOk = false;

  csstree.walk(ast, {
    visit: "Rule",
    enter(node) {
      const sel = csstree.generate(node.prelude);
      const block = csstree.generate(node.block);
      if (sel === ".stats button" && block.includes("background:transparent")) buttonTransparent = true;
      if (sel === ".stats button:hover" && block.includes("9%")) hoverTintOk = true;
      if (sel === ".tile" && block.includes("border-radius:10px")) tileRadiusOk = true;
      if (sel === ".banner" && block.includes("height:90px")) bannerHeightOk = true;
      if (sel === ".badge" && block.includes("width:40px") && block.includes("height:40px")) badgeSizeOk = true;
    },
  });

  assert.ok(buttonTransparent && hoverTintOk && tileRadiusOk && bannerHeightOk && badgeSizeOk);
});

test("the scene is drawn by day and by night, without round halos, and with ids of its own", () => {
  for (const night of [false, true]) {
    const svg = arcade({ night, uid: "t1", lit: [true, false] });
    assert.ok(svg.includes('id="t1sky"') && !svg.includes("radialGradient"));
    assert.ok(!/undefined|NaN/.test(svg));
    assert.ok(!arcade({ night, uid: "t2", lit: [true, false] }).includes("t1"));
  }
});

test("there is one cabinet per machine, three at most", () => {
  const count = (n) => arcade({ night: false, uid: "t", lit: Array(n).fill(false) }).split("M-19 0V-34L-16-42L-19-52V-72H17").length - 1;
  assert.deepEqual([1, 2, 3].map(count), [1, 2, 3]);
});

test("a cabinet is lit when its machine is on", () => {
  const drawn = [[true, true], [true, false], [false, true], [false, false]].map((lit) => arcade({ night: true, uid: "t", lit }));
  assert.equal(new Set(drawn).size, 4);
});

test("the scene is never enlarged, and the ground bar keeps one plain colour", () => {
  assert.match(PB_CSS, /\.banner \.scene \{[^}]*width: max\(100%, 520px\)/);
  assert.match(PB_CSS.match(/\.banner \.scrim \{([^}]*)\}/)[1], /inset: 0 0 8px;/);
});
