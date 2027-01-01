import { CardBase, esc } from "./base.js";
import { formatValue, machineEntities, normalizeConfig, readMachine } from "./model.js";
import { PB_ICONS, arcade } from "./scene.js";
import { PB_CSS } from "./styles.js";

export class PinballCard extends CardBase {
  static prefix = "pb";
  static css = PB_CSS;
  // A service is late from the day after: the card follows the clock.
  static ticks = true;

  static getStubConfig() {
    return { machines: [{ name: "Orbit" }] };
  }

  static getConfigElement() {
    return document.createElement("pinball-card-editor");
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 2 + 2 * (this._config?.machines.length || 1);
  }

  _normalize(config) {
    return normalizeConfig(config);
  }

  _watched() {
    return machineEntities(this._config.machines);
  }

  _act(target) {
    const entityId = target.closest("[data-id]")?.dataset.id;
    if (entityId && this._hass?.states?.[entityId])
      this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const machines = cfg.machines.map((m) => readMachine(m, hass.states, cfg.on_power));
    const known = machines.filter((m) => m.on != null);
    const late = machines.filter((m) => m.late);

    const running = this._t("running", { on: known.filter((m) => m.on).length, total: known.length });
    const pill = late.length ? this._t("overdue") : known.length ? running : `${this._t("machines")} · ${machines.length}`;
    const sub = late.length ? late.map((m) => m.name).join(" · ") : machines.map((m) => m.name).join(" · ");
    const zoomLabel = this._t(this.open ? "zoom_out" : "zoom_in");
    const zoom = this.mini && cfg.zoom ? `<button class="zoom" type="button" title="${zoomLabel}" aria-label="${zoomLabel}" aria-expanded="${this.open}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${this.open ? PB_ICONS.collapse : PB_ICONS.expand}"/></svg></button>` : "";

    this._fill(`${dark ? "dark " : ""}${late.length ? "tone-alert" : ""}`, {
      look: `banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"}${zoom ? " zoomable" : ""}`,
      // A machine whose power is not known is drawn lit.
      art: cfg.illustration ? `${arcade({ night, uid: this._uid, lit: machines.slice(0, 3).map((m) => m.on !== false) })}<div class="scrim"></div>` : "",
      head: `<div class="head"><div class="badge"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${PB_ICONS.arcade}"/></svg></div><div class="titles"><div class="trow"><span class="name">${esc(cfg.title || "Pinball & Arcade")}</span><span class="pill"><span class="dot"></span>${esc(pill)}</span></div><div class="sub">${esc(sub)}</div></div></div>${zoom}`,
      body: this.mini && !this.open ? "" : `<div class="body">${machines.map((m) => this._machine(m, hass.language)).join("")}</div>`,
    });
  }

  _machine(machine, language) {
    const stats = machine.values.map((v) => {
      const late = v.kind === "service" && machine.late;
      return `<button type="button" data-id="${esc(v.id)}"><small>${esc(this._t(v.kind))}${late ? ` · ${esc(this._t("overdue"))}` : ""}</small><strong${late ? ' class="late"' : ""}>${esc(formatValue(v, language))}</strong></button>`;
    });
    const lamp = machine.on == null ? "" : `<span class="lamp${machine.on ? " on" : ""}"></span>`;
    return `<section class="tile"><div class="machine">${lamp}${esc(machine.name)}</div>${stats.length ? `<div class="stats">${stats.join("")}</div>` : ""}</section>`;
  }
}
