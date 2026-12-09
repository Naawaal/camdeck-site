# Deploy CamDeck public site (Cloudflare Pages)

GitHub username collision: private `Naawaal/CamDeck` already owns the
case-insensitive name `camdeck`, so the public marketing repo is
**[Naawaal/camdeck-site](https://github.com/Naawaal/camdeck-site)**.

## Connect Cloudflare Pages (one-time)

1. Open [Cloudflare Dashboard → Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. **Create** → **Pages** → **Connect to Git**
3. Authorize GitHub and select **`Naawaal/camdeck-site`**
4. Build settings:
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: `/` (or `.`)
   - Root directory: `/`
5. Save and deploy

Production URL will look like `https://camdeck-site.pages.dev` (or a custom
project name you choose, e.g. `camdeck` → `https://camdeck.pages.dev`).

## After first deploy

1. Copy the Pages URL
2. Update `version.json` / `data/latest.json` `pageUrl` (release workflow does this via `--page-url`)
3. Point the Flutter app manifest to `https://<pages-host>/version.json`
   (`--dart-define=CAMDECK_UPDATE_MANIFEST_URL=...` or the default constant)

## CORS

`_headers` already allows cross-origin reads of `version.json` and `/data/*`
so the Android app can fetch the manifest.
