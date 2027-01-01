import { words } from "./base.js";

const EDITOR_DEFAULTS = {
  illustration: true,
  animations: true,
  illustration_theme: "auto",
  on_power: 5,
  zoom: true,
};

export class PinballCardEditor extends HTMLElement {
  set hass(h) {
    this._hass = h;
    if (this.form) this.form.hass = h;
    if (this._lastLang !== h?.language) this.render();
  }

  setConfig(c) {
    this._config = c;
    this.render();
  }

  // Only what differs from the defaults is written in the card's YAML.
  _changed(value) {
    const config = { ...this._config, ...value };
    for (const [key, v] of Object.entries(config)) {
      if (!(key in this._config) && (v === "" || v == null || v === EDITOR_DEFAULTS[key])) delete config[key];
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  render() {
    if (!this._hass || !this._config) return;
    this._lastLang = this._hass.language;
    const t = words(this._hass);
    if (!this.form) {
      this.form = document.createElement("ha-form");
      this.append(this.form);
      this.form.addEventListener("value-changed", (e) => {
        e.stopPropagation();
        this._changed(e.detail.value);
      });
    }
    this.form.hass = this._hass;
    this.form.data = { ...EDITOR_DEFAULTS, ...this._config };
    this.form.computeLabel = (field) => t[`ed_${field.name}`] || t[field.name] || field.name;
    const entity = (key, filter) => ({ label: t[key], selector: { entity: { filter } } });
    // A list of machines, each with its fields. Before Home Assistant 2025.7, the same selector shows the YAML.
    const machines = {
      multiple: true,
      label_field: "name",
      fields: {
        name: { label: t.name, required: true, selector: { text: {} } },
        score: entity("score", { domain: ["input_number", "number", "sensor", "counter"] }),
        power: entity("power", { domain: "sensor", device_class: "power" }),
        energy: entity("energy", { domain: "sensor", device_class: "energy" }),
        service: entity("service", { domain: ["input_datetime", "date", "datetime", "sensor"] }),
      },
    };
    this.form.schema = [
      { name: "title", selector: { text: {} } },
      { name: "machines", selector: { object: machines } },
      { name: "on_power", selector: { number: { min: 0, max: 500, step: 1, mode: "box" } } },
      { name: "illustration", selector: { boolean: {} } },
      { name: "animations", selector: { boolean: {} } },
      {
        name: "illustration_theme",
        selector: { select: { options: ["auto", "day", "night"].map((value) => ({ value, label: t[`theme_${value}`] })) } },
      },
      ...(this.mini ? [{ name: "zoom", selector: { boolean: {} } }] : []),
    ];
  }
}
