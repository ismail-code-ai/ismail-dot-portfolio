# Milestones 1 and 2 · final QA

Accepted implementation `fb42014e3109fd7d5d180de90412ca7f84db8024`. On 2026-12-13 the owner confirmed visual acceptance after reviewing the protected Preview on an iPhone. The Production release remains separate.

## Final verification

| Check | Result |
| --- | --- |
| Clean archive, Node 24.22.3 and npm 11.19.1 | `npm ci --no-audit --no-fund`, `npm run typecheck`, `npm run lint` and `npm run build` passed. |
| Isolated build | `npm run build -- --mode portrait-review --outDir .private/review` passed. All 18 static files matched the accepted build byte for byte. Deployment manifest hashes matched the accepted files. |
| Bilingual layout | Chromium 156 passed English and Arabic horizontal bounds at widths 320, 390, 980 and 1440. |
| Motion | Served build, 390 × 844 and 1440 × 900. Forward and reverse captures matched at 0, 12, 42, 50, 72, 90 and 100 percent. Attribute hashes and sampled coordinates were stable. Five seconds at midpoint produced no new point draws. |
| Resize and release | Rotation to 844 × 390, desktop resize to 1366 × 650 and return retained midpoint. Scrolling released to work. |
| Resilience | Reduced motion on load and during the session, missing WebGL, lost context and disabled JavaScript passed. Forced WebGL failure intentionally reports a context error. |
| Foundation regression history | Earlier checks passed keyboard skip and navigation, project fragments, RTL, preference persistence, local fonts, image decoding, project order and missing inputs. |
| Privacy | The default build contains the four project images. The private build adds one approved derivative. Neither release output nor personal assets belong in Git. |

The original Milestone 1 harness used intercepted files. Early motion checks injected a portrait missing from the standard Git build. Final QA instead served the explicit review build over loopback with its own image request. Reproduction steps are in [HANDOFF.md](HANDOFF.md) and the private transfer package.

## Measurements and limits

Two short runs of 80 timed intervals each, scripted scroll, headless Chromium 156 with SwiftShader. Mobile used 4,000 points and a 585 × 1266 buffer. It measured 59–60 animation callbacks/s with p95 intervals of 18.2–19.0 ms. Desktop used 10,000 points and a 1549 × 968 buffer. It measured 51–60 callbacks/s with p95 intervals of 22.8–29.7 ms. The recordings were made separately.

These timings do not measure presented iPhone frames. The owner's device review establishes visual acceptance. Automated WebKit was unavailable following a download HTTP 403. Physical frame timing, prolonged memory use and exhaustive Safari toolbar behavior remain unmeasured. The cloud proxy blocked direct Preview browsing. Deployment verification used Vercel metadata and file hashes. External demo workflows were outside this QA.

Vite warns that the lazy motion chunk is 637.89 kB minified (176.22 kB gzip). npm reported an ESLint 9 deprecation and an esbuild install-script warning. Version changes were outside closure scope.

## Milestone 3 · 2026-12-13

The starting revision was `43ff50caadb6cff0b7a5a54f65cd7abdf54e1aff`. Archive CRCs and supplied checksums passed. All 34 baseline source files and 18 accepted review outputs matched. Tests used the built review on loopback port 4182 and standard output on 4183.

| Check | Result |
| --- | --- |
| Build | Passed clean install, typecheck, ESLint, standard and review builds. The existing lazy motion chunk triggers Vite’s size warning at 637.96 kB minified, 176.24 kB gzip. |
| Work | Passed all four pages in English and Arabic at widths 320, 375, 390, 768, 844 landscape, 980, 1024, 1366, 1440 and 1920. Checked dimensions, image decoding, full-size links, next-project loop and horizontal bounds. Reviewed desktop and phone captures. |
| Navigation | Passed skip, keyboard activation, direct entry, article focus on return and no-script reading in both builds. Standard output makes no personal image or renderer request. |
| Content | Public profile and DOTIFY source responded. Restricted access prevented anonymous demo verification. No demo buttons or private repository links ship. |
| Accessibility | axe-core reported zero violations across 24 Chromium scans after correcting link names. Incomplete contrast checks still need human judgment. Automated scans do not certify accessibility. |
| Opening | Passed seven forward and reverse checkpoints at 390 × 844 and 1440 × 900, unchanged buffers, five-second hold, midpoint resize, release, reduced motion and WebGL failure checks. The new endpoint includes the case-study action. |
| Timing | Two Chromium 156 SwiftShader samples at each size, 80 animation intervals per run. Median 16.7 ms, p95 16.8–17.2 ms at 4,000 points and 16.8–17.6 ms at 10,000. No physical-device timing claim. |
| Output | 23 standard files and 24 isolated files. Six project WebPs in each. Only the isolated output includes the approved opening. |
| External checks | WebKit download blocked. No new physical iPhone test. Vercel access unavailable during local QA. Deployment and owner acceptance remain separate checks. |

