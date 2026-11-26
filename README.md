# Tilawatify Promotional Website

Promotional five-page web application for the **Tilawatify** Android Quran app, built with React 19, TypeScript, Vite, Tailwind CSS v4, Motion for React, and React Router.

## Routes

- `/` — Home (hero showcase, reciter marquee, overview cards, Top Qaris, reflection quote, download CTA)
- `/features` — Interactive 5-feature preview explorer, principles, and FAQ
- `/reciters` — Seven reciters with style filtering, search, saved voices, MP3Quran.net previews, and detail modal (`?reciter=...`)
- `/pro` — Free vs Pro comparison, teaser-first Pro Plan reveal, discount code & device unlock
- `/download` — Live download counter banner, APK download card, SHA-256 verification, and 3-step Android install guide

## Release & Centralized Download Configuration

All download buttons across the website use the single shared `src/components/DownloadButton.tsx` component backed by `src/constants/download.ts`:

- **APK URL**: `https://github.com/tilawatify-app/Tilawatifyapp/releases/download/v1.0.0/Tilawatify.apk`
- **GitHub Release**: `https://github.com/tilawatify-app/Tilawatifyapp/releases/tag/v1.0.0`
- **Version / Size**: `1.0.0` (`33.4 MB`)
- **Compatibility**: `Android 7.0 & above`
- **SHA-256 Checksum**: `336f62d0032e9be0db0274eddf148141a30abcc07c40eafd016636052e64247e`

Updating `TILAWATIFY_APK_URL` in `src/constants/download.ts` updates every download CTA on the site in one edit without affecting the download counter.

## Persistent Live Download Counter

- **Remote endpoint**: `https://abacus.jasoncameron.dev`
- **Permanent namespace**: `tilawatify-app`
- **Permanent key**: `website-downloads` (`GET /get/tilawatify-app/website-downloads`, `GET /hit/tilawatify-app/website-downloads`)
- **Local storage key**: `tilawatify-download-count`
- **Live sync event**: `tilawatify:download-count`

The counter key is permanent and never derived from the APK URL. It starts at `0` (no seeded counts), increments optimistically on click, displays `Math.max(remote, local)`, and falls back gracefully to local storage if the remote endpoint is unreachable or returns `404`.

## Tilawatify Pro Persistence & Code Policy

- **Local storage key**: `tilawatify:pro`
- **Stored shape**: `{ "pro": boolean, "discount": number, "unlockedAt": string | null }`
- **Public 10% discount code**: `Tilawatify10` (reduces displayed monthly price from `500` to `450` and persists across sessions)
- **Buyer-only unlock policy**: A private buyer-only entitlement code is supported solely within application verification logic (`src/context/ProContext.tsx`) and must never be displayed, hinted, prefilled, logged, or surfaced anywhere in the UI, placeholders, or metadata.

## SPA Deployment Fallback

Client-side routing handles `/features`, `/reciters`, `/pro`, and `/download`. Static hosts should rewrite unknown paths to `/index.html` with HTTP `200` (included via `public/_redirects`).

## Development & Verification

```bash
npm run lint   # runs npx tsc --noEmit
npm run build  # builds production bundle into dist/
```
