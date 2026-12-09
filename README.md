# CamDeck (public)

Public marketing and download site for **CamDeck** (`com.nawaal.camdeck`).

> **Repo name:** GitHub already has private `Naawaal/CamDeck`, so this public
> site lives at **`Naawaal/camdeck-site`** (GitHub names are case-insensitive).

This repository is intentionally separate from the private app source. It hosts:

- Landing / features / privacy / changelog pages
- `version.json` — machine-readable release contract for in-app updates
- GitHub Release APK assets (published by the private app’s release workflow)

## Site

Static HTML. Deploy with **Cloudflare Pages**:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | *(empty)* |
| Build output directory | `/` (repo root) |

After the first deploy, set the Flutter app’s manifest URL to:

`https://<your-pages-host>/version.json`

## Release contract

`version.json` and `data/latest.json` share the same shape:

```json
{
  "version": "1.0.0",
  "versionCode": 14,
  "minSupportedVersionCode": 1,
  "apkUrl": "https://github.com/Naawaal/camdeck-site/releases/download/v1.0.0/camdeck-1.0.0.apk",
  "pageUrl": "https://camdeck.pages.dev/",
  "changelog": ["…"],
  "forceUpdate": false,
  "publishedAt": "2026-12-05T00:00:00Z"
}
```

Do not commit keystores, `google-services.json`, Supabase secrets, or private app source here.

## Local preview

Any static server from the repo root, for example:

```bash
npx --yes serve .
```
