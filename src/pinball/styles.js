export const PB_CSS = `
:host {
  display: block;
  --accent: #7c3aed;
  --ink: var(--primary-text-color, #1c222b);
  --muted: var(--secondary-text-color, #5a6577);
  --ok: var(--success-color, #1b8a4b);
  --amber: #c26d05;
  --red: #c9332b;
  font: 14px system-ui, -apple-system, sans-serif;
  color: var(--ink);
}
ha-card { display: block; overflow: hidden; position: relative; container: pbcard / inline-size; }
:host::before { content: ""; display: grid; grid-template-columns: minmax(0, 400px); height: 0; }
.dark { --accent: #a78bfa; --ok: #3fbf74; --amber: #f59e0b; --red: #f26b63; }
.tone-ok { --c: var(--ok); }
.tone-amber { --c: var(--amber); }
.tone-alert { --c: var(--red); }
.icon { width: 18px; height: 18px; fill: currentColor; flex: none; }

.banner { position: relative; height: 90px; overflow: hidden; display: flex; align-items: center; padding: 0 12px; gap: 10px; }
.banner .scene { position: absolute; inset: 0 0 auto auto; width: max(100%, 520px); height: 90px; display: block; pointer-events: none; }
/* The title takes 62 % of the card at most: on a narrow one, the cabinets take the place of the vending machine, then
   the neon goes. With the button of the mini card in the corner, they stay clear of it, smaller when room is short. */
@container pbcard (max-width: 560px) {
  .scene .far { display: none; }
  .scene .near { transform: translateX(50px); }
  .scene .wide { transform: translateX(59px); }
  .zoomable .scene .near { transform: none; }
  .zoomable .scene .wide { display: none; }
}
@container pbcard (max-width: 499px) {
  .scene .wide { display: none; }
}
@container pbcard (max-width: 480px) {
  .zoomable .scene .near { transform: translate(177px, 22.96px) scale(.72); }
}
.zoomable .scene .far { display: none; }
/* It stops above the ground bar, which keeps one plain colour. */
.banner .scrim {
  position: absolute; inset: 0 0 8px; pointer-events: none;
  background: linear-gradient(90deg, rgba(255,255,255,.95) 0%, rgba(255,255,255,.8) 38%, rgba(255,255,255,0) 62%);
}
.banner.night .scrim {
  background: linear-gradient(90deg, rgba(28,33,40,.95) 0%, rgba(28,33,40,.8) 38%, rgba(28,33,40,0) 62%);
}
.banner.plain { height: auto; padding: 12px; }
.banner.plain .scrim { display: none; }
.head { position: relative; z-index: 1; display: flex; align-items: center; gap: 10px; min-width: 0; max-width: 62%; padding-bottom: 6px; }
.banner.plain .head { max-width: 100%; padding-bottom: 0; flex: 1; }
.badge {
  width: 40px; height: 40px; border-radius: 50%; flex: none; display: grid; place-items: center;
  color: var(--c, var(--accent)); background: color-mix(in srgb, var(--c, var(--accent)) 16%, transparent);
}
.badge .icon { width: 22px; height: 22px; }
.titles { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.trow { display: flex; align-items: center; gap: 7px; min-width: 0; }
.name { font-size: 16px; font-weight: 700; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.sub { font-size: 12px; line-height: 1.3; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pill {
  display: inline-flex; align-items: center; gap: 5px; padding: 1px 8px; border-radius: 12px; font-size: 11px; font-weight: 600;
  line-height: 16px; white-space: nowrap; flex: none;
  background: color-mix(in srgb, var(--c, var(--accent)) 18%, rgba(255,255,255,.78));
  color: color-mix(in srgb, var(--c, var(--accent)) 72%, #0d2a45);
}
.night .pill {
  background: color-mix(in srgb, var(--c, var(--accent)) 28%, rgba(8,18,38,.55));
  color: color-mix(in srgb, var(--c, var(--accent)) 45%, #ffffff);
}
.dot { width: 6px; height: 6px; border-radius: 50%; background: var(--c, var(--accent)); flex: none; }

.zoom {
  all: unset; position: absolute; z-index: 2; top: 5px; right: 5px; width: 24px; height: 24px; border-radius: 50%;
  display: grid; place-items: center; cursor: pointer; color: #33506b; background: rgba(255,255,255,.55);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.7); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
}
.night .zoom { color: #ffffff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }
.zoom:hover { background: rgba(255,255,255,.75); }
.night .zoom:hover { background: rgba(255,255,255,.22); }
.zoom .icon { width: 16px; height: 16px; }
.zoom:focus-visible, button:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }

.body { padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 10px; }
.tile {
  background: color-mix(in srgb, var(--ink) 4%, transparent);
  border: 1px solid color-mix(in srgb, var(--ink) 9%, transparent);
  border-radius: 10px; padding: 9px 10px; min-width: 0;
}
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(125px, 1fr)); gap: 4px; margin-top: 6px; }
.stats button {
  color: inherit; background: transparent; border: 0; cursor: pointer; font: inherit; border-radius: 8px; text-align: left; padding: 6px;
}
.stats button:hover { background: color-mix(in srgb, var(--accent) 9%, transparent); }
small, strong { display: block; overflow-wrap: anywhere; }
small { color: var(--muted); margin-bottom: 3px; }
strong { font-variant-numeric: tabular-nums; }
.late { color: var(--red); }
.machine { display: flex; align-items: center; gap: 8px; font-weight: 700; }
.lamp { width: 8px; height: 8px; border-radius: 50%; background: color-mix(in srgb, var(--ink) 25%, transparent); }
.lamp.on { background: var(--ok); }

/* The games run on the cabinets that are on. The shot is only there while it flies. */
.shot { opacity: 0; }
@media (prefers-reduced-motion: no-preference) {
  .inv { animation: pb-invade 3s steps(1) infinite; }
  .ship { animation: pb-ship 3s ease-in-out infinite; }
  .shot { animation: pb-shot 3s linear infinite; }
  .ball { animation: pb-ball 3s linear infinite; }
  .pad1 { animation: pb-pad1 3s ease-in-out infinite; }
  .pad2 { animation: pb-pad2 3s ease-in-out infinite; }
}
@keyframes pb-invade {
  0%, 100% { transform: translate(-1.6px, 0); }
  25% { transform: translate(1.8px, 0); }
  50% { transform: translate(1.8px, 1.6px); }
  75% { transform: translate(-1.6px, 1.6px); }
}
@keyframes pb-ship { 0%, 100% { transform: translateX(-5px); } 50% { transform: translateX(6px); } }
@keyframes pb-shot {
  0% { transform: translate(-5px, 0); opacity: 1; }
  45% { transform: translate(-5px, -10px); opacity: 1; }
  50% { transform: translate(-5px, -10px); opacity: 0; }
  51% { transform: translate(6px, 0); opacity: 0; }
  52% { opacity: 1; }
  95% { transform: translate(6px, -10px); opacity: 1; }
  100% { transform: translate(6px, -10px); opacity: 0; }
}
@keyframes pb-ball {
  0%, 100% { transform: translate(-9.6px, 1px); }
  25% { transform: translate(-2.5px, -5px); }
  50% { transform: translate(3.6px, 3px); }
  75% { transform: translate(-2px, 8px); }
}
@keyframes pb-pad1 { 0%, 100% { transform: translateY(1px); } 50% { transform: translateY(4px); } }
@keyframes pb-pad2 { 0%, 100% { transform: translateY(-4px); } 50% { transform: translateY(1px); } }

@container pbcard (max-width: 340px) {
  .head { max-width: 100%; }
  .banner .scene, .banner .scrim { display: none; }
}
`;
