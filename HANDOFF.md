# Local handoff

Use Node 24, then run `npm ci`, `npm run build` and `npm run dev` from the repository root. The standard build uses a dotted initial. Section links use fragments, including `#work`, `#dotify`, `#memoires`, `#pulseform`, `#nova-cinema`, `#about`, `#tools` and `#contact`.

## Owner-only review

Keep approved WebP crops in an ignored directory created with `mkdir -p -m 700 .private`. Use `hero.webp` and `about.webp` with metadata removed. Keep originals elsewhere. The local review command after building is `python3 .private/check.py`. The runner and screenshots stay in the private workspace.

For another isolated review context, intercept all browser requests with Playwright, fulfill only local build files and abort everything else. Before navigation, pass the two crops in memory using this Python snippet with a fresh Playwright page. Never save the resulting data strings or expose a network preview.

```python
import base64, json
from pathlib import Path

images = {}
for slot in ("hero", "about"):
    data = Path(".private", slot + ".webp").read_bytes()
    images[slot] = "data:image/webp;base64," + base64.b64encode(data).decode()
page.add_init_script("window.portraits=" + json.dumps(images))
```

The static regression runner deliberately requests reduced motion. For motion checks, serve only dist on loopback as documented in QA-REPORT.md. Run the owner-only scripts in a second shell. They inject the crops into fresh browser contexts and leave captures under .private. Stop the server after review. Never serve the checkout or private directory.

## Milestone 2 portrait review

The standard Git build has no portrait and intentionally renders the initial. Automatic Git previews therefore cannot validate the portrait. For protected review only, supply the approved stripped WebP at ignored `.private/portrait.webp` and run `npm run build -- --mode portrait-review --outDir .private/review`. Keep the output isolated. Obtain explicit portrait approval before uploading, verify Vercel Authentication and deploy only the reviewed static files to Preview. Never promote this artifact to Production without separate owner approval covering public portrait use. Never commit personal assets.
