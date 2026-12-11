# Car Glow — Homepage, Pricing & Underglow Sourcing: Before/After Report

Store: carglow.space (whipef-3h.myshopify.com) · Date: 2026-12-11

---

## 1. Homepage corrections

| | Before | After |
|---|---|---|
| Homepage layout | Pushed a full "AVAILABLE NOW" add-on grid (Fiber Dash, Animated Eyes, App Underglow, Interior Kit, Power Station Adapter, Pixel Sign, Devil Eyes, Picture Panel) above the footer, competing with the three primary kits | Add-on grid removed from the homepage. Homepage now ends on the kit collection → "Three steps to glowing" → CTA. Add-ons are **not hidden or discontinued** — they remain fully buyable on `/?view=pricing` (nothing drafted/paused, per standing rule) |
| Stale date copy | Two places still said "order by Dec 8" (already passed) and one promised Christmas delivery for 7–15-day-ship kits | Both corrected: Static Classic keeps its real Dec 16 Christmas cutoff (2–5 day ship); RGB/Mapping now say "ships in 7–15 business days" — the original, defensible estimate, not a new date promise |
| Required vs. optional equipment | Static Classic's description unconditionally said hardware (inverter, battery cable, tape, tools) was "in the box" — true for Full kit, **false** for the $179 "Lights only" variant, which excludes all of it | Description rewritten: explicitly separates "Full kit" (plug-and-play) from "Lights only" (strings + remote only, hardware **not included**), stated before the Buy button |
| Power source for RGB/Mapping | Descriptions said "12V power source... not included" with no path to a compatible one | Added a direct link to the Power Station Adapter ($199) as a clearly optional, not-auto-charged accessory, in both descriptions |
| Pre-checkout recommendation — builder (Vite app) | The builder's "Checkout" link is a `/cart/{id}:1` permalink that **skips the cart page and goes straight to Shopify checkout** (confirmed by live navigation, with and without `return_to=/cart`) — so a cart-page banner alone would never be seen on this path | Added an explicit, unchecked-by-default **"Add Power Station Adapter — $199"** checkbox to the builder's summary panel, shown only for RGB/Mapping (not Static, which already bundles its own hardware). Checking it appends the adapter's variant to the same cart permalink and updates the shown total. Verified end-to-end: checking the box changed Checkout · $809 → $1,008 (kit + adapter), and the live Shopify checkout page showed both line items totaling exactly $1,008.00 |
| Pre-checkout recommendation — native cart | Native "Add to cart" on a product page **does** land on `/cart` (confirmed) | Added a new theme section (`carglow-cart-recommend`) to `templates/cart.json`, inserted between the cart items and "You may also like": shows an **optional, not-added-automatically** banner with an "Add Power Station Adapter" button when an RGB/Mapping item is in the cart and the adapter isn't; shows a **required, not included** notice linking to the Full kit when a Static "Lights only" item is in the cart. Verified live: adding an RGB kit showed the optional banner; clicking its button added the $199 adapter as its own line item and the banner then correctly disappeared |
| "You may also like" (Shopify's native recommendation widget) | Already present on cart, pre-dating this work | Confirmed it surfaces generic accessories (Animated Eyes, App Underglow, Devil Eyes, Fiber Dash) — useful cross-sell, but **not** a stand-in for the compatible-accessory logic above; kept as-is, not relied on for the specific ask |

Nothing is auto-charged anywhere: every accessory link above requires the customer to click/check it themselves.

---

## 2. Underglow pricing and sourcing

**Why it was ~$89:** confirmed directly from Shopify (the live variant prices read before any price change this project made): standalone App Underglow ran $49.99–$69.99 for Lights Only and $64.99–$84.99 for Complete Kit depending on size — the Large Complete Kit, at $84.99, is the closest documented match to "$89." The kit-bundle "+underglow" upcharge was a flat $45 (Small/Medium) or $58 (Large) on top of the kit price. Whichever tier the owner had in mind, every one of them was priced well above the new figures below, and the underlying DSers supplier mapping was also wrong: all 6 standalone variants (and all 9 kit-bundle "+underglow" variants) were mapped to the supplier's **"Colorful"** sub-variant — a plain color-changing strip with **no app/remote control** — while the storefront advertised "App color-changing underglow with music sync."

### Supplier research (underglow only — see Section 4 for scope)
- Current/kept supplier: AliExpress, **"Car Underglow Neon Light Flexible LED Strip Underbody Remote/APP Control RGB Dream Color..."** — [aliexpress.com/item/1005007163975887.html](https://www.aliexpress.com/item/1005007163975887.html) — 92 orders, 4.7★, freight $1.99 flat (AliExpress Selection Standard, 7–17 days, tracked). Same product, different **sub-variant**: switched from "Colorful" (no app control, mismatched to the listing) to **"APP"** (has app/remote control, matches the listing) — available at every size, same seller, same proven order history.
- Alternative considered and rejected: [aliexpress.com/item/1005006831061778.html](https://www.aliexpress.com/item/1005006831061778.html) ("Car Flexible Underglow Strip Light LED Underbody APP Remote Sound Control...") — only 5 orders (vs. 92), no Large size, and not reliably cheaper ($17.39 Small vs. $18.85 — marginal; $23.69 for the 90–120 cm tier vs. $21.55 — actually worse). Not worth the reliability trade-off.
- 1688 keyword search and general web search for Alibaba listings did not surface a clearly better, dropship-integrated alternative; prior research in this project found cheaper Alibaba/LumenX listings (~$17.65–$21.84, MOQ 1) but **not connected to any dropship-automation app** — would mean manual order placement per sale, weighted lower given the "no upfront inventory, dropship-automation" requirement.

### DSers remapping (all 15 underglow-touching variants, Colorful → APP sub-variant)
| Product | Variant | Old supplier sub-variant | New supplier sub-variant |
|---|---|---|---|
| Car Glow App Underglow | Small (Lights Only + Complete Kit) | 60cm 90cm **Colorful** | 60cm 90cm **APP** |
| Car Glow App Underglow | Medium (Lights Only + Complete Kit) | 90cm 120cm **Colorful** | 90cm 120cm **APP** |
| Car Glow App Underglow | Large (Lights Only + Complete Kit) | 120cm 150cm **Colorful** | 120cm 150cm **APP** |
| Static Classic | Small/Medium/Large "+ underglow" bundle | 60/90/120cm **Colorful** | 60/90/120cm **APP** |
| Color-Changing RGB | Small/Medium/Large "+ underglow" bundle | 60/90/120cm **Colorful** | 60/90/120cm **APP** |
| Graphic Mapping | Small/Medium/Large "+ underglow" bundle | 60/90/120cm **Colorful** | 60/90/120cm **APP** |

All 15 confirmed updated and read back successfully by DSers.

### Pricing — standalone App Underglow
Landed cost = supplier price + $1.99 freight. Selling price = landed cost ÷ 0.60 (40% gross-margin target), then rounded to a clean price in the $29.99–$49.99 band the owner asked for (Lights Only) and a matching Complete Kit uplift.

| Size | Old price (Lights/Complete) | Old supplier cost ("Colorful") | New supplier cost ("APP") | Landed cost | New price (Lights Only) | Gross margin | Margin after card fees* |
|---|---|---|---|---|---|---|---|
| Small | $49.99 / $64.99 | $28.59 | $18.85 | $20.84 | **$34.99** | 40.4% | 36.7% |
| Medium | $59.99 / $74.99 | $32.29 | $21.55 | $23.54 | **$39.99** | 41.1% | 37.5% |
| Large | $69.99 / $84.99 | $36.69 | $23.09 | $25.08 | **$44.99** | 44.3% | 40.7% |

**Complete Kit fulfillment gap — now fixed.** The 3 Complete Kit variants' DSers mapping previously pointed only at the single underglow-strip supplier product, the same as Lights Only — no fuse-tap kit or VHB tape was actually in the Advanced Mapping, so a DSers auto-order would have shipped the same box as Lights Only despite charging more. Fixed: each Complete Kit variant's Advanced Mapping now has 3 lines (strip + fuse-tap kit + tape), read back and confirmed. Real, in-stock listings replace the two rough estimates the original cost basis used:

| Part | Listing | Price | Freight | Stock |
|---|---|---|---|---|
| Add-a-fuse tap kit, "10PCS 3Types" (Mini/Low-profile Mini/Micro2) | [aliexpress.com/item/1005012650805296.html](https://www.aliexpress.com/item/1005012650805296.html) | $6.59 | $1.99 | 9,983 |
| 3M VHB double-sided tape, 10 mm × 3 m | [aliexpress.com/item/1005008729478317.html](https://www.aliexpress.com/item/1005008729478317.html) | $4.49 | $1.99 | 73 |

That's $15.06 in real extra parts cost (fuse-tap $8.58 landed + tape $6.48 landed), not the $11.76 estimate the original Complete Kit price was set against — each AliExpress line is a separate seller, so it ships (and is costed) as a separate $1.99-freight line rather than one combined shipment. At the current Complete Kit prices, margin is lower than planned:

| Size | Complete Kit price | Real landed cost (LO cost + $15.06) | Gross margin | Margin after card fees* |
|---|---|---|---|---|
| Small | $54.99 | $35.90 | 34.7% | 31.3% |
| Medium | $58.99 | $38.60 | 34.6% | 31.2% |
| Large | $61.99 | $40.14 | 35.2% | 31.9% |

*Assumes a representative 2.9% + $0.30 card-processing fee; actual Shopify Payments rate may differ.

**Repriced, with the owner's approval.** Complete Kit is now **$59.99 / $64.99 / $66.99** (S/M/L), up from $54.99/$58.99/$61.99 — cost ÷ 0.60 rounded to the next .99, restoring ~40% gross margin against the real $15.06 parts cost:

| Size | New Complete Kit price | Real landed cost | Gross margin | Margin after card fees* |
|---|---|---|---|---|
| Small | $59.99 | $35.90 | 40.2% | 36.8% |
| Medium | $64.99 | $38.60 | 40.6% | 37.3% |
| Large | $66.99 | $40.14 | 40.1% | 36.7% |

Shopify prices updated, `shopify-bridge.json` resynced, rebuilt and redeployed, and verified live: `/?view=pricing` shows $59.99 for Small Complete Kit, and a real Shopify checkout session for that exact variant confirmed a $59.99 total. Did not submit payment.

### Pricing — kit "+underglow" bundle upcharges
Old upcharges were a flat $45 (Small/Medium) / $58 (Large) added to every kit regardless of size scaling. After the new, lower standalone prices, that flat upcharge would have made bundling underglow into a kit *more expensive* than buying it separately — a fairness problem. Fixed by setting each kit's upcharge equal to the new standalone Lights-Only price for that size, so bundling is never worse than standalone:

| Size | Old upcharge | New upcharge |
|---|---|---|
| Small | $45 | **$34.99** |
| Medium | $45 | **$39.99** |
| Large | $58 | **$44.99** |

Applied uniformly to all 9 kit "+underglow" variants (Static, RGB, Graphic Mapping × S/M/L):

| Kit | Size | Old price | New price |
|---|---|---|---|
| Static Classic | S / M / L | $304.00 / $394.00 / $507.00 | **$293.99 / $388.99 / $493.99** |
| Color-Changing RGB | S / M / L | $594.00 / $854.00 / $1,137.00 | **$583.99 / $848.99 / $1,123.99** |
| Graphic Mapping | S / M / L | $744.00 / $1,094.00 / $1,457.00 | **$733.99 / $1,088.99 / $1,443.99** |

### A real bug this caught: the storefront was showing stale prices
The Vite app's own data files (`catalog.json`, `shopify-bridge.json`) — which drive the homepage, pricing page and kit builder — still held the **old** underglow numbers after the Shopify-side prices above were set. Customers would have seen one price in the builder/pricing table and been charged a different one at checkout. Caught and fixed: both files resynced to the corrected prices, matching exactly what checkout now charges (verified live on `/?view=pricing` and in a real checkout session, see Section 3).

Also fixed in passing: `money()` formatted every price as a whole dollar (e.g. "$294"), hiding the actual ".99" checkout price; now shows cents whenever the price isn't a whole dollar.

---

## 3. Testing performed

- Homepage (desktop + mobile 375×812): no add-on grid, corrected copy, hero/CTA intact.
- `/?view=pricing`: all 18 kit prices and 8 standalone add-ons verified to match the new Shopify prices exactly, including cents.
- `/?view=build`: RGB and Mapping techs show the optional Power Station Adapter checkbox (off by default); Static does not. Checking the box updates the displayed total and the Checkout link.
- **Live checkout verified**: builder → Checkout with the adapter checked → real Shopify checkout page showed both line items ("Car Glow — Color-Changing RGB Exterior Light Kit, Medium" $809.00 + "Car Glow Power Station Adapter" $199.00) totaling exactly **$1,008.00**. Did not submit payment.
- **Returning-visitor check**: checked the adapter box, then reloaded the page. `localStorage` still remembered the box had been checked, but the checkbox rendered unchecked on load regardless — confirming the fix never lets a prior session silently pre-check a paid add-on.
- Native Static Classic product page: description now shows the Full kit/Lights only split before Add to cart.
- Native cart page: adding an RGB kit without the adapter showed the new "Optional, not added automatically" banner; clicking its button added the adapter as its own $199 line and the banner correctly disappeared once it was present. Adding a Static "Lights only" item showed the new "Required, not included" notice linking to the Full kit.
- Confirmed (via a direct live-theme pull/diff after pushing) that no theme-editor settings, `cart.json`, or `product.json` content were reverted by any of this session's theme pushes.

---

## 4. Scope not covered in this pass

- Only **App Underglow** was re-sourced and re-priced against the 40%-margin target. The three main kits' own base pricing (pixels, WLED controllers, inverters, harnesses) and the other standalone add-ons (Fiber Dash, Animated Eyes, Interior Kit, Power Station Adapter, Pixel Sign, Devil Eyes, Picture Panel) were **not** re-audited against cheaper Alibaba/AliExpress/1688 alternatives — the owner's message specifically flagged the $89 underglow figure, so that's where the research time went.
- **Duplicate DRAFT products** found during the product audit, not cleaned up (no instruction to delete them; flagging only): two MEIND inverter listings, two GLEDOPTO WLED controller listings, two pixel-string listings, and two trim-tool listings — one set at raw cost, one marked up — all DRAFT status, not visible on the storefront, left over from DSers pre-publish imports.
- The Complete Kit fulfillment gap described in Section 2 (fuse-tap kit/tape not actually in the DSers mapping).

---

## 5. Constraints honored
- No inventory or subscriptions purchased.
- Existing branding, products, and the working checkout were reused; nothing was broken (verified above).
- Nothing was hidden, paused, or set to draft — Graphic Mapping remains the hero product, first on the homepage, fully buyable; all add-ons remain buyable on the pricing page.
