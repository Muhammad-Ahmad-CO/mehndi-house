# Mehndi House — Pakistani Henna Shop (demo)

A demo e-commerce storefront for a fictional organic henna atelier in Lahore,
Pakistan, built from the MIT-licensed **mehndi-atelier-template** component by
Kedhareswer Naidu (https://kedhar.pages.dev). The component's own logic and
animations are unchanged; the shop is localised through props, with delivery
and contact details added at the App level (the template has no props for
those). No real person's name, phone, email or home address is used anywhere
— the studio details are illustrative demo content in the style of a real
Lahore henna house.

## Run

```bash
npm install
npm run build   # outputs dist/
```

Serve `dist/` statically (e.g. `python3 -m http.server -d dist 8000`).

## What is localised

- Brand: Mehndi House — Organic Henna Atelier, Est. 2012 · Lahore
- Currency: Rs. (PKR). Powder Rs. 450, Bridal Cones (12) Rs. 1,200, Mehndi
  Night Set Rs. 2,499, Sugar-Lemon Seal Rs. 350. Design bookings Rs. 1,000–
  Rs. 12,000.
- Announcements: free delivery over Rs. 2,000, Cash on Delivery nationwide,
  bridal bookings, 100% natural henna, fresh cones every Monday.
- Heritage: a stall in Lahore's Akbari Mandi; leaf from Sindh farms.
- Delivery: TCS / Leopards Courier, 2–4 working days nationwide (Lahore,
  Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Hyderabad, Peshawar,
  Quetta). Delivery Rs. 200, free over Rs. 2,000.
- Payment: Cash on Delivery, JazzCash, Easypaisa, bank transfer.
- Studio: Liberty Market, Gulberg III, Lahore; Mon–Sat 11am–9pm;
  hello@mehndihouse.pk. No phone number anywhere.

## Attribution

Template component: `src/components/ui/mehndi-atelier-template.tsx` —
MIT License, © Kedhareswer Naidu. Photos are generic Unsplash stock images
of hands with henna (no identifiable people).

## Preloader & card effects (Dec 2026)

- **Preloader** (`src/Preloader.tsx`, original code): a layered ceremony on
  parchment (~2.4s + 0.8s exit): a gold mandala blooms in stages (scalloped
  outer ring draws in, two petal rings unfurl, a rosette core blooms), a
  henna-cone gold stroke pipes a paisley curl across it with a glowing tip,
  "MEHNDI HOUSE" rises letter by letter in Cinzel and takes a gold shimmer
  sweep, "ORGANIC HENNA ATELIER" and "EST. 2012 · LAHORE" fade in with gold
  rules, a seal of circular text turns slowly around the mandala, gold dust
  drifts, and a 0–100% counter climbs under a thin gold line with a diamond
  marker. At 100% the stage lifts away through a growing Mughal-arch
  opening (an arch mask), echoing the hero's arch window, with expanding
  gold rings; the stage removes itself from the DOM when done. Reduced
  motion skips it entirely. Behaviour after the MIT 21st.dev Hand-Lettered
  Poster Preloader and Circle Reveal Loader, re-implemented from their
  descriptions only — no copied code. Implementation notes: the arch hole
  is an SVG `<mask>` on the stage and MUST carry
  `maskContentUnits="objectBoundingBox"` (without it the 0–1 coordinates
  are read as 1px and the mask hides everything); the hole's growth is
  driven frame by frame from JavaScript (rAF) because CSS transitions do
  not tick on elements inside a `<mask>`, and the scale origin is baked
  into the transform string (`translate(0.5,1) scale(s) translate(-0.5,-1)`)
  because `transform-box: fill-box` collapses inside a mask.
- **Card effects** (`src/effects.ts` + `src/index.css`, original code):
  best-seller arches get a warm gold glare that follows the pointer plus a
  tiny tilt and lift; collection plates, bento tiles and companion cards get
  a soft gold glow blooming near the cursor; the first best-seller card
  carries one small glowing gold comet travelling its border. Behaviours
  after the MIT 21st.dev Glare Card, Glowing Effect, Border Beam and Tilt
  Card, re-implemented from their descriptions only — no copied code.
  The effects never touch the elements GSAP animates (`.mat-product`,
  `.mat-plate`), so the template's scroll animations are untouched.
- **Polish pass** (same files, same palette/fonts/ornaments only): gold
  rules flanking section kickers, a light sweep + lift on buttons and
  checkout buttons, a gold rule above the footer brand, a growing slider
  thumb and halo on the chosen stain shade, gold wash + diamond on design
  rows, a gold edge on the cart drawer, a framed checkout panel, and a soft
  warm drop-shadow on hovered plates and tiles.
- **Build notes:** `vite.config.ts` uses `base: "./"` and App-level asset
  paths are relative, so `dist/` also runs from `file://` or any sub-path.
  Verified in headless Chromium (desktop 1440px + phone 390px) with a
  screencast frame pump (headless Chrome otherwise freezes rAF/GSAP):
  loader at 0.6s / 1.6s / reveal / gone, glare + beam on hover, plate and
  tile glows, stain study, footer, drawer and checkout — no console
  errors, no horizontal overflow. Two verification-only gotchas, both
  environment-side, not site bugs: Chrome blocks `http://127.0.0.1` with
  `ERR_BLOCKED_BY_LOCAL_NETWORK_ACCESS_CHECKS` even with
  `--disable-features=LocalNetworkAccessChecks` (use `file://` with the
  script converted to a classic deferred script and `crossorigin` stripped
  from the stylesheet link), and headless Chrome produces no frames
  without a screencast running.
