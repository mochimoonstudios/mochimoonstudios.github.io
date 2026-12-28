# mochimoonstudios.github.io

Website of **Mochi Moon** – cozy little games. Static HTML, no build step, served by GitHub Pages.

| File | What |
|---|---|
| `index.html` | Studio home |
| `hurry-home.html` | Hurry Home page + press kit |
| `privacy.html` | Privacy policy (App Store "Privacy Policy URL") |
| `support.html` | Support + FAQ (App Store "Support URL") |
| `legal.html` | Aviso legal (LSSI-CE) |
| `app-ads.txt` | AdMob authorized sellers – must stay at the site root |
| `brand/` | Logo source (`logo.js`, pixel art in code) and `export.mjs` to regenerate `img/` (`node brand/export.mjs`, needs Chrome) |

## Before going live
1. Add a contact email to support.html, privacy.html and legal.html (now "coming soon"; App Store review needs a real contact on the Support URL).
2. Fill in the `[…]` fields in legal.html (ask your gestoría about the address).
3. Put your AdMob publisher ID in `app-ads.txt`.
4. Add the App Store link to `index.html` and `hurry-home.html` once the game is live.

App Store Connect: Marketing URL `https://mochimoonstudios.github.io/` · Support URL `…/support.html` · Privacy Policy URL `…/privacy.html`.
