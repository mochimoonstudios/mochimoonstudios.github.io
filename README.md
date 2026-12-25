# mochimoonstudios.github.io

Website of **Mochi Moon** – cozy little games. Static HTML, no build step, served by GitHub Pages.

| File | What |
|---|---|
| `index.html` | Studio home |
| `flick-gate.html` | Flick Gate page + press kit |
| `privacy.html` | Privacy policy (App Store "Privacy Policy URL") |
| `support.html` | Support + FAQ (App Store "Support URL") |
| `legal.html` | Aviso legal (LSSI-CE) |
| `app-ads.txt` | AdMob authorized sellers – must stay at the site root |
| `brand/` | Logo source (`logo.js`, pixel art in code) and `export.mjs` to regenerate `img/` (`node brand/export.mjs`, needs Chrome) |

## Before going live
1. Replace `SUPPORT_EMAIL_HERE` everywhere: `grep -rl SUPPORT_EMAIL_HERE . | xargs sed -i '' 's/SUPPORT_EMAIL_HERE/you@example.com/g'`
2. Fill in `[DATE]` in privacy.html and the `[…]` fields in legal.html (ask your gestoría about the address).
3. Put your AdMob publisher ID in `app-ads.txt`.
4. Add the App Store link to `index.html` and `flick-gate.html` once the game is live.

App Store Connect: Marketing URL `https://mochimoonstudios.github.io/` · Support URL `…/support.html` · Privacy Policy URL `…/privacy.html`.
