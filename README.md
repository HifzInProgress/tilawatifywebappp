# Tilawatify Website

Static five-page promotional website for **Tilawatify**, pre-built for **GitHub Pages** under `/Tilawatify-Website/`.

## Publishing on GitHub Pages (No Build or Actions Needed)

1. Upload the contents of the pre-built GitHub Pages package (`index.html`, `assets/`, `404.html`, `.nojekyll`, `README.md`) directly to the root of your `Tilawatify-Website` repository on the `main` branch.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**.
5. Click **Save**.

Your site will publish at `https://<your-username>.github.io/Tilawatify-Website/` with all five routes working cleanly via `HashRouter`:

- `/#/` — Home
- `/#/features` — Features
- `/#/reciters` — Reciters
- `/#/pro` — Tilawatify Pro
- `/#/download` — Install Guide & Download

## Release & Centralized Download Configuration

All download buttons use the single shared `DownloadButton` component backed by `src/constants/download.ts`:

- **APK URL**: `https://github.com/tilawatify-app/Tilawatifyapp/releases/download/v1.0.0/Tilawatify.apk`
- **GitHub Release**: `https://github.com/tilawatify-app/Tilawatifyapp/releases/tag/v1.0.0`
- **Version / Size**: `1.0.0` (`33.4 MB`)
- **Compatibility**: `Android 7.0 & above`
- **SHA-256 Checksum**: `336f62d0032e9be0db0274eddf148141a30abcc07c40eafd016636052e64247e`

## Persistent Live Download Counter

- **Remote endpoint**: `https://abacus.jasoncameron.dev`
- **Permanent namespace**: `tilawatify-app`
- **Permanent key**: `website-downloads`
- **Local storage key**: `tilawatify-download-count`

## Tilawatify Pro Persistence

- **Local storage key**: `tilawatify:pro` (`{ "pro": boolean, "discount": number, "unlockedAt": string | null }`)
- **Public 10% discount code**: `Tilawatify10`
- **Buyer-only unlock policy**: Handled strictly inside client verification logic and never surfaced in UI or metadata.

## Local Source Development

```bash
npm install
npm run lint   # npx tsc --noEmit
npm run build  # builds pre-configured static bundle into dist/
```