The private QA folder contains `works.py`, `test.py`, `axe.py`, `perf.py`, `record.py` and manifest checks. Run recordings and timing separately. Browser tests use desktop Chromium and viewport emulation.

## Milestone 4 · 2026-12-13

Tested built output, including real HTTP requests for both authorized review images. No app dependencies were added.

| Check | Result |
| --- | --- |
| Build and contents | Passed typecheck, ESLint, standard and review builds. The 23-file standard build contains neither personal image nor a reference to one. The 25-file review includes both approved inputs byte for byte. Local Vite development denied direct requests under the ignored private directory. |
| Content and navigation | Passed four direct case pages, keyboard skip and return, both languages at ten work-layout sizes, and section navigation at nine sizes from 320 × 640 to 1440 × 900 including landscape and tall portrait. Checked only the eight evidenced tools and one contact destination appear. |
| Compact menu | Passed Enter, Space, Tab, Shift+Tab, Escape, outside click, close control and return focus. Resizing transfers focus to desktop navigation. Opening the dialog at midpoint held the scroll position and closing it restored wheel scrolling. |
| History | Chromium restored the selected link and exact scroll position for twelve Back journeys across two builds, two sizes and three starting fragments. Return from full images and the final reveal also passed. |
| Preferences | Passed device color changes, explicit theme selection, reloads and cross-page persistence. Invalid or denied storage retained in-page controls. Delaying the main script by 650 ms showed the saved Arabic dark layout from the first visible heading. |
| RTL and motion | Switching language at 0%, 50% and 100% retained progress and stable buffers. All seven forward/reverse checkpoints passed on phone and desktop, including the five-second hold, resize and release checks. Artwork below the header matched the accepted frames pixel for pixel through 90%. The 100% editor image also matched, excluding the link beneath it. |
| Failures | Passed all eight isolated failed-image requests, JavaScript disabled, reduced motion before and during the session, missing WebGL and context loss. The forced renderer failure emits the expected diagnostic. |
| Accessibility | Chromium 156 and axe-core found no violations in 24 page scans and six open-menu scans. Reviewed contrast, visible focus, link names and captures manually. Automated scans can leave contrast checks undecided. |
| Independent engines | WebKitGTK 2.52.6 and Firefox ESR 153.5.1 passed local opening, language, navigation and case-page checks at 320 × 640, 390 × 844, 844 × 390 and 1440 × 900. WebKitGTK also passed 200% zoom at effective widths 320, 390 and 720 in both languages. |
| Performance | Chromium 156, software WebGL via SwiftShader. Two samples of 80 intervals at each size, median 16.7 ms. At 390 × 844, requested DPR 3, 4,000 points, 585 × 1266 buffer, p95 16.9 ms. At 1440 × 900, requested DPR 2, 10,000 points, 1549 × 968 buffer, p95 16.8–16.9 ms. The lazy motion chunk is unchanged from Milestone 3. |

Repairs during review included restoring the browser Back position, applying stored preferences before first paint, keeping the translated section in view, correcting the indicator at the bottom of tall screens, avoiding clipping of the lowest points by a fixed surface and bounding large headings under WebKit page zoom.

These checks use local Linux engines and emulated viewports. Physical iPhone Safari, device frame timing and authenticated Vercel browsing were not tested for Milestone 4. The earlier iPhone acceptance applies to 2.2. Both new private deployments still require verified Vercel access. See the private handoff for logs, scripts, captures, recordings, manifests and the release record.

## Milestone 4.1 · 2026-12-13

- Clean npm installation, typecheck, ESLint and both builds passed. Verified 23 standard files and 25 private files, including the two approved WebPs at their original hashes. The lazy motion chunk remains 637.96 kB minified and triggers the existing Vite warning.
- Chromium 156 on loopback passed English and Arabic project navigation at ten sizes from 320 to 1920 CSS pixels. Tested the five section links, menu focus, saved preferences, all three service disclosures by keyboard, four direct case pages, history restoration, image errors and static alternatives. Reviewed phone and desktop captures. The Pulseform phone layout uses its genuine compact screenshot. MÉMOIRES keeps the full frame to preserve the title.
- All seven opening checkpoints passed reversal and the artwork comparison against 2.2 at 390 × 844 and 1440 × 900. The comparison excludes navigation and the final link. Five seconds at midpoint produced no further point draws. Reduced motion and lost or unavailable WebGL retained the static path.
- axe-core found no violations in 24 page scans and six open-menu scans. Some contrast checks require manual judgment. WebKitGTK 2.52.6 passed the phone, desktop and landscape flows plus 200% page zoom checks.
- Device sizes are emulated. Physical iPhone Safari and authenticated Vercel review remain outstanding. The API was blocked during release checks. A Git preview alone cannot show the private assets.
- Firefox ESR 153.5.1 passed section navigation, themes, language, direct pages and fallback checks at 320 × 640, 390 × 844, 844 × 390 and 1440 × 900 on a separate Linux display.
