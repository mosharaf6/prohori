# Prohori — প্রহরী (v3)

Fast, mobile-first **Instant Eligibility / Cost Filter** for Sylhet
study-abroad / IELTS agencies and private dental clinics.

A prospect answers a 45-second filter on their phone. Only the qualified
lead reaches the business owner on WhatsApp, as a short pre-filled summary.
No auto-send is claimed or built: tapping the button opens WhatsApp with
the answers already written — the visitor taps Send. (wa.me only pre-fills;
no URL flag or script can send as the visitor. Unofficial automation risks
a ban of the number — not used.)

- Owner: Mosharaf (Mo), SUST Mechanical Engineering graduate, Sylhet.
- Offer: **৳8,000 one-time flat** — ৳3,000 advance + ৳5,000 after 24-hour
  live delivery. Full ৳3,000 refund if not live with the owner's logo in 24 hours.
- No monthly SaaS fee. No build step. No framework. Bengali font (Hind Siliguri / Noto Sans Bengali) via Google Fonts with system-font fallback, so it loads fast on a basic phone.

## Intended live URL

`prohorilabs.vercel.app` — clean name, no team suffix. (Note: checked
2026-12-01, `prohori.vercel.app` is taken by someone else — it serves
their "Server is running.." page — while `prohorilabs.vercel.app`
returns Vercel 404 `DEPLOYMENT_NOT_FOUND`, i.e. unclaimed. The /labs
page will be at `prohorilabs.vercel.app/labs.html`. The repo/project
code name stays exactly **prohori**; only the intended live URL
changes. The live v1/v2 URL until then is
`prohori-parvez-mosharafs-projects.vercel.app`.)

This folder is the local build only. It has **not** been deployed or
pushed to GitHub yet.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, problem, how it works, both filters, pricing, about, contact |
| `labs.html` | `/labs` — both filters as live, labelled-DEMO embeds with sample profiles + reset |
| `style.css` | Mobile-first CSS, 360px base, dark navy #141A2E + emerald #1DB584 + white (matched to the real logo) |
| `app.js` | Language toggle + one generic 3-step filter engine (home + labs) + rule-based verdicts |
| `i18n.js` | **The single dictionary for every visible string** — Bengali (default) + English. Change copy here, not in HTML. |
| `config.js` | **Single source of truth for numbers/facts** — WhatsApp number, pricing, UK 28-day funds figures, destination budget bands, dental minimums |
| `assets/logo.png` | Real Prohori logo (full, 1024px) — dark-navy shield, white/green P, PROHORI |
| `assets/logo-mark.png` | Shield mark only (512px, square crop) — header logo |
| `assets/favicon.png` | Shield mark (192px) — favicon |

## v2 changes (2026-12-01)

- **Polished, less clustered:** one idea per section, much more
  whitespace, larger type, one primary CTA repeated ("Ami ki joggo?
  Check koren" / "Am I eligible? Check now"), hero headline + CTA above
  the fold on a 360px phone, no competing links or social clutter.
- **Bengali/English toggle:** বাংলা | English, top-right in the header,
  outside any drawer, on every page. Bengali is the default. The choice
  is remembered in localStorage and switches the SAME page (no reload to
  another page). No flags. Bengali text gets larger size / more
  line-height and buttons that wrap. All strings live in `i18n.js`.
- **Better filters (from the research report):** both filters are now
  3 steps, tap buttons, "Step X of 3" progress, Back keeps your answers,
  contact (name + WhatsApp) LAST, budget asked late.
  - Study Abroad — Step 1 goal (level, destination, subject); Step 2
    qualifiers (HSC GPA / Bachelor's CGPA branched by level, English
    test incl. IELTS/PTE/MOI/not-taken, gap + what you did in it,
    budget per year + funder + funds held 28 days?); Step 3 intake +
    optional previous refusal + contact. Verdict is rule-based
    (Qualified / Needs more / Not ready) with a one-line reason per
    area (Academic / English / Funds) and one next step. Never a dead
    end. UK 28-day funds use the current GOV.UK figures from
    30 Nov 2026: £1,570/month London, £1,203/month outside London.
    Disclaimer: general guidance only, not a guarantee of admission
    or a visa.
  - Dental — full interactive filter (v1 was a card only). Step 1
    new/existing, treatment, urgency/pain (urgent-call banner above
    Q1; pain level + how long, only if urgent); Step 2 days
    (multi-select), time, Sylhet area, previous treatment, last visit;
    Step 3 budget band in BDT, written-estimate?, payment
    (Cash/bKash/Nagad), name + WhatsApp last. No medical history,
    medicines, allergies, X-rays or insurance-card details are asked
    on the public form. If the budget is below the treatment minimum,
    the cheaper alternative is offered instead of a dead end.
  - Both filters end with a SHORT pre-filled wa.me summary to
    8801837879515 — the visitor reads it, then taps Send in WhatsApp.
- **/labs:** `labs.html` — both filters runnable in-browser, clearly
  labelled DEMO with sample data, "Try a sample profile" + Reset,
  no sign-up. The demo's WhatsApp button is replaced with a link to
  the real filter on the home page — demo answers are never sent.
- **WhatsApp auto-send:** not claimed anywhere. The copy says honestly:
  tap the button, WhatsApp opens with your answers filled in, you tap
  Send. Cloud API can only send FROM Prohori's number TO an opted-in
  visitor — never as/from the visitor. There is an opt-in checkbox on
  the contact step ("Prohori may message me on WhatsApp about my
  enquiry") for later follow-ups.

## WhatsApp — live

`config.js` has the real Prohori WhatsApp Business number, supplied
2026-12-01: `whatsappNumber: "8801837879515"` (display `01837-879515`).
Every WhatsApp button links to `https://wa.me/8801837879515` with a
pre-filled Banglish message. To change the number later, edit that
one line in `config.js` — 2 minutes, whole site updates.

## Logo — real, supplied 2026-12-01

Source file supplied by Mo: `workspace/user/files/13597_0_uft5.png`
(2048×2048, dark-navy shield with white/green P + PROHORI).
It is copied into this project as `assets/logo.png` (real PNG, 1024px),
with a square shield-only crop as `assets/logo-mark.png` (header) and
`assets/favicon.png` (favicon). Palette is matched to it:
navy `#141A2E`, emerald `#1DB584`, white. No drawn SVG replacement
is used anywhere on the site.

## Still placeholder / not done

- **No server-side saving yet.** The research report recommends saving
  answers on Prohori's side before the WhatsApp handoff (visitors who
  never tap Send leave no record). v2 has no backend — answers only
  travel via the visitor's own wa.me tap. Do not claim otherwise.
- **No real clinic/agency hours, address, or response-time SLA** are
  printed anywhere — those were not supplied. Nothing is invented.
- **No 360px screenshot** — no Chromium/Playwright in this VM. CSS
  was validated (360px base, breakpoints at 640px/900px only widen).
  Check on a real phone before deploying.

## Run locally

```bash
cd ~/workspace/prohori-website
python3 -m http.server 8000
# open http://localhost:8000/ and http://localhost:8000/labs.html
```

## Verify

```bash
node --check app.js && node --check config.js && node --check i18n.js
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/labs.html
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/style.css
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/app.js
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/config.js
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/i18n.js
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8000/assets/logo.png
# all should be 200; no external fonts / CDN are referenced
grep -r "http" index.html labs.html style.css app.js config.js i18n.js | grep -v "wa.me" | grep -v "localhost" | grep -v "w3.org" || echo "no other external URLs"
```
