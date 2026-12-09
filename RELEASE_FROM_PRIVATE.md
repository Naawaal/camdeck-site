# How private CamDeck publishes here

The private monorepo workflow (`.github/workflows/release.yml`) runs on tags
`vX.Y.Z` and:

1. Builds a release APK
2. Creates a GitHub Release on **this** repo with the APK asset
3. Runs `scripts/apply-release.mjs` to refresh:
   - `version.json`
   - `data/latest.json`
   - `data/changelog.json`

Requires private-repo secret `PUBLIC_REPO_TOKEN` with write access to
`Naawaal/camdeck-site`.
