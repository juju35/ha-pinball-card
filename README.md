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

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-pinball-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

High score, power, energy and next service of each **pinball or arcade cabinet**, under an illustrated arcade that lights up with your machines.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-pinball-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Pinball & Arcade](#pinball--arcade) | `custom:pinball-card` | High score, power, energy and next service of each machine |
| [Pinball & Arcade Mini](#pinball--arcade-mini) | `custom:pinball-mini-card` | The illustrated header, with a zoom to the full card |

| Pinball & Arcade | Pinball & Arcade Mini |
|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/card-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/card.png" alt="Pinball & Arcade card" width="400"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/mini-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/mini.png" alt="Pinball & Arcade Mini card" width="380"></picture> |

## Features

- **Visual editor** for both cards, machines included
- Light and dark themes
- French, English, German, Spanish, Italian, Dutch, European Portuguese, Polish, Serbian (Cyrillic and Latin), Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek
- No external dependency, and no score stored in the browser

### Pinball & Arcade

- **A header that follows the machines**: one cabinet per machine, up to three, lit when it draws power
- **Late services stand out**: in red from the day after, in the header too
- **Details in one click**: a value opens its entity, to read its history or update a helper

### Pinball & Arcade Mini

- The same header, alone
- A button unfolds the full card, and folds it back, as does a click anywhere else

## Supported integrations

The card works with any entity that gives the right value. The usual ones:

| Integration | What the cards read |
|---|---|
| [Input number](https://www.home-assistant.io/integrations/input_number/) | The high score of a machine |
| [Input datetime](https://www.home-assistant.io/integrations/input_datetime/) | The date of its next service |
| Any integration with a smart plug that measures | Power, which tells whether the machine is on, and energy |

## Prerequisites

- Home Assistant 2024.8.0 or newer; 2025.7 to set the machines in the visual editor
- Nothing else is required: the entities of a machine are optional

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-pinball-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-pinball-card` — Category: **Dashboard** (Lovelace)
3. Open **Pinball & Arcade Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace registers the dashboard resource for you (`/local/community/ha-pinball-card/pinball-card.js`); the single file provides both cards.

### Manual

1. Download `pinball-card.js` and the `pinball-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-pinball-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add resource:
   - URL: `/local/pinball-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Everything is set in the visual editor, machines included: their fields need Home Assistant 2025.7; before, the editor shows the list as YAML. Each machine needs a name; its entities are optional.

### Full example

```yaml
type: custom:pinball-card
machines:
  - name: Orbit
    score: input_number.orbit_record
    power: sensor.orbit_power
    energy: sensor.orbit_energy
    service: input_datetime.orbit_service
```

The mini card, `custom:pinball-mini-card`, takes the same options.

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | `Pinball & Arcade` | Card title |
| `machines` | both | | Set in the visual editor from Home Assistant 2025.7, in YAML before. The machines: `name`, then `score` (number), `power` (W), `energy` (kWh) and `service` (date of the next one) |
| `on_power` | both | `5` | Power, in the unit of the sensor, from which a machine is on |
| `illustration` | both | `true` | The illustrated header; `false` for a classic header with a round icon |
| `animations` | both | `true` | The games run on the cabinets whose machine is on. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | `auto` (night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | mini | `true` | The button that unfolds the full card |

## Screenshots

### Pinball & Arcade

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/card.png" alt="Pinball & Arcade" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/card-dark.png" alt="Pinball & Arcade, dark theme" width="400"> |

### Pinball & Arcade Mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/mini.png" alt="Pinball & Arcade Mini" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/mini-dark.png" alt="Pinball & Arcade Mini, dark theme" width="380"> |

### Animations

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/playing.gif" alt="the games run on the cabinets that are on, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/screenshots/playing-dark.gif" alt="the games run on the cabinets that are on, dark" width="380"> |

## How it works

- **On or off**: a machine is on when its power reaches `on_power`. Without a power sensor, the card does not say.
- **Late**: a service is late from the day after its date.
- A value that is missing or unavailable shows as « — », never as zero.

## Development

```bash
npm ci
npm run check        # builds the card and checks the bundle
npm test
npm run screenshots  # the captures, with mock data
```

The source is split into ES modules under `src/` (entry `src/index.js`); `npm run build` assembles them into `dist/pinball-card.js` and one file per language. `dist/` is not committed: the release workflow builds it. The **Screenshots** workflow renders the captures on the pull requests: do not commit them by hand.

### Releasing

1. Bump `version` in `package.json` and run `npm install` for `package-lock.json`
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-pinball-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`)

## Translations

The cards follow the language of Home Assistant (English is bundled; the other languages are loaded on demand). Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски (Serbian, Cyrillic) | `sr` |
| Srpski (Serbian, Latin) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-pinball-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
