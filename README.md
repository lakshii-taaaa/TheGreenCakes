# The Green Cakes — Whimsical Digital Patisserie

Official multi-page boutique bakery website for **The Green Cakes** (`@thegreencakes`), a 100% eggless cloud patisserie in **Kanpur, Uttar Pradesh**, founded by **Mrs. Ritu Tiwari** (Founder) and **Ananya Tiwari** (Co-Founder & Manager).

---

## Live Hosting & Repository Hub Guide (GitHub Pages)

This project is built as a **zero-build static website** (HTML5, CSS3, Vanilla JS) with `.nojekyll` included, so you can upload this entire folder (`website/`) directly to GitHub and publish it free on **GitHub Pages** without installing Node.js or running any build step.

### 1. Create Your Repository on GitHub
1. Open **[https://github.com/new](https://github.com/new)** (sign in to your GitHub account).
2. Name the repository `the-green-cakes` (or any name you prefer) and set visibility to **Public**.
3. Click **Create repository**.

### 2. Upload This Folder Directly (No Git CLI Needed)
1. On your new repository page, click **uploading an existing file**.
2. Open `C:\Users\gupta\OneDrive\Desktop\website` on your computer.
3. Select **all files and folders inside** `website/` (`index.html`, `menu.html`, `product.html`, `custom-cake.html`, `reviews.html`, `about.html`, `contact.html`, `order.html`, `README.md`, `.nojekyll`, `.gitignore`, `assets/`, `css/`, `js/`, `docs/`) and drag them into the GitHub upload area.
4. Wait for all images in `assets/images/` to finish uploading, then click **Commit changes**.

### 3. Activate Your Live GitHub Pages Website Link
1. Go to your repository's **Settings → Pages** (or `https://github.com/<your-username>/the-green-cakes/settings/pages`).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~1–2 minutes and refresh the Pages screen. Your live website URL will be:
   - **Website Link:** `https://<your-username>.github.io/the-green-cakes/`
   - **Repository Link:** `https://github.com/<your-username>/the-green-cakes`

---

## Project Structure

```text
website/
├── .nojekyll               # Ensures GitHub Pages serves all assets directly
├── .gitignore
├── README.md
├── index.html              # Self-assembling cake loader, hero, bakery window, interactive cake stand
├── menu.html               # Full 100% eggless catalogue, filters, Bento flavour picker, showcase reel
├── product.html            # Individual product page (?id=...) with gallery, ingredients & allergens
├── custom-cake.html        # 10-step Custom Cake Studio with live SVG preview & WhatsApp quotation
├── reviews.html            # Love Letter Archive with interactive envelopes, postcards & screenshots
├── about.html              # Founders' Recipe Scrapbook & horizontal timeline
├── contact.html            # Illustrated Kanpur pickup map, open/closed sign & WhatsApp contact form
├── order.html              # Digital Order Counter, WhatsApp checkout & Little Receipt Printer (PDF/Print)
├── assets/images/          # Official logo, cake photos & original WhatsApp review screenshots
├── css/                    # tokens.css, base.css, components.css, pages.css
├── js/                     # Centralized data.js + modular feature scripts
└── docs/                   # REVIEW_EXTRACTION.md verbatim screenshot audit
```

---

## How to Update Everything in One File (`js/data.js`)

1. **Change Prices, Products, Flavours, or Ingredients:** Open `js/data.js` and edit `TGC.PRODUCTS`. All prices automatically flow into the Cake Stand, Menu, Product Details, Order Basket, Sweet Receipt Printer, PDF export, and WhatsApp checkout message.
2. **Change Images:** Drop new `.jpg`/`.png` files into `assets/images/` and update the `image:` or `gallery:` paths in `js/data.js`.
3. **Change Business Details / WhatsApp / Timings:** Edit `TGC.BRAND` in `js/data.js`:
   - `whatsappNumber`: currently `'919555166115'` (format: country code + 10-digit number without `+`).
   - `hours`: currently set to an editable placeholder (`10:00 AM – 8:00 PM IST`). Update `openHour` / `closeHour` / `display` as needed.
   - `emailPlaceholder`: currently `'hello@thegreencakes.in'` (replace with your official email).
4. **Manage Customer Reviews:** Edit `TGC.REVIEWS` in `js/data.js`. Only publish verified reviews after confirming customer consent.

---

## External Services & Unconnected Backend Notes

- **Ordering & Contact Forms:** Hosted as a static site on GitHub Pages, orders and contact inquiries route cleanly to **WhatsApp (`+91 9555166115`)** via official `https://wa.me/...` links (plus `mailto:` fallback on Contact). There is no backend database or automated online payment gateway; orders are confirmed only when The Green Cakes team replies on WhatsApp.
- **PDF Receipt Download:** Uses `jsPDF` via CDN with automatic fallback to the browser's styled `@media print` receipt layout (`Save as PDF`) if offline.
