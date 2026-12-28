# Ghanshyam Sweet & Farsan — Business Website

A complete, static, responsive one-page website for **Ghanshyam Sweet & Farsan** (Established 1965, Dombivli West, Maharashtra, India).

Built with **HTML5, CSS3, Vanilla JavaScript, Google Fonts, and Font Awesome** — ready for fast, zero-backend deployment on **Hostinger shared hosting** or **GitHub Pages**.

---

## Project Structure

```text
ghanshyam-sweet-farsan/
├── index.html          # Main one-page website (semantic HTML5, SEO meta, JSON-LD)
├── style.css           # Complete brand styling & responsive layout
├── script.js           # Central config, product catalogue, filters, lightbox & WhatsApp logic
├── 404.html            # Custom branded 404 error page
├── sitemap.xml         # XML sitemap for Google Search Console
├── robots.txt          # Search engine crawling instructions
├── README.md           # Setup & Hostinger deployment guide
└── assets/
    ├── logo-ghanshyam.svg   # Placeholder emblem (replace with original uploaded logo)
    └── images/              # Product, hero, and shop photography
```

---

## 1. How to Update the Logo

A clean placeholder heritage emblem is provided at `assets/logo-ghanshyam.svg` so the layout displays cleanly out of the box.

To use your **original Ghanshyam Sweet & Farsan logo** without altering it:

1. Save your original logo image inside `assets/` (for example: `assets/logo-ghanshyam.png` or `assets/logo-ghanshyam.webp`).
2. Update the `logo` path in `index.html` (header, footer, favicon, Open Graph, JSON-LD) and `404.html`.
3. Update `SITE_CONFIG.logo` inside `script.js` if you reference it dynamically.
4. Recommended logo dimensions: square or slightly horizontal transparent PNG/WebP, around `240×240` px to `512×512` px.

---

## 2. How to Update Phone, WhatsApp, Address & Links

Open **`script.js`** and edit the **`SITE_CONFIG`** block at the very top of the file:

```js
const SITE_CONFIG = {
  businessName: "Ghanshyam Sweet & Farsan",
  phoneDisplay: "+91 XXXXX XXXXX",         // Displayed on the website
  phoneRaw: "+91XXXXXXXXXX",               // Used in tel: links (no spaces)
  whatsappNumber: "91XXXXXXXXXX",          // Country code + 10-digit number (no + or spaces)
  address: "YOUR COMPLETE SHOP ADDRESS, Dombivli West, Thane, Maharashtra 421202",
  hours: "Daily: XX:XX AM – XX:XX PM",
  mapsEmbedUrl: "",                        // Paste Google Maps Embed iframe src URL
  mapsDirectionsUrl: "https://...",        // Paste Google Maps directions URL
  googleReviewWriteUrl: "",                // Paste your Google Review link
  googleReviewsViewUrl: "",                // Paste your Google Business Profile reviews URL
  instagramUrl: "",                        // Optional Instagram profile URL
  facebookUrl: "",                         // Optional Facebook page URL
  domainUrl: "https://YOUR-DOMAIN.com"     // Your live domain
};
```

When you update `SITE_CONFIG`:
- All **Call Now** buttons (`tel:`) update automatically.
- All **WhatsApp Enquiry** buttons (`wa.me/`) — including every product card, hero CTA, contact section, floating button, and contact form — update automatically.
- Shop address, hours, directions link, Google Review buttons, and social icons update automatically.

> Also update the static fallback text inside `index.html` (contact section and JSON-LD `<script type="application/ld+json">` block) so search engines read your exact verified address, phone number, and opening hours directly from the HTML.

---

## 3. How to Add New Products or Update Prices / Availability

All products are stored in a single easy-to-edit array named **`PRODUCTS`** inside **`script.js`**.

Each product entry looks like this:

```js
{
  id: "motichoor-laddu",
  name: "Motichoor Laddu",
  category: "sweets", // "sweets" | "farsan" | "snacks" | "dairy"
  description: "Fine golden boondi pearls gently bound with aromatic sweet syrup.",
  image: "assets/images/motichoor-laddu.webp", // or .jpg / .png
  price: "",        // Optional, e.g. "₹XXX / kg" — leave empty to hide price
  availability: "", // Optional, e.g. "Available Daily" — leave empty to hide badge
  featured: true    // Set true to feature in the Special Products section
}
```

