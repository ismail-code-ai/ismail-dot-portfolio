# Account 2 handoff

Milestones 1 and 2 are closed. The owner accepted the 2.2 protected Preview on iPhone. The accepted source is `fb42014e3109fd7d5d180de90412ca7f84db8024`. Start from the latest verified `feat/particle-portfolio` on `ismail-code-ai/ismail-dot-portfolio`. The closure commit adds documentation and ignore rules without changing the app.

## Reproduce

With Node 24 and npm 11 run `npm ci`, `npm run typecheck`, `npm run lint` and `npm run build`. The normal build in `dist` shows the dotted initial. Normal development uses `npm run dev`. The home page has fragment targets for work, individual projects, about, tools and contact. The static case pages live at `/work/dotify-studio`, `/work/ww2-presentation`, `/work/pulseform-js` and `/work/nova-cinema`. Serve directory indexes and test direct visits as well as in-page navigation.

To reproduce the approved opening, follow the separate private transfer instructions. Place only the approved derivative at ignored `.private/portrait.webp`. Confirm `git check-ignore .private/portrait.webp` succeeds and `git ls-files .private dist` is empty. Run these commands from the checkout.

```sh
npm run build -- --mode portrait-review --outDir .private/review
python3 -m http.server 4182 --bind 127.0.0.1 --directory .private/review
```

Serve only the output directory on loopback. Stop the server after testing. Keep the private package, QA output and recordings outside tracked paths. Do not replace the input with a previous candidate. Without this file, review the standard fallback only.

## Release controls

Keep the existing Vercel Hobby project and GitHub link. A sanitized feature push creates a protected Git Preview using Vite, `npm ci`, `npm run build` and `dist`. This build cannot show the private portrait. For authorized portrait reviews, verify Vercel Authentication and the Preview target before uploading only the isolated, inspected prebuilt output. Never upload the workspace. Verify the manifest, target and unchanged Production deployment. Record sensitive links privately.

## Next ownership

Account 2 has built and tested Milestone 3. Milestone 4 covers personal content and interaction. Preserve the accepted sequence, real imagery, native scrolling, RTL, keyboard paths and motion fallbacks. Keep private source links out of public copy. Check [QA](QA-REPORT.md) before and after changes. No merge, paid service, automatic promotion or Production update is authorized.
