# Car Glow — handoff log

Read this first when picking the project back up. Newest entries at the top.

## Where things stand (2026-11-22, v6)

- **Live previews** (Claude artifacts, each a separate link so versions can be compared):
  - v8 (CURRENT: exact v5 design + live add-on checkout): https://claude.ai/artifact/XikYvSsRZWS6xk4LRuFJky
  - v7 (v6 design + live add-on checkout): https://claude.ai/artifact/SgaiZcBtra52JbrqtgRstG
  - v6 (v5 foundation + v3 product showcase): https://claude.ai/artifact/V1pZTvYXxeXxNHfEm3DHNi
  - v5 minimal: https://claude.ai/artifact/S2iYzMCqssUapZ9X9i2K6M (source at commit cbf5adf)
  - v3/v4 (Christmas, aurora, scroll car, full-screen scenes): https://claude.ai/artifact/MxZMWiZCS8YAQA3KP8RNN2 (set to "anyone with the link")
  - v2: https://claude.ai/artifact/3eoeeMoJnUbyy1kEW7rAtd
  - v1: https://claude.ai/artifact/WU68majaoTfcJtigNCryJP
- **Code:** `Ionghoul2/halo`, branch `ccr-f7d76542-o7kgyt`, folder `carglow/`. Vite + GSAP ScrollTrigger + Lenis, no framework.
- **Run:** `npm install`, `npm run build`, `npx vite preview --port 4173`, then `npm run qa` (checks all 18 prices, sizing, persistence, autoplay, overflow, errors; saves screenshots).
- **Publish a preview:** copy `dist/` to a folder, strip `<!doctype>`, `<html>`, `<head>`, `<body>` tags from its `index.html` only, publish that file with the Artifact tool and pass every other file in `files`. Use a new folder for a new link; reuse the folder to update the same link.

## What the owner wants (latest first)

