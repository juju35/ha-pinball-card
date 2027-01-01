// What the card knows of the machines. What no entity gives stays null.

const num = (v) => {
  if (v == null || v === "" || typeof v === "boolean") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

const FIELDS = ["score", "power", "energy", "service"];

export function normalizeConfig(config = {}) {
  const machines = (Array.isArray(config.machines) ? config.machines : []).filter((m) => m && typeof m === "object" && m.name);
  return {
    machines,
    illustration: config.illustration !== false,
    illustration_theme: ["day", "night"].includes(config.illustration_theme) ? config.illustration_theme : "auto",
    zoom: config.zoom !== false,
    on_power: num(config.on_power) ?? 5,
    title: config.title || "",
  };
}

export const machineEntities = (machines) => machines.flatMap((m) => FIELDS.map((f) => m[f]).filter(Boolean));

// A day of the browser's calendar, from a date alone or from a moment.
export function dayOf(state) {
  if (!/^\d{4}-\d{2}-\d{2}/.test(state ?? "")) return null;
  const at = new Date(/^\d{4}-\d{2}-\d{2}$/.test(state) ? `${state}T00:00:00` : state.replace(" ", "T"));
  return Number.isNaN(at.getTime()) ? null : new Date(at.getFullYear(), at.getMonth(), at.getDate());
}

// `on` stays null for a machine whose power nobody gives; `late` once the day of its next service is over.
export function readMachine(machine, states = {}, onPower = 5, now = new Date()) {
  const power = num(states[machine.power]?.state);
  const service = dayOf(states[machine.service]?.state);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return {
    name: String(machine.name),
    on: power == null ? null : power >= onPower,
    late: service != null && service < today,
    values: FIELDS.filter((f) => machine[f]).map((kind) => {
      const entity = states[machine[kind]];
      return {
        kind,
        id: machine[kind],
        value: kind === "service" ? service : num(entity?.state),
        unit: entity?.attributes?.unit_of_measurement || "",
      };
    }),
  };
}

export function formatValue({ kind, value, unit }, language) {
  if (value == null) return "—";
  if (kind === "service") return value.toLocaleDateString(language, { dateStyle: "medium" });
  return [value.toLocaleString(language, { maximumFractionDigits: kind === "score" ? 0 : 2 }), unit].filter(Boolean).join(" ");
}
