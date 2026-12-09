# camdeck-site — guide for AI agents

Public website, APK releases and update metadata for CamDeck (`https://camdeck.pages.dev`). The app source is in the
private `Naawaal/CamDeck` repo; never copy private source, keystores, `google-services.json` or secrets here.

## What this repo is

- Static HTML, no build step. Cloudflare Pages deploys `main` as-is. Preview: `python -m http.server 8000`.
- Pages: `index.html`, `features.html`, `changelog.html`, `privacy.html`, `404.html`. Header and footer are repeated
  in each page — change all five together.
- Styles `assets/css/site.css` (tokens mirror the app's `DeckPalette`: ink greys + signal lime `#D7FF3D`), script
  `assets/js/site.js`, icons `assets/img/icons.svg` (sprite, `<use href="/assets/img/icons.svg#name">`), fonts
  self-hosted in `assets/fonts/`. After changing CSS/JS, bump the `?v=N` query on their links in every page.
- Screenshots in `assets/img/screens/` come from the app's golden tests (`.png` + `.webp`). Don't invent UI or claim
  features the app doesn't have (no live video view).

## Release data — owned by the release bot

`version.json`, `data/latest.json` and `data/changelog.json` are written by `scripts/apply-release.mjs`, run by the
private repo's Release workflow when a `vX.Y.Z` tag is pushed (`./tools/release.ps1` there). Don't hand-edit them
or GitHub Releases unless the user asks. `version.json` is read by installed apps: its `apkUrl` must always point at
an APK that exists, so delete an old release only after a newer one is live. See `RELEASE_FROM_PRIVATE.md`.

## Rules

- Don't commit, push, tag or delete releases unless the user asks.
- Keep `_headers` CORS on `/version.json` and `/data/*` (the Android app fetches them).
- Privacy page changes are legal text: show the user the exact wording before publishing.
- Verify in a browser at desktop and mobile widths before finishing; report what you checked.
