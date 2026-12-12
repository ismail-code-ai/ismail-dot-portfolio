# Milestone 1 validation

Tested implementation `e275dd4` on `feat/particle-portfolio`.

| Command | Result |
| --- | --- |
| `npm run build` | Passed, 29 modules transformed |
| `npm run typecheck` | Passed, TypeScript emitted no diagnostics |
| `npm run lint` | Passed, ESLint emitted no diagnostics |
| `python3 .private/check.py` | Passed seven Chromium 156.0.8078.79 contexts using intercepted build files |
| `git ls-files -- .private dist` | Empty |
| `git check-ignore .private/*` | All private inputs, runner and screenshots ignored |
| `git diff --cached --check` | Passed after normalizing OFL whitespace |

Private input views covered English 1440×900, 320×640 and 844×390 plus Arabic 390×844 and 1366×650. Fallback views covered English 390×844 and 1440×900. Screenshots stay in the ignored review directory.

Checked reduced-motion contexts, Tab and Enter skip focus, navigation activation, fragment targets, direct project reload, document direction, preference persistence, local fonts, decoded images, project order, Orbital Bloom dimensions and horizontal bounds. No page or request errors appeared. The build contains four project WebPs, four fonts, three licenses and app files. Metadata inspection found no EXIF, XMP or ICC profiles in the prepared WebPs.

WebKit installation returned HTTP 403 from the browser distribution host. Narrow Chromium emulation does not establish WebKit or physical iPhone behavior. External destinations and live project functionality were outside local QA.

## Milestone 2 · e9f80dd

All commands below exited successfully. The private scripts require this owner workspace, Python Playwright, system Chromium and the two approved crops. Run the server separately while the browser checks execute.

```sh
npm run typecheck
npm run lint
npm run build
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
python3 -u .private/motion.py
python3 -u .private/extra.py
python3 -u .private/sequence.py
python3 .private/check.py
ffprobe -v error -show_entries stream=width,height,nb_frames,duration .private/review.mp4
ffmpeg -v error -i .private/review.mp4 -f null -
git ls-files .private dist
```

- Vite built 39 modules. Lazy motion chunk 636.92 KB minified, 175.70 KB gzip, above Vite’s 500 KB warning threshold.
- Real served build, Chromium 156.0.8078.79, SwiftShader, DPR 1. English 1440×900 used 24,000 points over 1,400 px. Arabic mobile emulation 390×844 used 10,000 over 600 px.
- Forward progress 0, .12, .42, .50, .72, .90, 1, then ordinary scrolling into work and reverse at the same seven positions. Integer scroll offsets provided exact checkpoints without a production test setter. GPU progress error below 1e-6. All four attribute buffer hashes stayed constant. IDs 11, 777, 2311, 4800, 7400 and 9990 showed zero reverse difference using the reference formula with GPU inputs. Matching screenshot PNGs were byte-identical. Five seconds at .50 produced zero additional point draws and identical captures on both sizes.
- At .50, resize to 1366×650 and back, and rotation to 844×390 and back, retained .50 and buffer identities. Checked 0, .50 and 1 in each resized layout. Re-enabling motion recreated matching buffers. Context loss, unavailable WebGL, reduced motion, absent inputs, invalid portrait, failed editor image and disabled JavaScript exercised fallback paths. The forced WebGL failure produced the expected context error.
- Served checks included skip focus, RTL, project fragment reload and compact layouts. The separate intercepted static regression passed all seven previous contexts. The private 390×844 clip uses 2% scroll increments forward and backward with endpoint holds at 20 fps, 128 frames. It illustrates positions. Timing measurements came from separate 80-interval animation-frame samples during scroll, with median/p95 of 16.7/33.4 ms desktop and 16.7/33.3 ms mobile. Software rendering varied across runs.
- Verified selected crops by byte comparison against fresh crops. Git listed zero private or dist paths. Scanned build and candidate files for raw and base64 crop bytes and checked the four-image WebP allowlist. All passed.
- WebKit executable unavailable. Physical Safari, hardware GPU performance, prolonged memory profiling and physical browser chrome resizing remain unverified.

## Milestone 2 regression retest

The previous private harness supplied an image missing from the deployed Git build. Without a hero image, motion initialization exits before shader compilation. Tested a served portrait-review build without image injection using Chromium 156. At 390 and 1440 px, forward and reverse frames matched at 0, 12, 42, 50, 72, 90 and 100 percent. Five-second hold and midpoint resize passed. Checked English and Arabic widths 320, 390, 980 and 1440, reduced motion, disabled JavaScript and unavailable WebGL. WebKit and physical Safari remain unverified.

## Milestone 2.1 local review

Typecheck, lint, default build and isolated portrait-review build passed. Vite flags the 638 kB lazy motion chunk. The default output excludes the portrait. Playwright Chromium 156 verified equal forward/reverse pixels and static buffer hashes at 0, 12, 42, 50, 72, 90 and 100 percent at 390 and 1440 px, five-second hold without redraw, midpoint resizing, scroll release, RTL widths, reduced motion, disabled JS and unavailable/lost WebGL.

Headless software rendering with 80 timed scroll intervals measured 52–60 callbacks/s before and 60 after at 390 px, 22–23 before and 59–61 after at 1440 px. Counts tested were 3/4/5 thousand and 8/10/12 thousand. These are short callback measurements. Physical iPhone and Safari acceptance remain open. No new portrait has release approval.
