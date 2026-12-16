<p align="center">
  <img src="ios/logo.png" width="120" alt="Quit All Logo" />
</p>

<h1 align="center">Quit All — Break Every Habit</h1>

<p align="center">
  Track several habits on your iPhone. When a craving hits, tap SOS for a distraction, then log what triggered it. Stats shows which triggers and times of day come up most often.
</p>

<p align="center">
  <a href="https://apps.apple.com/us/app/quit-all-break-every-habit/id6760978934"><b>Download on the App Store</b></a> ·
  <a href="https://quit-all.com"><b>quit-all.com</b></a> ·
  <a href="https://quit-all.com/privacy">Privacy</a> ·
  <a href="https://quit-all.com/terms">Terms</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License"></a>
</p>

**Try it:** Choose a habit during onboarding. From **Home**, tap **SOS**, then **I'm ready to check in**. Choose a trigger such as **Stress**, record how it went, and open **Stats → Top Triggers** to see the entry.

Quit All requires premium access after onboarding. US plans are $6.99 weekly, $34.99 yearly, or $69.99 for lifetime access. Check the App Store purchase sheet for local pricing and eligibility for the 7-day free trial.

## Preview

<p align="center">
  <img src="ios/screenshots/readme-onboarding.jpg" width="155" alt="Quit All onboarding addiction selection" />
  <img src="ios/screenshots/readme-home.jpg" width="155" alt="Quit All home streak dashboard" />
  <img src="ios/screenshots/readme-sos-klipy.jpg" width="155" alt="Quit All SOS craving screen with Powered by KLIPY GIF" />
  <img src="ios/screenshots/readme-sos-offline.jpg" width="155" alt="Quit All SOS craving screen with offline fallback" />
  <img src="ios/screenshots/readme-stats.jpg" width="155" alt="Quit All stats dashboard" />
</p>

<p align="center">
  <sub>Onboarding · Home streaks · SOS GIF intervention · Offline fallback loops · Stats</sub>
</p>

## What you can track

Choose any combination of smoking, vaping, alcohol, porn, social media, weed, gambling, overspending and caffeine.

| When | What Quit All does |
| --- | --- |
| A craving hits | SOS shows a full-screen GIF with **Powered by KLIPY** attribution or plays a bundled video loop offline. The library includes 2,790+ curated memes, from motivational prompts to roasts. |
| You check in | On-device analysis turns craving logs into hourly heatmaps and trigger breakdowns. Notifications can alert you ahead of high-risk times. |
| You start over | The previous streak stays in your history. Record what you were doing, how you felt and a plan for next time, then restart the counter. |
| You reach a milestone | A gold progress ring tracks the next of nine milestones. Share a milestone card or check your streak on Home and Lock Screen widgets. |
| You review savings | See estimated money and time saved, explore what you could buy and project savings up to five years ahead. |

## Running locally

