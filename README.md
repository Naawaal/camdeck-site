<p align="center">
  <img src="assets/img/icons/icon-192.png" alt="CamDeck" width="88" height="88" />
</p>

<h1 align="center">CamDeck</h1>

<p align="center">
  <strong>Your cameras. Your rules.</strong><br />
  The ad-free Android app for V380, O-KAM Pro / VStarcam, ONVIF and RTSP Wi-Fi cameras.
</p>

<p align="center">
  <a href="https://github.com/Naawaal/camdeck-site/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Naawaal/camdeck-site?style=flat-square&label=release&color=d7ff3d&labelColor=111316" /></a>
  <a href="https://github.com/Naawaal/camdeck-site/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/Naawaal/camdeck-site/total?style=flat-square&color=d7ff3d&labelColor=111316" /></a>
  <img alt="Platform: Android" src="https://img.shields.io/badge/platform-Android-d7ff3d?style=flat-square&labelColor=111316" />
  <img alt="No ads" src="https://img.shields.io/badge/ads-none-d7ff3d?style=flat-square&labelColor=111316" />
</p>

<p align="center">
  <a href="https://github.com/Naawaal/camdeck-site/releases/latest"><b>Download APK</b></a>
  ·
  <a href="https://camdeck.pages.dev/">Website</a>
  ·
  <a href="https://camdeck.pages.dev/features.html">Features</a>
  ·
  <a href="https://camdeck.pages.dev/changelog.html">Changelog</a>
  ·
  <a href="https://camdeck.pages.dev/privacy.html">Privacy</a>
</p>

<p align="center">
  <img src="assets/img/readme-screens.png" alt="CamDeck screens: cameras, camera hub, recordings, add camera and import" />
</p>

## What it does

| | |
| --- | --- |
| **Add any camera** | Paste or scan a device ID, IP address or RTSP link — CamDeck detects the brand. Cameras on your Wi-Fi add in one tap. |
| **Import from your old app** | Sign in once with V380 Pro or O-KAM Pro and every camera on the account comes across. |
| **24/7 SD recording** | Loop recording on the camera’s own microSD card, browsable by day. No DVR, no cloud plan. |
| **Google Drive backup** | Optional. Uses the `drive.file` scope, so CamDeck only sees files it created. |
| **Payment soundbox** | Announces money received in 18 Nepali wallets and digital banks on the camera speaker, in Nepali or English. |
| **Private by design** | No ads. Camera passwords stay in Android Keystore. Account is optional. |

## Install

1. Download the latest **`camdeck-x.y.z.apk`** from [Releases](https://github.com/Naawaal/camdeck-site/releases/latest).
2. Open it and allow installs from your browser or file manager when Android asks.
3. CamDeck checks for new versions itself and offers updates in-app.

Found a bug or have a camera that won’t connect? [Open an issue](https://github.com/Naawaal/camdeck-site/issues/new/choose).

---

## About this repository

This repo is the **public home** of CamDeck: the marketing site, release APKs and update metadata.
The app source lives in a separate private repository.

```
index.html, features.html,      static site pages (no build step)
changelog.html, privacy.html, 404.html
assets/css, assets/js           styles and the small site script
assets/fonts                    self-hosted Geist + Space Grotesk (OFL)
assets/img/screens              app screens from the Flutter golden tests (.png + .webp)
assets/img/icons                favicons and PWA icons
version.json, data/*.json       release contract read by the app and the site
scripts/apply-release.mjs       updates release metadata (run by the private release workflow)
```

### Release contract

`version.json` and `data/latest.json` share one shape. The app fetches `version.json` to offer in-app updates;
the site reads it to point every download button at the newest APK.

```json
{
  "version": "1.0.1",
  "versionCode": 15,
  "minSupportedVersionCode": 1,
  "apkUrl": "https://github.com/Naawaal/camdeck-site/releases/download/v1.0.1/camdeck-1.0.1.apk",
  "pageUrl": "https://camdeck.pages.dev/",
  "changelog": ["…"],
  "forceUpdate": false,
  "publishedAt": "2026-12-09T04:43:42Z"
}
```

Releases are cut in the private repo with `./tools/release.ps1 X.Y.Z`, which tags `vX.Y.Z`; the tag's
workflow builds the APK, creates the GitHub Release here and updates these files. Release notes are shown
on the site and in the app, so write them for users.
See [RELEASE_FROM_PRIVATE.md](RELEASE_FROM_PRIVATE.md) for the full flow.

### Local preview

```bash
npx --yes serve .
# or
python -m http.server 8000
```

### Deploy

Cloudflare Pages, production branch `main`, no build command, output directory `/`.
Details in [DEPLOY.md](DEPLOY.md). `_headers` sets CORS for the release JSON and cache rules for assets.

> Never commit keystores, `google-services.json`, Supabase secrets or private app source here.