0. **v6 direction (2026-11-22, from the owner's 4-way review):** v5 is the foundation, v3's product presentation is borrowed. Homepage = one-video hero (v5) → four-option overview with starting prices (v2 idea) → one big demo beside copy, price and "Build this kit" per product (v3 layout) → 3 steps → closing film. Bold clean sans headlines (Archivo), no thin italic serif, little neon glow. Footage must match each product's real capability: RGB shows one color at a time (red reference clip, other colors labelled "simulated"); gradients/chasing/two-tone clips are Graphic Mapping only. Shopping path: see effect → options → choose kit → vehicle size + underglow → total (build page now starts with the kit and shows kit + underglow = total).

1. **Minimal, spacious, classy, high conversion.** Homepage has 4 sections only: hero, collection with prices and a "Choose this kit" button, how it works in 3 steps, closing film. Everything else lives behind buttons: Build, Pricing, Install, and the product pages.
2. **One video at a time** on every screen size (phones and laptops). No wall of four videos.
3. **Videos always play** when the site opens. Only the pause button stops them, and a pause lasts just that visit.
4. **Collection carousel:** spaced cards with room between them, like the real-estate reference. Not cards filling the page.
5. **Words:** classy. ~~Serif headlines (Instrument Serif) with italic accents~~ replaced in v6 by bold clean sans (Archivo); ivory buttons, little glow.
6. Keep: the Christmas headline "Make your car impossible to ignore this Christmas.", the green aurora background, the light garland under the menu, and the little car driving a string of lights on scroll (now quieter).
7. Underglow is an add-on line plus its own product page with the color preview, not a homepage section.
8. Design references: Veltrix (minimal luxury car site, 11-10 22-28-51 recording), the real-estate 3D card carousel (21-42-16), textura "Motion instead of chrome" (green aurora, 21-31-29). Full list in `public/media/media-manifest.json`.

## Business facts that block real sales

- **Prices vs LED counts don't work.** At the owner's target margins every kit's hardware must cost under about 1¢ per LED. Mapping Small has $36.68 for 8,000 pixels. See `docs/launch-readiness.md`.
- **Competitor box:** "Xmas Car LED Light System, 32M/105FT, 320 LEDs, 160 clips." The $45–$82 Static prices fit a kit like that, not 4,400–8,200 LEDs. Owner decision pending: string kit vs dense grid.
- **Footage** is all third-party social video. The owner has said they have permission; written creator permission is still worth having before public launch. Two third-party signs are blurred.
- **Early-access form** saves only in the visitor's browser. Needs Klaviyo, Shopify customers or a form service.
- **Shopify** not connected. Existing stores `cdee2r-yy` and `whipef-3h` (theme 166159253761) untouched.
- Georgia note from the owner's memory: static blue road lighting is illegal there; kits are marketed for parked displays and private property.

## Add-ons sourcing (2026-11-21)

- Report: `docs/sourcing/addons-sourcing-report.md`. Shopify draft import: `docs/sourcing/shopify-addons-draft.csv` (10 variants, all draft). Supplier mapping: `docs/sourcing/fulfillment-mapping.csv`. Regenerate with `python3 scripts/addons_build.py`.
- Selected (lowest delivered US price): eyes Alibaba Houyi `(59*12)*2` $21.27 · underglow Alibaba LumenX $17.65 (RGBIC unconfirmed; backup AliExpress Unionlux ~$41.49) · interior Alibaba Flydee 18-in-1 symphony $15.00 (dashboard strip unconfirmed).
- Round 2: fiber dash kit selected = KIEND AliExpress 6in1 8m Cigarette $16.69 + app footwell $14.69 (both by Dec 4); added as draft `car-glow-fiber-dash-kit`. Christmas string lights NOT sourced: no verified 12V multicolor spool you can order one at a time; US Christmas Light Source 12V = $0.50/bulb; Alibaba Kiara 300-LED needs custom 12V + 25-day lead. Next: RFQ for 12V 300-LED 30 m spool.
- Shopify is NOT connected from Claude. The store connection (My Store 3, `whipef-3h`) lives in ChatGPT. Nothing was created in Shopify.

## Ideas queued for next session

- Owner wants "one more design" rendition after reviewing v5.
- Own footage: one night shoot of a real install would replace every reference clip.
- AI-generated hero film (start/end image → Veo/Kling/Seedance) is an option the owner saved.
- Simplify the Build page further (fewer steps visible at once) for conversion.

## Change log

- **v6 (2026-11-22):** new link, v1–v5 untouched. Archivo display type; hero keeps one film at a time with a footage note per look; RGB look/demos switched from addressable-pixel clips (supercar-palette, film-rgb, look-rgb) to the single-color red clip with a labelled simulated color change (new `coverage/dense-red-wide.mp4`); new options overview (4 cards with starting prices); new showcase (4:5 video frame beside copy, price, Build this kit / Add to a kit / Join the waitlist; only the on-screen film plays; RGB color swatches); build page reordered (kit first) with a kit + underglow = total breakdown; RGB product page gallery = single-color clips only; fades no longer hide buttons from keyboard users. QA: `npm run qa` all passing (adds showcase one-film, pause, reduced-motion, breakdown checks).

- **v5 (2026-11-14):** 4-section homepage, single hero film on all screens (new wide cuts with blurred surroundings), priced collection deck with Choose button, How it works over a new black-backdrop McLaren clip, Build/Pricing/Install pages, phone menu, serif type, always-on video, quieter background string.
- **v4 (2026-11-13):** Christmas headline and garland, green aurora, scroll car on a light string, 3D coverage deck, iPhone margin fix.
- **v3:** full-screen scenes for phones, scroll-stepped product films.
- **v2:** four-look video hero, WebGL background, animated options, color picker.
- **v1:** first cinematic build, 18-variant catalog, media manifest, QA script.

- 2026-11-22: KTRLIGHT check for Shopify drafts 15441314742576 (RGB Strings) and 15441315037488 (P25 Mesh) in `docs/sourcing/ktrlight-dsers-check.md`. DSers blocked (Advanced plan needed), Shopify not connected; nothing mapped or connected to checkout; website untouched.

- 2026-11-22: Shopify bridge. ChatGPT created 3 draft Shopify products with 18 variants matching the catalog SKUs (static 15441340989744, rgb 15441341022512, mapping 15441341055280). Their IDs are in `src/data/shopify-bridge.json`. The build page shows a "Checkout" button (Shopify cart link `https://<shopDomain>/cart/<variantId>:1`) only when `canPurchase` and that variant's `availableForSale` are both true; today both are false, so nothing is buyable. To sell a kit: make the Shopify product active and published to the Online Store, remove the storefront password, set the two flags, rebuild. QA checks every SKU is mapped once with the catalog price and that no cart link appears while `canPurchase` is false.

- 2026-11-22: Owner approved selling the 4 add-ons (fiber dash, eyes, underglow, interior). `shopify-bridge.json` now has an `addons` block (10 SKUs, prices from shopify-addons-draft.csv) with empty variant IDs. Pricing page shows an "Add-ons you can order today" section with Shopify checkout buttons only for add-on variants that have a numeric `variantNumericId` and `availableForSale: true`. Waiting on ChatGPT/Shopify for the IDs.

- 2026-11-22: Add-ons LIVE in Shopify (cdee2r-yy): Car Glow Fiber Dash Kit 15441361961264, Animated Eyes 15441361994032, App Underglow 15441362026800, Interior Kit 15441362059568. All ACTIVE, on Online Store, inventory not tracked/continue selling, cost per item set. 12 variant IDs filled in `shopify-bridge.json`; Pricing page shows 12 working checkout buttons. Storefront password still ON (owner must turn off in Online Store > Preferences). Site not deployed yet.

- 2026-11-22: v7 published (https://claude.ai/artifact/SgaiZcBtra52JbrqtgRstG, private until owner shares it): v6 design + 12 live add-on checkout buttons on Pricing (open Shopify checkout in a new tab). Permanent hosting: drag `carglow-site.zip` (the `dist/` build) onto app.netlify.com/drop.

- 2026-11-24: Owner rejected the v6/v7 look after going live and asked for the entire v5 build. v8 = v5 files restored from cbf5adf (home, styles, builder order, product pages, catalog media, QA) plus the Shopify bridge, Pricing add-on checkout section (12 live buttons), gated kit Checkout button, and the focus/reveal accessibility fix. QA passes. Note: the live Shopify storefront cdee2r-yy still shows the AuraCarLights V2 theme; the Car Glow site is separate until hosted (Vercel/Netlify) or converted to a theme.

- 2026-11-28: OWNER DECISION — both Shopify stores (cdee2r-yy and whipef-3h) must have MATCHING prices. Source of truth: cdee2r-yy, which already has the 50–60% margin prices set on 2026-11-24 (67 variants). Approved next: RGB $879/$995/$1,115, Mapping $1,599/$1,749/$1,995 (underglow variants add +$45/+$45/+$58), App Underglow S/M Lights Only $41.99, Static unchanged until the string-light RFQ. See docs/pricing/kit-pricing-2026-11-28.md. Not yet applied: this session's Shopify login was revoked by switch-shop and could not re-authenticate.

- 2026-11-28: My Store 3 (whipef-3h, domain carglow.space) now matches cdee2r-yy prices (35 variants, costs saved) plus approved RGB $879/$995/$1,115 and Mapping $1,599/$1,749/$1,995 (+$45/+$45/+$58 underglow), App Underglow S/M Lights Only $41.99. All non-$0 products ACTIVE, on Online Store, continue-selling. Site catalog + bridge prices updated to match whipef-3h (Static shows whipef's $299/$399/$499). STILL TODO: cdee2r-yy RGB/Mapping/UG-S/M-LO prices and its Static ($45, losing money) need the same update (requires Shopify switch-shop + sign-in).

- 2026-11-28: Pricing rule is now code. `src/data/pricing-model.json` holds kit cost estimates and targets (RGB $350, Mapping $525, fee 2.9% + $0.30); `python3 scripts/price_kits.py --write` computes retail = ceil((cost + target + 0.30)/0.971) + underglow add-on and writes catalog.json and shopify-bridge.json. QA fails if site prices drift from the formula. Live whipef-3h set to the exact results: RGB $881/$995/$1,113 (UG $926/$1,040/$1,171), Mapping $1,602/$1,741/$1,994 (UG $1,647/$1,786/$2,052). Update kit cost lines in pricing-model.json when real supplier quotes arrive, rerun, then push prices to Shopify.

- 2026-11-28: Static Classic hidden (DRAFT) in whipef-3h until the string-light RFQ returns (35% target can't beat Honoson ~$300/4,800 LEDs yet). Site: static variants availableForSale false, so Static shows early access instead of Checkout. cdee2r-yy still has Static ACTIVE at $45 (needs switch-shop).

## 2026-11-28 — Product reverse engineering (docs/kits/)
- REPORT.md: video-by-video forensics with confidence labels, shared-hardware answer, tier rebuild, power/safety, recommendation.
- vehicle-kit-matrix.csv/json (81 rows) from build_kits.py; sourcing-master.csv (26 components); install-guide.md; diagrams/*.svg.
- Finding: evidence installs use 2,000–4,000 LEDs full-body, below pricing-model.json assumptions. Live prices clear all targets; no prices changed.
- 2026-11-28 update: MINI + Civic watched in full (Watch Any Video); both Camry videos + Twinkly review frame-checked via TinyFish ($1.41). All 21 videos now covered.

## 2026-11-28 — Owner priority 1: protect stores
- Site: RGB + Mapping kit checkout turned off in shopify-bridge.json (Static was already off). Add-ons stay buyable. QA passes.
- Shopify: "sold out" change for unfulfillable variants is approved by the owner but NOT applied yet — the connector is logged out after switch-shop; needs owner sign-in.
- DSers MCP still returns PLAN_RESTRICTION (account behind the connector is below Advanced).
- 2026-11-30: APPLIED in Car Glow (whipef-3h): 30 variants set to "sold out" (inventory tracked, policy DENY, 0 stock): RGB kit (6), Mapping kit (6), Graphic Pro (3), Graphic Elite (2), Aura Holiday Hood/Full Car/Dense, Aura Accent/Coupe/Ultimate (6), Aura Classic Small, Aura RGBIC Underglow, Aura Underglow AURA-UG-4. Products stay ACTIVE and published; prices, media and pages unchanged. Still buyable: Car Glow App Underglow, Animated Eyes, Fiber Dash Kit, Interior Kit. 0 orders. To re-enable a variant: set inventoryPolicy CONTINUE (or add stock).
- AuraCarLights (cdee2r-yy) NOT yet changed: needs switch-shop + owner sign-in.

## 2026-12-02 — Site matches the live store again (owner decision)
- The live whipef-3h store had changed after 11-30: RGB $269/$389/$519, Mapping $549/$799/$1,049 and Static $259/$349/$449 (plus new Static "Lights only" $179/$249/$319) are ACTIVE and buyable. Underglow kit variants are sold out.
- Owner chose "match live store": kit checkout is ON again in shopify-bridge.json (underglow kits off), catalog prices synced, light counts = what ships per DSers (Static/RGB 2,000/3,000/4,000; Mapping 4,000/6,000/8,000), "What's in the kit" lists the real DSers parts (RGB/Mapping say 12V power not included).
- pricing-model.json: earnings formula paused (targets null); fixedPrices hold the live prices so QA's pricing check passes. Underglow catalog prices = base + add-on (not sold).
- Same build pushed to the live Car Glow theme #166559777025 on carglow.space.
- Open: RGB/Mapping strings (2 cm pitch, 20 m each) cover only ~1/4 of a car; no 12V power in those kits.
- 2026-12-02 (later): Owner approved ~40% gross prices. RGB $349/$519/$699, Mapping $699/$1,049/$1,399 set in whipef-3h, catalog, bridge, pricing-model fixedPrices, live theme and Vercel. Static unchanged.
- 2026-12-02 (RGB rebuild): Owner approved a full-wrap RGB kit. Per string: KTRLIGHT 12V WS2811 1,000-pixel string at 10 cm pitch (100 m), AliExpress 3256809111380310, ~$114.30; plus 1 GLEDOPTO ESP32 WLED Mic controller ($19.68). Plus 1 AL-SWITCH 10AWG SAE-to-ring fused harness (3256808967653129). Strings 2/3/4 for S/M/L. Estimated cost $287/$426/$565 (set as Shopify cost per item). Prices $479/$699/$949 (~40% margin); underglow variants still sold out. DSers advanced mapping updated to match. Power: cap brightness at ~5-8A per string; run with the engine on or from a 12V power pack (not included). No sample ordered yet.
- 2026-12-02 (RGB controllers): Owner chose 2 controllers per string (500 px each) to stay inside the supplier's 800-pixel controller rating. Controllers now 4/6/8 in DSers, catalog and kit pages. Cost per item now $326.36/$485.04/$643.72; prices unchanged at $479/$699/$949, so gross margin is ~32%/31%/32% before fees.
- 2026-12-02 (RGB reprice): Owner approved going back to ~40%. RGB now $549/$809/$1,079 (40.6%/40.0%/40.3% gross before fees) in whipef-3h, catalog, bridge, pricing-model fixedPrices and theme. Shopify underglow variants left as they were (sold out).