- **To hide an item not currently stocked:** simply remove or comment out that object (`//`).
- **To add a price:** set `price: "₹480 / kg"` (only enter verified shop prices).
- **To add a new product:** copy an existing object, give it a unique `id`, update `name`, `category`, `description`, and `image`, and save. The catalogue filter, count badge, and WhatsApp enquiry message update automatically.
- **Note on descriptions:** Keep product descriptions factual and aligned with what your shop actually prepares and sells.

---

## 4. How to Replace Gallery & Shop Photographs

1. Place your real photographs (shop exterior, original signage, sweet counter, mithai trays, farsan varieties, hot snacks) inside `assets/images/`.
   - **Tip:** Convert large photos to **WebP** format (quality ~80%, width ~1200px for hero/gallery and ~800px for product cards) for the fastest mobile loading speed.
2. Update the `GALLERY_ITEMS` array in `script.js` with your image paths, categories, titles, and descriptive `alt` text.

---

## 5. How to Configure Google Maps

1. Open [Google Maps](https://maps.google.com) and search for your exact **Ghanshyam Sweet & Farsan, Dombivli West** listing.
2. Click **Share → Embed a map → Copy HTML**.
3. Copy **only the URL inside `src="..."`**.
4. Paste that URL into `SITE_CONFIG.mapsEmbedUrl` in `script.js`.
5. For the **Get Directions** button, click **Share → Copy link** (or Directions URL) and paste it into `SITE_CONFIG.mapsDirectionsUrl` in `script.js`.

---

## 6. How to Add Genuine Google Reviews

Because this is a static website with no backend API, it **does not** display fabricated ratings or fake testimonials.

1. In your **Google Business Profile**, copy:
   - Your **Ask for reviews** short link → paste into `SITE_CONFIG.googleReviewWriteUrl`.
   - Your public **Reviews** page URL → paste into `SITE_CONFIG.googleReviewsViewUrl`.
2. To display real verified reviews manually, add entries copied verbatim from Google into the **`REVIEWS`** array in `script.js`:

```js
const REVIEWS = [
  // {
  //   author: "Reviewer Name",
  //   rating: 5,
  //   date: "Month Year",
  //   text: "Exact review text from Google Business Profile."
  // }
];
```

Only add `AggregateRating` or `Review` schema in `index.html` if genuine, verifiable reviews meet Google's structured data guidelines.

---

## 7. SEO, Analytics & Search Console Setup

1. Replace `https://YOUR-DOMAIN.com` in:
   - `index.html` (canonical URL, Open Graph URL/image, Twitter image, JSON-LD)
   - `sitemap.xml`
   - `robots.txt`
2. Add your **Google Search Console** verification `<meta name="google-site-verification" ...>` tag inside `<head>` of `index.html` (placeholder comment included).
3. Add your **Google Analytics 4** measurement script in `<head>` of `index.html` (placeholder comment included).
4. Submit `https://YOUR-DOMAIN.com/sitemap.xml` inside Google Search Console after going live.

---

## 8. How to Deploy on Hostinger Shared Hosting

1. Log in to **Hostinger hPanel** → open **Websites → Manage**.
2. Go to **Files → File Manager** and open the **`public_html/`** folder.
3. Delete any default `default.php` placeholder file if present.
4. Upload all project files maintaining the exact folder structure:
   - `index.html`
   - `style.css`
   - `script.js`
   - `404.html`
   - `sitemap.xml`
   - `robots.txt`
   - `assets/` (including `assets/logo-ghanshyam.svg` and `assets/images/`)
   - *(Tip: You can zip the contents locally, upload the `.zip`, and click **Extract** inside `public_html/`.)*
5. Enable **Free SSL (HTTPS)** under **Security → SSL** in hPanel.
6. Optional: Enable **LiteSpeed Cache / Gzip compression** and verify `404.html` is active under **Advanced → Error Pages**.
7. Test your live website on desktop and mobile — verify WhatsApp links, `tel:` call links, Google Maps, gallery lightbox, and product filters.

---

## Copyright

© 2026 Ghanshyam Sweet & Farsan. All Rights Reserved.
