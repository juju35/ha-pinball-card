import { arcade } from "./scene.js";
import { reading } from "./model.js";
import { BG_CSS } from "./styles.js";
import { STRINGS } from "./i18n/strings.js";

export const bgWords = (h) => STRINGS[h?.language] || STRINGS[h?.language?.split("-")[0]] || STRINGS.en;

const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");



export class PinballCard extends HTMLElement {
  static getStubConfig() {
    return {
      machines: [{name:"Orbit", score:"input_number.orbit_record", power:"sensor.orbit_power", energy:"sensor.orbit_energy", service:"input_datetime.orbit_service"}]
    };
  }

  static getConfigElement() {
    return document.createElement("pinball-card-editor");
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.open=false;
  }
  setConfig(config){
    if (!Array.isArray(config.machines) || !config.machines.length || config.machines.some(m=>!m?.name)) throw Error("machines[].name");
    this._config=config;
    this.ids=config.machines.flatMap(m=>[m.score,m.power,m.energy,m.service]);
    this._hassSig=null;
    this._render();
  }
  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const ids = this.ids;
    const sig = [hass?.language, Boolean(hass?.themes?.darkMode), ...ids.map((id) => hass?.states?.[id])];
    if (this._hassSig && sig.length === this._hassSig.length && sig.every((v, i) => v === this._hassSig[i])) return;
    this._hassSig = sig;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  connectedCallback() {
    this._render();
  }

  disconnectedCallback() {
  }

  _fill(className, html) {
    const content = `${className}\n${html}`;
    if (content === this._content) return false;
    this._content = content;
    let card = this.shadowRoot.querySelector("ha-card");
    if (!card) {
      this.shadowRoot.innerHTML = `<style>${BG_CSS}</style><ha-card class="${className}">${html}</ha-card>`;
      card = this.shadowRoot.querySelector("ha-card");
      card.addEventListener("click", (ev) => this._onClick(ev));
      return true;
    }
    card.className = className;
    card.innerHTML = html;
    return true;
  }

  _onClick(ev) {
    const zoom = ev.target.closest(".zoom");
    if (zoom) {
      ev.stopPropagation();
      this.open = !this.open;
      this._render();
      if (ev.detail === 0) this.shadowRoot.querySelector(".zoom")?.focus({ preventScroll: true });
      return;
    }
    const id=ev.target.closest("[data-id]")?.dataset.id;
    if(id && this._hass.states[id])this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:id},bubbles:true,composed:true}));
  }
  _render(){
    const c=this._config,h=this._hass;
    if(!c||!h)return;
    const t=bgWords(h);
    const night=c.illustration_theme==="night" || (c.illustration_theme!=="day" && h.themes?.darkMode);
    const compact=this.mini&&!this.open;
    const plain=compact||c.illustration===false;
    const zoom=this.mini&&c.zoom!==false?`<button class="zoom" aria-label="${esc(this.open?t.zoom_out:t.zoom_in)}">${this.open?'−':'＋'}</button>`:'';
    const rows=c.machines.map(m=>{
      const stats=['score','power','energy','service'].filter(k=>m[k]).map(k=>`<button data-id="${esc(m[k])}"><small>${esc(t[k])}</small><strong>${esc(reading(h,m[k],k))}</strong></button>`).join('');
      return `<section class="tile"><b>${esc(m.name)}</b><div class="stats">${stats}</div></section>`;
    }).join('');
    this._fill(h.themes?.darkMode?'dark':'',`<header class="banner ${plain?'plain':''} ${night?'night':''}">${plain?'':arcade(night)+'<div class="scrim"></div>'}<div class="head"><div class="badge"><svg width="26" height="26" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#231d42"/><path fill="#48dfdc" d="M12 9h40l-6 28 7 11v7H11v-7l7-11Z"/><path fill="#261940" d="M18 14h28l-4 22H22Z"/><circle cx="32" cy="24" r="6" fill="#ff5389"/><path stroke="#261940" stroke-width="4" d="M21 47h10m6 0h5"/></svg></div><div class="titles"><div class="name">${esc(c.title||'Pinball & Arcade')}</div><div><span class="pill">${esc(t.machines)} · ${c.machines.length}</span></div></div></div>${zoom}</header>${compact?'':'<div class="body">'+rows+'</div>'}`);
  }
}
