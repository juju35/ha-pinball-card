import assert from "node:assert/strict";
import { test } from "node:test";
import { mod } from "./source.mjs";

const { PB_CSS: css, arcade } = mod;

test("only transforms and opacities move, never against the reduced motion setting", () => {
  const frames = [...css.matchAll(/@keyframes [\w-]+\s*\{((?:[^{}]*\{[^{}]*\})*)/g)].map((m) => m[1]);
  assert.ok(frames.length);
  for (const body of frames) for (const [, name] of body.matchAll(/[{;]\s*([\w-]+):/g)) assert.match(name, /^(transform|opacity)$/);
  const at = css.search(/@media ?\(prefers-reduced-motion: ?no-preference\)/);
  const end = css.indexOf("\n}", at);
  assert.doesNotMatch(css.slice(0, at) + css.slice(end), /animation(-delay)?:/);
});

test("only the cabinets that are on play", () => {
  for (const night of [false, true]) {
    assert.match(arcade({ night, uid: "t", lit: [true, true] }), /class="inv".*class="ball"/s);
    assert.doesNotMatch(arcade({ night, uid: "t", lit: [false, false] }), /class="(inv|ball)"/);
  }
});
