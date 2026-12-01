# Prohori — প্রহরী

Fast, mobile-first Bangla/English **Instant Eligibility / Cost Filter** for Sylhet
study-abroad / IELTS agencies and private dental clinics.

A prospect answers a 45-second filter on their phone. Only the qualified
lead reaches the business owner on WhatsApp, as a structured summary
(Name, GPA / IELTS / bank fund / budget — or treatment / urgency / slot).

- Owner: Mosharaf (Mo), SUST Mechanical Engineering graduate, Sylhet.
  Founder, Delta Vix.
- Offer: **৳8,000 one-time flat** — ৳3,000 advance + ৳5,000 after 24-hour
  live delivery. Full ৳3,000 refund if not live with the owner's logo in 24 hours.
- No monthly SaaS fee. No build step. No framework. System fonts only,
  so it loads fast on a basic phone.

## Intended live URL

`prohori.vercel.app` — clean name, exactly **prohori**. No suffixes
anywhere: not in the repo name, not in file names, not in the copy,
not in the domain.

This folder is the local build only. It has **not** been deployed or
pushed to GitHub yet.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Whole site: hero, problem, how it works, 2 products, live demo, pricing, about, contact |
| `style.css` | Mobile-first CSS, 360px base, dark navy #141A2E + emerald #1DB584 + white (matched to the real logo) |
| `app.js` | Wires up WhatsApp buttons + the interactive demo filter. No external requests |
| `config.js` | **Single source of truth** — brand, WhatsApp number, pricing, filter questions |
| `assets/logo.png` | Real Prohori logo (full, 1024px) — dark-navy shield, white/green P, PROHORI |
| `assets/logo-mark.png` | Shield mark only (512px, square crop) — header logo |
| `assets/favicon.png` | Shield mark (192px) — favicon |

## WhatsApp — live

`config.js` has the real Prohori WhatsApp Business number, supplied
2026-12-01: `whatsappNumber: "8801837879515"` (display `01837-879515`).
Every WhatsApp button on the site (hero, demo result, pricing, contact)
links to `https://wa.me/8801837879515` with a pre-filled Banglish message.
The demo filter's result button links to the same number with the
qualified summary pre-filled. To change the number later, edit that
one line in `config.js` — 2 minutes, whole site updates.

## Logo — real, supplied 2026-12-01

Source file supplied by Mo: `workspace/user/files/13597_0_uft5.png`
(2048×2048, dark-navy shield with white/green P + PROHORI).
It is copied into this project as `assets/logo.png` (real PNG, 1024px),
with a square shield-only crop as `assets/logo-mark.png` (header) and
`assets/favicon.png` (favicon). Palette is matched to it:
navy `#141A2E`, emerald `#1DB584`, white. No drawn SVG replacement
is used anywhere on the site.

## Run locally

```bash
cd ~/workspace/prohori-website
python3 -m http.server 8000
# open http://localhost:8000/
```

## Verify

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/style.css
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/app.js
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/config.js
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/assets/logo.png
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/assets/logo-mark.png
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/assets/favicon.png
# all should be 200; no external fonts / CDN are referenced
grep -r "http" index.html style.css app.js config.js | grep -v "wa.me" | grep -v "localhost" || echo "no other external URLs"
```
