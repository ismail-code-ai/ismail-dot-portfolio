# Portfolio continuation

Use the existing `ismail-code-ai/ismail-dot-portfolio` checkout on `feat/particle-portfolio`. Check origin, status and remote history first. Preserve any work already present. The accepted opening is `fb42014`. The verified continuation baseline is `43ff50c` and Milestone 3 is `2251052`. The private transfer records full revisions and independent checksums.

## Reproduce the builds

Use Node 24 and npm 11. Run `npm ci`, `npm run typecheck`, `npm run lint` and `npm run build`. Serve only `dist` to inspect the standard build. Development with `npm run dev` uses the same privacy fallback.

The authorized review build now requires two distinct inputs. Follow the private transfer instructions to install only the approved WebPs under ignored `.private/`. Keep the original materials, captures, ZIPs, release folders and credentials outside Git.

```sh
git check-ignore .private/portrait.webp .private/about.webp
git ls-files .private dist .vercel
npm run build -- --mode portrait-review --outDir .private/review
python3 -m http.server 4182 --bind 127.0.0.1 --directory .private/review
```

Both ignored paths must be reported and the tracked-file query must return nothing. If either input is unavailable, use the standard build. Never substitute another portrait or serve the checkout, parent folder or private input directory. Stop the loopback server after testing. Do not publish an environment snapshot containing personal material.

## Check the experience

- Use the navigation and the skip link. Change language and theme before and after the animation, follow a case study and use both browser Back and the page’s return link. Try the compact menu by keyboard, including Escape.
- Visit `/work/dotify-studio`, `/work/ww2-presentation`, `/work/pulseform-js` and `/work/nova-cinema` directly. Keep the supplied project caveats. Only the verified public source and profile links are enabled.
- Recheck the seven motion checkpoints, return to the portrait, stop at midpoint, rotate, enable reduced motion and inspect the static alternatives. Follow [QA](QA-REPORT.md) and the private evidence index.

## Review controls

The linked Hobby project uses the standard Vite build. A feature-branch Git Preview can only show the fallback. For a separately authorized personal review, verify the existing project, Git connection, Hobby plan, Production ID, Preview target and Vercel Authentication first. Upload only the inspected prebuilt static files. Confirm protection, deployment status, revision and hashes before sharing the exact URL privately.

Milestones 3 and 4 have been implemented. Record release status separately from local checks. No owner acceptance of these changes is implied. Stop here until the owner authorizes further work. Preserve `main` and Production. No merge, promotion or paid service.
