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

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-pinball-card/main/images/icon.svg" alt="Pinball & Arcade Card" width="120"></p>

Track the high score, power draw, energy use and service date of each cabinet. Tap a value for Home Assistant history or to update a writable helper. No scores are stored in the browser.

## Installation

After release, add this repository as a custom dashboard repository in HACS. For a local build run `npm ci && npm run build`, copy every file from dist to www/pinball and add /local/pinball/pinball-card.js as a JavaScript module.

## Configuration

Use the visual editor for the title, illustration, theme and machines object. Each machine needs a name. All four entity references are optional. Use a power sensor in W, an energy meter in kWh, a number helper for the record and a date helper for service. Set the number helper maximum high enough for the machine.

```yaml
type: custom:pinball-card
machines:
  - name: Orbit
    score: input_number.orbit_record
    power: sensor.orbit_power
    energy: sensor.orbit_energy
    service: input_datetime.orbit_service
```

Use `custom:pinball-mini-card` for a compact header with an expand button. Set `zoom: false` to hide it. Both cards accept `title`, `illustration` and `illustration_theme` (auto, day, night).

| Light | Dark |
| --- | --- |
| ![Full](screenshots/card.png) | ![Full dark](screenshots/card-dark.png) |
| ![Mini](screenshots/mini.png) | ![Mini dark](screenshots/mini-dark.png) |

## Support

[Issues](https://github.com/juju35/ha-pinball-card/issues) · [Discussions](https://github.com/juju35/homeassistant-projects/discussions) · [Buy me a coffee](https://buymeacoffee.com/julienstep9) · [MIT](LICENSE)