This repository contains the SwiftUI app, its widget and the website at [quit-all.com](https://quit-all.com). Start in the repository root:

```bash
git clone https://github.com/apoorvdarshan/quit-all.git
cd quit-all
```

### iOS

On a Mac with Xcode 27, open the project, select the **Quit All** scheme and run it on an iPhone simulator with iOS 17.6 or later.

```bash
open "ios/Quit All.xcodeproj"
```

**Try SOS without a purchase:** In a Debug simulator build, add these launch arguments under **Product → Scheme → Edit Scheme → Run → Arguments**, one per row:

```text
--ui-testing
--ui-testing-onboarded
--ui-testing-premium
--ui-testing-seed-habits
```

Run again to open Home with sample smoking and caffeine streaks. This mode uses a separate test database, simulates premium access and plays offline loops. Disable the arguments to return to normal launches. See [iOS testing](docs/ios-testing.md) for details.

Optional SOS video loops are manifest-driven. Add compressed silent MP4/MOV clips under `ios/Quit All/Memes/VideoLoops/` and list them in `ios/Quit All/Memes/VideoLoops.json`.

Full setup → [`ios/README.md`](ios/README.md)

### Website and API

Use **Node.js 24 or later** and npm. You can work on the pages without a KLIPY key.

```bash
cd web
npm ci
npm run dev
```

Open http://localhost:8787 to preview the site and API Worker. Stop the server with Ctrl+C. From `web/`, use `npm run check` to lint, type-check, test and build.

`npm run build` renders every page from `web/src/site/` into `web/dist/` and fails on a broken internal link or missing page metadata. Cloudflare serves `dist/` as static files; `web/src/worker.ts` runs only for `/api/*`.

<details>
<summary>Cloudflare deployment and app configuration</summary>

From `web/`, `npm run deploy` builds and publishes the site and Worker with Wrangler.

KLIPY requests are proxied through Cloudflare at `/api/klipy/...` so the iOS app never ships the API key. Configure `KLIPY_API_KEY` with `wrangler secret put KLIPY_API_KEY`, then call endpoints like `/api/klipy/v2/search?q=smoking`. Online GIF content shows Powered by KLIPY attribution in the app. Optional overrides: `KLIPY_API_BASE_URL` and `KLIPY_API_KEY_PARAM`.

The iOS RevenueCat public SDK key is loaded from `/api/app-config` so it can be rotated without shipping a new app build. Configure `REVENUECAT_IOS_API_KEY` as a Cloudflare Worker secret. The app falls back to its bundled public key if the config endpoint is unavailable.

</details>

<details>
<summary>Repository layout and technology</summary>

```
.
├── ios/        # SwiftUI iOS app (Xcode project) + unit and UI tests → App Store
├── store/      # App Store listing, screenshot order and product catalog (source of truth)
├── scripts/    # iOS test runner
└── web/        # Static marketing site + API Worker → quit-all.com
```

| iOS (`ios/`) | Web (`web/`) |
|---|---|
| Swift + SwiftUI (iOS 17.6+) | Static HTML pages built from TypeScript templates (no framework) |
| Core Data for local habit and craving records | Plain CSS, self-hosted Cormorant Garamond and Schibsted Grotesk |
| RevenueCat + StoreKit 2 | One small script for the craving-button demo |
| WidgetKit + UserNotifications | JSON-LD structured data, sitemap and 9 habit guides for SEO |
| KLIPY GIF proxy + bundled MP4 fallbacks | Cloudflare Workers Static Assets + a Worker for `/api/*` |
| Dark casino-gold theme, Cormorant serif | Same palette and type as the app |

</details>

## Testing and releases

### Tests

Run from the repository root after installing the web dependencies:

```bash
bash scripts/test-ios.sh   # unit + UI tests on a temporary iPhone simulator (Xcode 27)
cd web && npm test         # website tests, including fuzz tests for the KLIPY proxy and API routes
```

`ios/QuitAllTests` covers streaks, milestones, savings, habit and relapse storage, craving patterns, the widget snapshot and the premium entitlement rule; `ios/QuitAllUITests` walks through onboarding, the paywall, Home, SOS, relapse, habits, stats and settings. Tests run offline: in Debug simulator builds the app has a test mode that never contacts RevenueCat, the App Store or KLIPY, never asks for notification permission and can't buy anything. The **iOS tests** workflow runs both suites on demand and before each release tag build. Details: [`docs/ios-testing.md`](docs/ios-testing.md).

The **Web** workflow lints, type-checks, tests and builds the site, then smoke-tests the built pages and API Worker. Its fast-check property tests check that the KLIPY proxy never leaks or loses its server-side key, never leaves the KLIPY origin and never forwards client credentials. They run 1,000 cases per property by default. Select the extended run for 50,000 cases.

### Releases

GitHub Actions builds, signs and uploads the App Store binary — Xcode Cloud's workflow and product for this app were removed on 2026-10-14 and must not be re-created. Pushing a `vX.Y.Z` tag that equals `MARKETING_VERSION` runs [`ios-release.yml`](.github/workflows/ios-release.yml), a thin caller of the shared [store-release](https://github.com/apoorvdarshan/store-release) workflows: it runs the tests, then only the store steps whose repository variables are switched on (`IOS_RELEASE_AUTOMATION`, `IOS_CREATE_VERSION`, `IOS_UPLOAD_BUILD`, `IOS_UPLOAD_LISTING`, `IOS_UPLOAD_WHATS_NEW`, `IOS_UPLOAD_SCREENSHOTS`, `IOS_UPLOAD_CREATIVE_ASSETS`, `IOS_SUBMIT_REVIEW`, `IOS_PUBLIC_RELEASE`; all off by default), and creates the GitHub Release with the matching [`RELEASE_NOTES.md`](RELEASE_NOTES.md) section. **Run workflow** on iOS Release only validates a signed build with App Store Connect and never uploads. The App Store listing, What's New and screenshot order live in [`store/metadata`](store/metadata). Details: [`store/README.md`](store/README.md).

## Contributing and security

- **Contributing:** [`CONTRIBUTING.md`](CONTRIBUTING.md) — setup, tests and pull requests
- **Security:** report vulnerabilities privately as described in [`SECURITY.md`](SECURITY.md)

## License

[MIT](LICENSE) © 2026 Apoorv Darshan.
