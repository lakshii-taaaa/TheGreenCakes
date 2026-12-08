# The Green Cakes: Whimsical Digital Patisserie

Official multi-page boutique bakery website for **The Green Cakes** (`@thegreencakes`), a **100% eggless, pure-vegetarian cloud patisserie** in **Kanpur, Uttar Pradesh**, founded in 2023 by **Mrs. Ritu Tiwari** (Founder) and **Ananya Tiwari** (Co-Founder & Manager).

- **Live Website:** [https://lakshii-taaaa.github.io/TheGreenCakes/](https://lakshii-taaaa.github.io/TheGreenCakes/)
- **Source Code Repository:** [https://github.com/lakshii-taaaa/TheGreenCakes](https://github.com/lakshii-taaaa/TheGreenCakes)
- **Developed By:** Lakshita Gupta (`Copyright © 2026 Lakshita Gupta`)

---

## Brand & Business Overview

- **Brand Tagline:** *100% Eggless. 100% Pure. 100% Made With Love.*
- **Pickup Location:** 29/46 Sirki Mohal, near Kamla Tower, Kanpur, Uttar Pradesh
- **WhatsApp & Phone:** `+91 9555166115`
- **Instagram:** [@thegreencakes](https://www.instagram.com/thegreencakes/)
- **Operating Model:** Freshly baked to order cloud bakery (no pre-stocked shelf inventory)

---

## Verified Menu & Pricing (100% Eggless)

| Product | Size / Variety | Price |
|---|---|---:|
| Bento Cake | All 7 available flavours | ₹250 |
| Chocolate Cake | ½ kg | ₹400 |
| Chocolate Truffle Cake | ½ kg | ₹550 |
| Pineapple Cake | ½ kg | ₹350 |
| Blueberry Cake | ½ kg | ₹350 |
| Strawberry Cake | ½ kg | ₹350 |
| Butterscotch Cake | ½ kg | ₹350 |
| Black Forest Cake | ½ kg | ₹350 |

Additional custom and seasonal creations (including the *Van Gogh Starry Night Cake*, *Fresh Mango Bliss Square Cake*, *Peacock Feather & Flute Gold-Leaf Cake*, *Sky-Blue & Ivory Two-Tier Pearl Cake*, and *Ribbon-Tied Dessert Tub Gift Box*) are showcased across the Menu and Custom Studio with direct WhatsApp quotation links.

---

## Key Website Features

1. **Opening Self-Assembling Cake & Finale Builder:** Animated SVG cake assembly on first visit (with Skip and `prefers-reduced-motion` support), plus a scroll-triggered self-building cake stand at the bottom of the homepage (`index.html`).
2. **Bread & Chocolate Ganache Scroll Progress Bar:** Fixed top progress bar across all pages styled as golden brioche bread filling with glossy chocolate ganache and sugar sprinkles as visitors scroll.
3. **"Choose From Our Cakes" Showcase Stand:** Interactive sculpted porcelain cake stand on `index.html` with synchronized photography, descriptions, exact `₹` pricing, flavour selectors, expandable ingredients & allergen details, quantity stepper, and mobile swipe support.
4. **Full Menu & Individual Product Pages (`menu.html`, `product.html`):** Category filters, live search, a 9-photo scrollable Bento Cake gallery carousel, Seasonal & Custom Editions grid, Dessert Tub Gift Box feature, Recipe Journal modal, and individual product galleries.
5. **10-Step Custom Cake Design Studio (`custom-cake.html`):** Interactive builder with live-updating SVG cake sketch (reacting to shape, frosting finish, decoration style, and piped cake message), inspiration photo upload preview, and structured WhatsApp design dispatch.
6. **Customer Love Letter Archive (`reviews.html`):** Seven genuine customer WhatsApp reviews displayed verbatim inside interactive paper envelopes and postcards with original screenshot verification (`docs/REVIEW_EXTRACTION.md`) and a moderated WhatsApp review submission form.
7. **Founders' Recipe Scrapbook (`about.html`):** Editorial storytelling of Ritu Tiwari and Ananya Tiwari presented in a unified founders showcase card with toggleable photographs, horizontal milestone timeline, and three core brand promises.
8. **Illustrated Kanpur Pickup Map & Contact (`contact.html`):** Custom illustrated neighborhood map of Kamla Tower and Sirki Mohal, live IST Open/Closed bakery sign, multiple pickup cake previews, Google Maps integration, and dual WhatsApp / Email inquiry routing.
9. **Digital Order Counter & Little Receipt Printer (`order.html`):** Persistent `localStorage` basket across all 8 pages, floating paper Order Ticket, formatted WhatsApp checkout (`https://wa.me/919555166115`), confirmation notice, Thank-You card, and an animated vintage thermal receipt printer supporting PDF download (`jsPDF` with print fallback), browser printing (`@media print`), and clipboard copy.
10. **Theme Switcher & Tactile Whimsy:** Daytime Patisserie light mode and Midnight Chocolate dark mode, Pinterest-inspired textured paper backgrounds, torn paper corners, 3D celebration stickers, draggable hero elements, and desktop-only custom patisserie cursor.

---

## Repository Structure

```text
TheGreenCakes/
├── .nojekyll                   # Disables Jekyll processing for static GitHub Pages delivery
├── .gitignore                  # Ignores OS/editor temporary files
├── README.md                   # Project overview, feature list, and maintenance guide
├── index.html                  # Homepage: cake intro, hero, counter strip, cake stand & finale builder
├── menu.html                   # Full 100% eggless catalogue, Bento carousel, seasonal & gift box menu
├── product.html                # Individual cake detail view (?id=...)
├── custom-cake.html            # 10-step Custom Cake Studio with live SVG preview
├── reviews.html                # Love Letter Archive with interactive envelopes & screenshot proofs
├── about.html                  # Founders' Recipe Scrapbook & journey timeline
├── contact.html                # Illustrated Sirki Mohal / Kamla Tower pickup map & inquiry form
├── order.html                  # Order basket, WhatsApp checkout & Little Receipt Printer
├── css/
│   ├── tokens.css              # Light & Midnight Chocolate colour variables and typography tokens
│   ├── base.css                # Reset, accessibility, typography & textured paper section backgrounds
│   ├── components.css          # Loader, floating nav, ganache bar, drawers, 3D stickers & footer
│   └── pages.css               # Page layouts, sculpted cake stand, studio, envelopes & print styles
├── js/
│   ├── data.js                 # Centralized brand config, menu pricing, showcase items & reviews
│   ├── theme.js                # Light/Dark mode persistence
│   ├── basket.js               # Persistent shopping basket & WhatsApp message formatter
│   ├── layout.js               # Shared header, ganache scroll bar, mobile drawer, journal & footer
│   ├── loader.js               # Self-assembling opening cake animation controller
│   ├── interactions.js         # Custom cursor, draggables, parallax, reveals & 3D stickers
│   ├── cakestand.js            # Interactive "Choose From Our Cakes" stand controller
│   ├── menu.js                 # Menu filtering, search, Bento carousel & showcase rendering
│   ├── product.js              # Individual product gallery & flavour selection
│   ├── custom-cake.js          # 10-step customizer & live SVG preview engine
│   ├── reviews.js              # Envelope/postcard viewer & screenshot modal
│   ├── contact.js              # Live open/closed sign & contact form routing
│   └── order.js                # Order review, animated Little Receipt Printer & jsPDF export
├── assets/
│   └── images/                 # Official logo, cake photographs, founder photos & review screenshots
└── docs/
    └── REVIEW_EXTRACTION.md    # Verbatim extraction audit of the 7 WhatsApp review screenshots
```

---

## Technology Stack & Architecture Decisions

- **HTML5, CSS3 & Modular Vanilla JavaScript (`window.TGC`):** Built without a build pipeline or bundler so the site runs identically over static HTTPS hosting (GitHub Pages) and local preview (`index.html`).
- **Google Fonts:** `Fraunces` (headings), `DM Sans` (body & pricing), and `Caveat` (handwritten annotations).
- **jsPDF (CDN) + `@media print`:** Generates downloadable bakery receipts with an automatic browser print fallback.
- **WhatsApp Click-to-Chat (`wa.me`):** Enables zero-cost real-time order and custom quote submission without a paid backend server or payment gateway.

---

## Updating Content & Configuration (`js/data.js`)

All core business details, menu items, prices, photos, and reviews are centralized in `js/data.js`:
1. **Menu Prices & Products:** Edit `TGC.PRODUCTS` (prices flow automatically into the Cake Stand, Menu, Basket, Sweet Receipt, PDF, and WhatsApp order text).
2. **Photos:** Place new `.jpg` or `.png` files in `assets/images/` and update their paths in `TGC.PRODUCTS` or `TGC.CUSTOM_SHOWCASE`.
3. **Business Info & Opening Hours:** Edit `TGC.BRAND` (`whatsappNumber`, `address`, `hours`, and `emailPlaceholder`, where `hours` and `emailPlaceholder` are editable placeholders).
4. **Customer Reviews:** Edit `TGC.REVIEWS` (and retain original screenshots in `assets/images/` for verification).

---

## External Integrations & Notes

- **Order Confirmation:** Because there is no backend database or automated payment gateway, submitting via WhatsApp sends a formatted order or custom-quote request to `+91 9555166115`; orders are confirmed only after The Green Cakes team acknowledges them.
- **Custom Cake Reference Photos:** Uploaded inspiration photos are previewed locally in the browser; customers attach the image manually inside the WhatsApp chat after it opens.
