# APK downloads

Release APKs are published to GitHub Releases on this repo. When Cloudflare R2
free-tier secrets are configured on the private CamDeck release workflow, the
canonical `apkUrl` in `version.json` points at R2 (`/downloads/…`) so installs
hit Cloudflare’s free edge instead of GitHub alone.

GitHub Releases remain the backup mirror.
