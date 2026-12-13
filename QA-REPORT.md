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
