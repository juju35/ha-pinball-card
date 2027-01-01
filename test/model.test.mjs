import assert from "node:assert/strict";
import { test } from "node:test";
import { mod } from "./source.mjs";

const { dayOf, formatValue, normalizeConfig, readMachine } = mod;
const NOW = new Date(2027, 0, 15, 12);
const states = (o) => Object.fromEntries(Object.entries(o).map(([id, state]) => [id, { state, attributes: id.endsWith("w") ? { unit_of_measurement: "W" } : {} }]));

test("a machine is on above the threshold, and unknown without its power", () => {
  const on = (w, at = 5) => readMachine({ name: "A", power: "s.w" }, states({ "s.w": w }), at, NOW).on;
  assert.deepEqual([on("128"), on("5"), on("0"), on("2"), on("unavailable"), on("6", 10)], [true, true, false, false, null, false]);
  assert.equal(readMachine({ name: "A" }, {}, 5, NOW).on, null);
});

test("a service is late from the day after", () => {
  const late = (d) => readMachine({ name: "A", service: "d" }, states({ d }), 5, NOW).late;
  assert.deepEqual(["2027-01-14", "2027-01-15", "2027-01-16", "unknown", "soon"].map(late), [true, false, false, false, false]);
  assert.equal(late("2027-01-15 08:00:00"), false);
  assert.equal(dayOf("2027-13-45"), null);
});

test("zero is a value, and what is missing is a dash", () => {
  const values = readMachine({ name: "A", power: "s.w", score: "x", energy: "gone" }, states({ "s.w": "0", x: "1234.6" }), 5, NOW).values;
  assert.deepEqual(values.map((v) => formatValue(v, "en")), ["1,235", "0 W", "—"]);
});

test("only named machines are kept", () => {
  assert.deepEqual(normalizeConfig({ machines: [null, "x", {}, { name: "A" }] }).machines, [{ name: "A" }]);
  assert.deepEqual(normalizeConfig({ machines: "x" }).machines, []);
  assert.equal(normalizeConfig({ on_power: "12" }).on_power, 12);
});
