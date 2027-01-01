// Generates light + dark screenshots for ha-pinball-card and the GIF of its header (needs ffmpeg; run in CI by the Screenshots workflow).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { recordGif } from "./gif.mjs";

mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ["--disable-partial-raster"],
});

try {
  const page = await browser.newPage({ viewport: { width: 460, height: 800 } });
  await page.route("https://pinball.test/**", (route) => {
    const file = new URL(route.request().url()).pathname.slice(1);
    if (file.startsWith("pinball-card")) {
      return route.fulfill({ path: `dist/${file}`, contentType: "text/javascript; charset=utf-8" });
    }
    return route.fulfill({
      contentType: "text/html",
      body: `<meta charset="utf-8"><style>
        body { margin: 0; padding: 16px; background: var(--bg, #eef1f5); }
        ha-card { border-radius: 14px; background: var(--card-background-color, #fff); box-shadow: 0 2px 10px rgba(0,0,0,.12); }
      </style><div id="root"></div><script src="/pinball-card.js"></script>`,
    });
  });

  await page.clock.setFixedTime(new Date("2027-01-04T10:00:00Z"));
  await page.goto("https://pinball.test/");
  await page.evaluate(() => {
    customElements.define(
      "ha-card",
      class extends HTMLElement {
        connectedCallback() {
          if (this.shadowRoot) return;
          const root = this.attachShadow({ mode: "open" });
          queueMicrotask(() => root.append(document.createElement("slot")));
        }
      },
    );
  });

  const configDemo = {
    machines: [
      { name: "Orbit 84", score: "sensor.record", power: "sensor.w", energy: "sensor.kwh", service: "sensor.date" },
      { name: "Meteor Club", score: "sensor.best", power: "sensor.off", service: "sensor.next" },
    ],
  };
  const shots=[["card","pinball-card",configDemo],["mini","pinball-mini-card",configDemo],["playing","pinball-card",{ machines: configDemo.machines.map((m) => ({ ...m, power: "sensor.w" })) },3000]];
  // With a period, in ms: a GIF of what moves in the header.
  for (const [name, tag, config, period] of shots) {
    for (const dark of [false, true]) {
      await page.evaluate(
        async ({ tag, config, dark }) => {
          document.body.style.setProperty("--bg", dark ? "#11151b" : "#eef1f5");
          document.body.style.setProperty("--card-background-color", dark ? "#1c2128" : "#ffffff");
          document.body.style.setProperty("--primary-text-color", dark ? "#e6ebf2" : "#1c222b");
          document.body.style.setProperty("--secondary-text-color", dark ? "#9aa6b5" : "#5a6577");
          const el = document.createElement(tag);
          el.setConfig(config);
          el.hass = { language: "en", states: Object.fromEntries([["record","2483500"],["w","128","W"],["kwh","18.4","kWh"],["date","2027-01-15"],["best","95600"],["off","0","W"],["next","2027-02-19"]].map(([key,state,unit])=>["sensor."+key,{state,attributes:{unit_of_measurement:unit}}])), themes: { darkMode: dark } };
          document.getElementById("root").replaceChildren(el);
          await new Promise((r) => setTimeout(r, 80));
          const freeze = (root) => {
            for (const anim of root.getAnimations()) {
              anim.pause();
              anim.currentTime = 0;
            }
            for (const node of root.querySelectorAll("*")) if (node.shadowRoot) freeze(node.shadowRoot);
          };
          freeze(document);
        },
        { tag, config, dark },
      );

      if (period) {
        await recordGif(page, tag, `screenshots/${name}${dark ? "-dark" : ""}.gif`, period);
        continue;
      }
      const out = `screenshots/${name}${dark ? "-dark" : ""}.png`;
      const pixels = await page.locator(tag).screenshot({ animations: "disabled" });
      if (!existsSync(out) || !readFileSync(out).equals(pixels)) writeFileSync(out, pixels);
    }
  }
  await page.close();
} finally {
  await browser.close();
}
