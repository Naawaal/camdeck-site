# How private CamDeck publishes here

Releases are cut in the private app repository. Nothing in this repo needs
editing by hand for a normal release.

## Cutting a release (app repository)

1. Add a `## X.Y.Z` section to `CHANGELOG.md` with `- ` bullets written for users.
   They appear on the website changelog, in the GitHub Release and in the in-app
   update dialog.
2. From a clean, up-to-date `main`:

```powershell
./tools/release.ps1 1.0.2 -DryRun   # checks only
./tools/release.ps1 1.0.2           # bump, commit, tag v1.0.2, push
```

Pushing the `vX.Y.Z` tag starts the app repository's release workflow.

## What the workflow does here

1. Builds the signed release APK.
2. Creates (or updates) the GitHub Release `vX.Y.Z` on **this** repo with `camdeck-X.Y.Z.apk`.
3. Runs `scripts/apply-release.mjs`, which rewrites:
   - `version.json` and `data/latest.json` — newest version, HTTPS APK URL, SHA-256 of the signed APK (required via --sha256), notes
   - `data/changelog.json` — prepends the release to the history
4. Commits `release: CamDeck X.Y.Z+N` as `camdeck-release-bot` and pushes `main`.
5. Cloudflare Pages redeploys; download buttons and installed apps pick up the new build.

The workflow uses a fine-grained token, stored as a secret in the app repository, with
Contents read/write on this repository only.

## Removing a release

Only remove a release after a newer one is live; `version.json` must always point at
an APK that exists.

```powershell
gh release delete vX.Y.Z -R Naawaal/camdeck-site --cleanup-tag --yes
```

Then delete its entry from `data/changelog.json` and push.
