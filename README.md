# ha-pinball-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-pinball-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-pinball-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-pinball-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-pinball-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-pinball-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-pinball-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-pinball-card)](https://github.com/juju35/ha-pinball-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-pinball-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/images/icon.svg" alt="Pinball & Arcade" width="120"></p>

<p align="center"><a href="https://buymeacoffee.com/julienstep9">Buy me a coffee</a> · <a href="https://github.com/juju35/ha-pinball-card">Star on GitHub</a></p>

High score, power, energy and next service of each pinball or arcade cabinet.

- **A header that follows the machines**: one cabinet per machine, up to three, lit when it draws power
- **Late services stand out**: in red from the day after, in the header too
- **Details in one click**: a value opens its entity, to read its history or update a helper
- **Mini card**: the header alone; a button unfolds the full card, a click elsewhere folds it back
- No external dependency, and no score stored in the browser

<!-- ha-marketplace:exclude-start -->
## Installation

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-pinball-card&category=plugin)

After the first release, open **Settings → Marketplace → Custom repositories** and add `https://github.com/juju35/ha-pinball-card` as **plugin**. Install **Pinball & Arcade** and restart Home Assistant.

### Manual installation

Copy `pinball-card.js` and the `pinball-card.i18n.*.js` files of the [latest release](https://github.com/juju35/ha-pinball-card/releases/latest) to `www/pinball/`, then add `/local/pinball/pinball-card.js` as a JavaScript module in **Settings → Dashboards → Resources**.

<!-- ha-marketplace:exclude-end -->

## Configuration

Everything is set in the visual editor, machines included (their fields need Home Assistant 2025.7; before, the editor shows the list as YAML). Each machine needs a name; its entities are optional.

```yaml
type: custom:pinball-card
machines:
  - name: Orbit
    score: input_number.orbit_record
    power: sensor.orbit_power
    energy: sensor.orbit_energy
    service: input_datetime.orbit_service
```

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | `Pinball & Arcade` | Card title |
| `machines` | both | | The machines: `name`, then `score` (number), `power` (W), `energy` (kWh) and `service` (date of the next one) |
| `on_power` | both | `5` | Power, in the unit of the sensor, from which a machine is on |
| `illustration` | both | `true` | The illustrated header; `false` for a classic header with a round icon |
| `illustration_theme` | both | `auto` | `auto` (night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | mini | `true` | The button that unfolds the full card |

| Light | Dark |
| --- | --- |
| ![Full](https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/card.png) | ![Full dark](https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/card-dark.png) |
| ![Mini](https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/mini.png) | ![Mini dark](https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/mini-dark.png) |

## Development

Run `npm ci`, `npm run check` and `npm test`. Generate the mock captures with `npm run screenshots`.

[Report a problem](https://github.com/juju35/ha-pinball-card/issues) · [Discussions](https://github.com/juju35/homeassistant-projects/discussions)

## Translations

The card follows the language of Home Assistant across 22 languages (English is bundled; other languages are loaded on demand):

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Serbian (Cyrillic) | `sr` |
| Serbian (Latin) | `sr-Latn` |
| Romanian | `ro` |
| Danish | `da` |
| Swedish | `sv` |
| Bulgarian | `bg` |
| Russian | `ru` |
| Ukrainian | `uk` |
| Hungarian | `hu` |
| Slovak | `sk` |
| Czech | `cs` |
| Slovenian | `sl` |
| Latvian | `lv` |
| Greek | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-pinball-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
