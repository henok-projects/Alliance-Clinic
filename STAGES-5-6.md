# Alliance clinic verification

Local production build on 25 December 2026. No deployment, real submissions or paid model requests.

## Stage 5

- Appointment, contact and feedback requests use server validation, bounded JSON, a honeypot and a persistent one-minute rate limit. Feedback contact and publication permissions are independent. Failed submissions keep the entry. A timeout reports uncertain delivery. Calling, copying and opening a blank email draft are voluntary.
- The footer opens a keyboard-accessible Care Guide with a bilingual emergency notice. Both browser and server check urgency before throttling. Default answers come from local content. The optional external classifier can select only predefined administrative topics.
- Added localized metadata, canonical and language links, a 30-page sitemap, manifest, social image, legacy redirects and minimal MedicalClinic structured data. The schema withholds unconfirmed clinic details. Preview indexing is disabled.
- Replaced the legacy component library and duplicate pages. Reduced Ethiopic font downloads using static weights with the original glyph coverage. Font sources and rebuild instructions are in foundation/fonts.

## Stage 6

Lint, TypeScript, production build, unit checks and browser flows passed. Tests covered Addis Ababa midnight, Saturday closing, Sunday, overrides, Ethiopian dates and time, both search languages, validation, provider failure, feedback permissions, emergency detection after throttling, reduced motion, keyboard access, Escape and focus restoration. The browser flow switched languages after a service search and preserved the selected service and form entry through a simulated failure.

All 30 routes had one main heading, localized titles, canonical and alternate links. No serious or critical axe findings remained in the page scans or open dialogs. Checked alignment at 320, 360, 390, 768, 1024 and 1440 CSS pixels. Reviewed 150 full-page captures as contact sheets in [English](previews/final/en.jpg) and [Amharic](previews/final/am.jpg). Full captures are in previews/final. Reflow also passed at 640 by 400 CSS pixels, equivalent to 200% on 1280 by 800. This is a viewport simulation. Manual screen-reader testing and physical-device checks remain outstanding.

### Local Lighthouse mobile results

| Metric | Target | English | Amharic |
|---|---:|---:|---:|
| Performance | ≥90 | 98 | 98 |
| Accessibility | ≥95 | 100 | 100 |
| Best practices | ≥95 | 100 | 100 |
| SEO | ≥95 | 69 | 69 |
| LCP | ≤2.5 s | 2.42 s | 2.42 s |
| CLS | ≤0.05 | 0.0034 | 0.0040 |
| Total transfer | ≤900 KB | 629 KB | 628 KB |
| JavaScript transfer | ≤130 KB | 166 KB | 166 KB |
| Field INP | ≤200 ms | Unmeasured | Unmeasured |

One final simulated mobile run per language. Real network performance may vary. The longest sampled local guide interactions were 72 ms and 24 ms respectively. Field INP needs representative usage. Two framework chunks alone transferred about 118 KB. Further JavaScript reduction is needed. SEO lost points for intentional preview crawl protection. Recheck on an approved public build.

## Repeat locally

Use Node 22.13 or newer with built-in SQLite and installed Chrome. Leave provider settings empty. Run npm ci, npm run lint, npm run typecheck, npm test and npm run build. Start the production preview with the first command below. Run the rest in another terminal. Allow the one-minute limit to expire before repeating the API checks.

```sh
APPROVED_EMAIL_PROVIDER= APPROVED_GUIDE_MODEL= npm start -- -H 127.0.0.1 -p 3078
node tests/production.cjs
PREVIEW_URL=http://127.0.0.1:3078 node previews/stage4.cjs --forms
node tests/reflow.cjs
node previews/final.cjs
node tests/mobile.mjs
```

## Launch requirements

See [clinic approvals](CLINIC-TO-CONFIRM.md) for clinical, legal, content, photo and hosting reviews. The limiter assumes one persistent Node host. Without a trusted proxy all visitors share the limit. Confirm infrastructure before enabling real traffic. Live delivery and external classification remain disabled and untested.
