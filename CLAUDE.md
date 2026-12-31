# CLAUDE.md

Guide for working on `ha-pinball-card`, aligned with `juju35/homeassistant-projects` (`docs/NEW-PROJECT.md`).

## Commits & Git

- Conventional Commits in English, imperative, lower case, max 72 chars (`commitlint.config.cjs`).
- Author identity: `juju35 <julienstephan29@gmail.com>`. Never force-push.
- Bump version only when shipped code, translations, or assets change (CI, tests, README, docs: no bump).

## Local Checks

```bash
npm run check
npm test
npx jscpd .
```

Run npm ci, npm run check, npm test and npm run screenshots. Edit src/pinball, keep all 22 translations aligned and never commit dist. Keep package versions and changelog in sync. Follow juju35/homeassistant-projects docs/NEW-PROJECT.md.
