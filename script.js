/* ==========================================================================
   GHANSHYAM SWEET & FARSAN — Website Configuration & Interactive Logic
   Edit SITE_CONFIG, PRODUCTS, GALLERY_ITEMS, and REVIEWS below to update
   business details, prices, availability, images, and Google links.
   ========================================================================== */

const SITE_CONFIG = {
  businessName: "Ghanshyam Sweet & Farsan",
  tagline: "Always Fresh",
  establishedYear: "1965",
  logo: "assets/Ghanshyam%20Dairy%20Main%20Logo.PNG", // Official uploaded logo

  // Verified Contact Details
  phoneDisplay: "+91 78605 10301",
  phoneRaw: "+917860510301",
  whatsappNumber: "917860510301",
  email: "info.ghanyshyamdairy@gmail.com",

  // Location & Hours
  address: "Dombivli West, Thane, Maharashtra 421202", // Update with exact shop number / road name when ready
  hours: "All Days: 6:00 AM – 10:00 PM",

  // Google Maps Embed & Directions URLs (working Dombivli West search; replace with exact pinned Share > Embed URL for door-pin precision)
  mapsEmbedUrl: "https://maps.google.com/maps?q=Ghanshyam+Sweet+%26+Farsan,+Dombivli+West,+Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=Ghanshyam+Sweet+%26+Farsan,+Dombivli+West,+Maharashtra",

  // Google Business Profile Review URLs (replace with your direct short Review link when ready)
  googleReviewWriteUrl: "https://www.google.com/maps/search/?api=1&query=Ghanshyam+Sweet+%26+Farsan+Dombivli+West",
  googleReviewsViewUrl: "https://www.google.com/maps/search/?api=1&query=Ghanshyam+Sweet+%26+Farsan+Dombivli+West",

  // Social Media Links
  instagramUrl: "https://www.instagram.com/ghanshyam_sweet/",
  instagramHandle: "@ghanshyam_sweet",
  facebookUrl: "", // Optional — add Facebook page URL if active

  // Live Domain
  domainUrl: "https://YOUR-DOMAIN.com"
};

/* ==========================================================================
   CATEGORY LABELS
   ========================================================================== */
const CATEGORY_LABELS = {
  sweets: "Traditional Sweets",
  farsan: "Farsan & Namkeen",
  snacks: "Hot Snacks",
  dairy: "Dairy & Beverages"
};

/* ==========================================================================
   PRODUCTS CATALOGUE — Unique image matched to every product name
   - Set price: "₹XXX / kg" only after verifying shop rates (leave "" to hide).
   - Set availability: "Available Daily" only when verified (leave "" to hide).
   ========================================================================== */
const PRODUCTS = [
  // ---------- CATEGORY A: TRADITIONAL INDIAN SWEETS (18) ----------
  {
    id: "motichoor-laddu",
    name: "Motichoor Laddu",
    category: "sweets",
    description: "Classic traditional Indian sweet prepared with fine golden boondi pearls.",
    image: "assets/images/motichoor-laddu.jpg",
    price: "",
    availability: "",
    featured: true,
    featuredTag: "Traditional Classic"
  },
  {
    id: "besan-laddu",
    name: "Besan Laddu",
    category: "sweets",
    description: "Traditional gram-flour laddu with a rich roasted aroma and smooth texture.",
    image: "assets/images/besan-laddu.jpg",
    price: "",
    availability: ""
  },
  {
    id: "boondi-laddu",
    name: "Boondi Laddu",
    category: "sweets",
    description: "Popular festive sweet crafted with sweet golden boondi droplets.",
    image: "assets/images/boondi-laddu.jpg",
    price: "",
    availability: ""
  },
  {
    id: "peda",
    name: "Peda",
    category: "sweets",
    description: "Soft milk-based traditional peda, a popular choice for offerings and celebrations.",
    image: "assets/images/peda.jpg",
    price: "",
    availability: "",
    featured: true,
    featuredTag: "Shop Favourite"
  },
  {
    id: "kaju-katli",
    name: "Kaju Katli",
    category: "sweets",
    description: "Signature diamond-cut cashew sweet ideal for gifting and festive occasions.",
    image: "assets/images/kaju-katli.jpg",
    price: "",
    availability: "",
    featured: true,
    featuredTag: "Festive Favourite"
  },
  {
    id: "gulab-jamun",
    name: "Gulab Jamun",
    category: "sweets",
    description: "Soft golden sweet dumplings gently soaked in fragrant sugar syrup.",
    image: "assets/images/gulab-jamun.jpg",
    price: "",
    availability: ""
  },
  {
    id: "rasgulla",
    name: "Rasgulla",
    category: "sweets",
    description: "Light and spongy milk-based sweet balls served in clear sweet syrup.",
    image: "assets/images/rasgulla.jpg",
    price: "",
    availability: ""
  },
  {
    id: "rasmalai",
    name: "Rasmalai",
    category: "sweets",
    description: "Delicate chhena patties soaked in chilled, lightly flavoured sweetened milk.",
    image: "assets/images/rasmalai.jpg",
    price: "",
    availability: ""
  },
  {
    id: "jalebi",
    name: "Jalebi",
    category: "sweets",
    description: "Crisp golden spirals soaked in sweet syrup, a favourite treat across Dombivli.",
    image: "assets/images/jalebi.jpg",
    price: "",
    availability: "",
    featured: true,
    featuredTag: "Classic Treat"
  },
  {
    id: "imarti",
    name: "Imarti",
    category: "sweets",
    description: "Traditional flower-shaped spiral sweet dipped in glossy sugar syrup.",
    image: "assets/images/imarti.jpg",
    price: "",
    availability: ""
  },
  {
    id: "mysore-pak",
    name: "Mysore Pak",
    category: "sweets",
    description: "Traditional gram-flour sweet known for its crumbly, melt-in-the-mouth feel.",
    image: "assets/images/mysore-pak.jpg",
    price: "",
    availability: ""
  },
  {
    id: "barfi",
    name: "Barfi",
    category: "sweets",
    description: "Classic Indian milk fudge squares suited for everyday sweets and gifting.",
    image: "assets/images/barfi.jpg",
    price: "",
    availability: ""
  },
  {
    id: "milk-cake",
    name: "Milk Cake",
    category: "sweets",
    description: "Slow-reduced milk sweet with a distinctive grainy texture and caramelised notes.",
    image: "assets/images/milk-cake.jpg",
    price: "",
    availability: ""
  },
  {
    id: "kalakand",
    name: "Kalakand",
    category: "sweets",
    description: "Soft, moist traditional milk sweet gently flavoured with cardamom.",
    image: "assets/images/kalakand.jpg",
    price: "",
    availability: ""
  },
  {
    id: "coconut-barfi",
    name: "Coconut Barfi",
    category: "sweets",
    description: "Traditional sweet squares prepared with grated coconut and mild sweetness.",
    image: "assets/images/coconut-barfi.jpg",
    price: "",
    availability: ""
  },
  {
    id: "soan-papdi",
    name: "Soan Papdi",
    category: "sweets",
    description: "Crisp, flaky layered Indian sweet enjoyed across family gatherings and festivals.",
    image: "assets/images/soan-papdi.jpg",
    price: "",
    availability: ""
  },
  {
    id: "malai-peda",
    name: "Malai Peda",
    category: "sweets",
    description: "Creamy, soft traditional peda crafted with a delicate milky sweetness.",
    image: "assets/images/malai-peda.jpg",
    price: "",
    availability: ""
  },
  {
    id: "dry-fruit-sweets",
    name: "Dry Fruit Sweets",
    category: "sweets",
    description: "Assorted nut-based sweets suitable for festive gift boxes and celebrations.",
    image: "assets/images/dry-fruit-sweets.jpg",
    price: "",
    availability: ""
  },

  // ---------- CATEGORY B: FARSAN & NAMKEEN (16) ----------
  {
    id: "batata-chivda",
    name: "Batata Chivda",
    category: "farsan",
    description: "Crisp potato-based chivda tossed with classic Maharashtrian seasonings.",
    image: "assets/images/batata-chivda.jpg",
    price: "",
    availability: ""
  },
  {
    id: "poha-chivda",
    name: "Poha Chivda",
    category: "farsan",
    description: "Light flattened-rice chivda blended with mild spices and crunchy bits.",
    image: "assets/images/poha-chivda-studio.jpg",
    price: "",
    availability: ""
  },
  {
    id: "corn-chivda",
    name: "Corn Chivda",
    category: "farsan",
    description: "Crunchy golden cornflakes snack mix ideal for tea-time munching.",
    image: "assets/images/poha-chivda.jpg",
    price: "",
    availability: ""
  },
  {
    id: "bakarwadi",
    name: "Bakarwadi",
    category: "farsan",
    description: "Crisp spiral pinwheels filled with a sweet, tangy, and spiced masala mix.",
    image: "assets/images/bakarwadi-studio.jpg",
    price: "",
    availability: ""
  },
  {
    id: "sev",
    name: "Sev",
    category: "farsan",
    description: "Classic crisp gram-flour sev great for snacking and topping local dishes.",
    image: "assets/images/sev.jpg",
    price: "",
    availability: ""
  },
  {
    id: "tikhat-sev",
    name: "Tikhat Sev",
    category: "farsan",
    description: "Spiced red-chilli sev crafted for lovers of bold savoury crunch.",
    image: "assets/images/tikhat-sev.jpg",
    price: "",
    availability: ""
  },
  {
    id: "bhavnagari-gathiya",
    name: "Bhavnagari Gathiya",
    category: "farsan",
    description: "Traditional soft-crisp thick gram-flour snack enjoyed with tea.",
    image: "assets/images/bhavnagari-gathiya.jpg",
    price: "",
    availability: ""
  },
  {
    id: "farsan-mix",
    name: "Farsan Mix",
    category: "farsan",
    description: "Assorted blend of crunchy farsan and namkeen favourites for everyday snacking.",
    image: "assets/images/farsan-platter.jpg",
    price: "",
    availability: "",
    featured: true,
    featuredTag: "Everyday Favourite"
  },
  {
    id: "kachori-farsan",
    name: "Kachori",
    category: "farsan",
    description: "Flaky savoury pastry stuffed with spiced filling.",
    image: "assets/images/kachori.jpg",
    price: "",
    availability: ""
  },
  {
    id: "samosa-farsan",
    name: "Samosa",
    category: "farsan",
    description: "Golden crisp triangular pastry filled with savoury spiced potato mixture.",
    image: "assets/images/samosa.jpg",
    price: "",
    availability: ""
  },
  {
    id: "chakli",
    name: "Chakli",
    category: "farsan",
    description: "Crisp spiral Maharashtrian snack perfect with evening tea and festive trays.",
    image: "assets/images/chakli.jpg",
    price: "",
    availability: ""
  },
  {
    id: "shankarpali",
    name: "Shankarpali",
    category: "farsan",
    description: "Bite-sized traditional diamond-shaped tea-time bites.",
    image: "assets/images/shankarpali.jpg",
    price: "",
    availability: ""
  },
  {
    id: "papdi",
    name: "Papdi",
    category: "farsan",
    description: "Light, crispy flat savoury wafers for snacks and homemade chaat.",
    image: "assets/images/papdi.jpg",
    price: "",
    availability: ""
  },
  {
    id: "masala-peanuts",
    name: "Masala Peanuts",
    category: "farsan",
    description: "Crunchy spiced coated peanuts ideal for quick savoury snacking.",
    image: "assets/images/masala-peanuts.jpg",
    price: "",
    availability: ""
  },
  {
    id: "shev",
    name: "Shev",
    category: "farsan",
    description: "Traditional Maharashtrian crunchy shev for snacks and daily accompaniments.",
    image: "assets/images/shev.jpg",
    price: "",
    availability: ""
  },
  {
    id: "mixture-namkeen",
    name: "Mixture Namkeen",
    category: "farsan",
    description: "Classic namkeen mixture combining crisp savoury bits and mild spices.",
    image: "assets/images/mixture-namkeen.jpg",
    price: "",
    availability: ""
  },

  // ---------- CATEGORY C: HOT SNACKS & FAST FOOD (9) ----------
  {
    id: "vada-pav",
    name: "Vada Pav",
    category: "snacks",
    description: "Popular Mumbai-style potato vada served inside soft pav with chutneys.",
    image: "assets/images/vada-pav.jpg",
    price: "",
    availability: "",
    featured: true,
    featuredTag: "Hot Snack"
  },
  {
    id: "samosa-pav",
    name: "Samosa Pav",
    category: "snacks",
    description: "Crisp golden samosa tucked inside fresh pav with savoury chutneys.",
    image: "assets/images/samosa-pav.jpg",
    price: "",
    availability: "",
    featured: true,
    featuredTag: "Hot Snack"
  },
  {
    id: "bhaji-pav",
    name: "Bhaji Pav",
    category: "snacks",
    description: "Flavourful hot bhaji served with soft buttered pav bun.",
    image: "assets/images/bhaji-pav.jpg",
    price: "",
    availability: ""
  },
  {
    id: "kanda-bhaji",
    name: "Kanda Bhaji",
    category: "snacks",
    description: "Classic crisp onion fritters, a comforting local snack favourite.",
    image: "assets/images/kanda-bhaji.jpg",
    price: "",
    availability: ""
  },
  {
    id: "batata-vada",
    name: "Batata Vada",
    category: "snacks",
    description: "Spiced mashed potato fritter coated in golden gram-flour batter.",
    image: "assets/images/batata-vada.jpg",
    price: "",
    availability: ""
  },
  {
    id: "bread-pakoda",
    name: "Bread Pakoda",
    category: "snacks",
    description: "Hearty batter-fried stuffed bread snack enjoyed hot with chutney.",
    image: "assets/images/bread-pakoda.jpg",
    price: "",
    availability: ""
  },
  {
    id: "kachori-hot",
    name: "Kachori (Hot)",
    category: "snacks",
    description: "Crisp stuffed kachori served as a filling hot snack.",
    image: "assets/images/kachori.jpg",
    price: "",
    availability: ""
  },
  {
    id: "samosa-hot",
    name: "Samosa (Hot)",
    category: "snacks",
    description: "Classic golden crisp samosa with spiced savoury potato filling.",
    image: "assets/images/samosa.jpg",
    price: "",
    availability: ""
  },
  {
    id: "mirchi-bhaji",
    name: "Mirchi Bhaji",
    category: "snacks",
    description: "Whole green chilli fritters dipped in seasoned gram-flour batter.",
    image: "assets/images/mirchi-bhaji.jpg",
    price: "",
    availability: ""
  },

  // ---------- CATEGORY D: DAIRY & BEVERAGES (5) ----------
  {
    id: "fresh-milk",
    name: "Fresh Milk",
    category: "dairy",
    description: "Daily milk available at our Dombivli West counter — enquire for current stock.",
    image: "assets/images/fresh-milk.jpg",
    price: "",
    availability: ""
  },
  {
    id: "curd-dahi",
    name: "Curd / Dahi",
    category: "dairy",
    description: "Thick everyday curd (dahi) suitable for meals and traditional recipes.",
    image: "assets/images/curd-dahi.jpg",
    price: "",
    availability: ""
  },
  {
    id: "buttermilk",
    name: "Buttermilk",
    category: "dairy",
    description: "Refreshing chilled buttermilk for a cooling drink alongside snacks.",
    image: "assets/images/buttermilk-studio.jpg",
    price: "",
    availability: ""
  },
  {
    id: "packaged-water",
    name: "Packaged Drinking Water",
    category: "dairy",
    description: "Sealed bottled drinking water available for convenience.",
    image: "assets/images/packaged-water.jpg",
    price: "",
    availability: ""
  },
  {
    id: "cold-drinks",
    name: "Cold Drinks",
    category: "dairy",
    description: "Chilled bottled beverages to pair with snacks and takeaways.",
    image: "assets/images/cold-drinks.jpg",
    price: "",
    availability: ""
  }
];

/* ==========================================================================
   GALLERY ITEMS (12 unique visuals — 4 rows of 3 desktop, 6 rows of 2 mobile)
   ========================================================================== */
const GALLERY_ITEMS = [
  {
    src: "assets/images/shop-exterior.jpg",
    alt: "Traditional sweet and farsan storefront exterior representation",
    category: "Shop Exterior",
    title: "Welcoming Storefront"
  },
  {
    src: "assets/images/shop-counter.jpg",
    alt: "Display counter arranged with trays of Indian sweets",
    category: "Sweet Display Counter",
    title: "Mithai Display Counter"
  },
  {
    src: "assets/images/motichoor-laddu.jpg",
    alt: "Golden saffron Motichoor Laddu served in a brass bowl",
    category: "Traditional Sweets",
    title: "Motichoor Laddu"
  },
  {
    src: "assets/images/kaju-katli.jpg",
    alt: "Diamond-cut Kaju Katli cashew sweets on a brass platter",
    category: "Traditional Sweets",
    title: "Kaju Katli"
  },
  {
    src: "assets/images/jalebi.jpg",
    alt: "Golden glossy Jalebi spirals garnished with pistachios",
    category: "Traditional Sweets",
    title: "Crisp Golden Jalebi"
  },
  {
    src: "assets/images/farsan-platter.jpg",
    alt: "Assorted bowls of fresh farsan including sev, chivda, bakarwadi, and gathiya",
    category: "Farsan & Namkeen",
    title: "Fresh Farsan Assortment"
  },
  {
    src: "assets/images/barfi-assortment.jpg",
    alt: "Assorted traditional Indian barfi, kalakand, coconut barfi and dry fruit sweets",
    category: "Traditional Sweets",
    title: "Assorted Barfi & Mithai"
  },
  {
    src: "assets/images/rasmalai.jpg",
    alt: "Soft saffron Rasmalai garnished with pistachios and rose petals in a silver bowl",
    category: "Traditional Sweets",
    title: "Saffron Rasmalai"
  },
  {
    src: "assets/images/vada-pav.jpg",
    alt: "Mumbai-style Vada Pav served with garlic chutney and fried green chillies",
    category: "Hot Snacks",
    title: "Mumbai Vada Pav"
  },
  {
    src: "assets/images/samosa-pav.jpg",
    alt: "Golden crispy Samosa Pav served with chutneys",
    category: "Hot Snacks",
    title: "Samosa Pav"
  },
  {
    src: "assets/images/gulab-jamun.jpg",
    alt: "Warm Gulab Jamun dumplings in fragrant sugar syrup",
    category: "Traditional Sweets",
    title: "Gulab Jamun"
  },
  {
    src: "assets/images/dairy-beverages.jpg",
    alt: "Fresh milk, thick curd dahi in earthen bowl, and chilled spiced buttermilk",
    category: "Dairy & Beverages",
    title: "Fresh Dairy & Chaas"
  }
];

/* ==========================================================================
   GENUINE GOOGLE REVIEWS (MANUAL INTEGRATION)
   Only add real reviews copied accurately from your Google Business Profile.
   Leave empty [] to show only the verified Google Business Profile links.
   ========================================================================== */
const REVIEWS = [];

/* ==========================================================================
   HELPER FUNCTIONS
   ========================================================================== */
function buildWhatsAppUrl(message) {
  const cleaned = (SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  if (!cleaned) return "";
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

function getProductWhatsAppMessage(productName) {
  return `Hello Ghanshyam Sweet & Farsan, I would like to enquire about ${productName}. Please share the details.`;
}

function getGeneralWhatsAppMessage() {
  return "Hello Ghanshyam Sweet & Farsan, I would like to enquire about your sweets, farsan, and snacks. Please share the details.";
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return map[char];
  });
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3800);
}

/* ==========================================================================
   APPLY SITE_CONFIG TO DOM
   ========================================================================== */
function applySiteConfig() {
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value) el.textContent = value;
  };

  setText("contact-address", SITE_CONFIG.address);
  setText("footer-address", SITE_CONFIG.address);
  setText("contact-hours", SITE_CONFIG.hours);
  setText("footer-hours", SITE_CONFIG.hours);
  setText("contact-phone", SITE_CONFIG.phoneDisplay);
  setText("footer-phone", SITE_CONFIG.phoneDisplay);
  setText("contact-whatsapp", SITE_CONFIG.phoneDisplay);
  setText("contact-email", SITE_CONFIG.email);
  setText("footer-email", SITE_CONFIG.email);
  setText("contact-instagram", SITE_CONFIG.instagramHandle);

  // Email links
  ["contact-email", "footer-email"].forEach((id) => {
    const el = document.getElementById(id);
    if (el && SITE_CONFIG.email) el.href = `mailto:${SITE_CONFIG.email}`;
  });

  // Phone links
  document.querySelectorAll("[data-call-link='true']").forEach((link) => {
    if (SITE_CONFIG.phoneRaw) link.href = `tel:${SITE_CONFIG.phoneRaw}`;
  });

  // General WhatsApp links
  const generalWaUrl = buildWhatsAppUrl(getGeneralWhatsAppMessage());
  document.querySelectorAll("[data-whatsapp-general='true']").forEach((link) => {
    if (generalWaUrl) link.href = generalWaUrl;
  });

  // Directions links
  document.querySelectorAll("[data-directions-link='true']").forEach((link) => {
    if (SITE_CONFIG.mapsDirectionsUrl) link.href = SITE_CONFIG.mapsDirectionsUrl;
  });

  // Map embed
  const mapWrapper = document.getElementById("map-wrapper");
  if (mapWrapper && SITE_CONFIG.mapsEmbedUrl) {
    mapWrapper.innerHTML = `
      <iframe
        src="${escapeHtml(SITE_CONFIG.mapsEmbedUrl)}"
        title="Ghanshyam Sweet &amp; Farsan location map in Dombivli West"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen>
      </iframe>
    `;
  }

  // Google Review buttons
  const writeBtn = document.getElementById("write-review-btn");
  const viewBtn = document.getElementById("view-reviews-btn");
  if (writeBtn && SITE_CONFIG.googleReviewWriteUrl) writeBtn.href = SITE_CONFIG.googleReviewWriteUrl;
  if (viewBtn && SITE_CONFIG.googleReviewsViewUrl) viewBtn.href = SITE_CONFIG.googleReviewsViewUrl;

  // Social links
  const igEl = document.getElementById("social-instagram");
  const contactIg = document.getElementById("contact-instagram");
  if (igEl && SITE_CONFIG.instagramUrl) igEl.href = SITE_CONFIG.instagramUrl;
  if (contactIg && SITE_CONFIG.instagramUrl) contactIg.href = SITE_CONFIG.instagramUrl;

  const fbEl = document.getElementById("social-facebook");
  if (fbEl) {
    if (SITE_CONFIG.facebookUrl) {
      fbEl.href = SITE_CONFIG.facebookUrl;
    } else {
      fbEl.href = "#contact";
      fbEl.removeAttribute("target");
      fbEl.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Facebook page link can be added anytime in SITE_CONFIG.facebookUrl.");
      });
    }
  }

  // Dynamic copyright year (minimum 2026)
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(Math.max(new Date().getFullYear(), 2026));
}

/* ==========================================================================
   FEATURED / SPECIAL PRODUCTS SMOOTH SLIDER
   ========================================================================== */
function renderFeatured() {
  const container = document.getElementById("featured-grid");
  if (!container) return;

  const featuredItems = PRODUCTS.filter((p) => p.featured);
  container.innerHTML = featuredItems.map((item) => {
    const waUrl = buildWhatsAppUrl(getProductWhatsAppMessage(item.name));
    return `
      <article class="featured-card">
        <div class="featured-card-media">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} at Ghanshyam Sweet &amp; Farsan, Dombivli West" width="600" height="450" loading="lazy" decoding="async">
          ${item.featuredTag ? `<span class="featured-tag">${escapeHtml(item.featuredTag)}</span>` : ""}
        </div>
        <div class="featured-card-body">
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.description)}</p>
          <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">
            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
            Enquire on WhatsApp
          </a>
        </div>
      </article>
    `;
  }).join("");

  initFeaturedSlider(featuredItems.length);
}

function initFeaturedSlider(totalSlides) {
  const slider = document.getElementById("featured-grid");
  const prevBtn = document.getElementById("featured-prev");
  const nextBtn = document.getElementById("featured-next");
  const dotsContainer = document.getElementById("featured-dots");
  if (!slider || totalSlides === 0) return;

  // Build pagination dots
  if (dotsContainer) {
    dotsContainer.innerHTML = Array.from({ length: totalSlides }, (_, idx) =>
      `<button type="button" class="slider-dot${idx === 0 ? " is-active" : ""}" data-slide="${idx}" aria-label="Go to slide ${idx + 1}"></button>`
    ).join("");
  }

  const getStepWidth = () => {
    const card = slider.querySelector(".featured-card");
    if (!card) return 300;
    const styles = getComputedStyle(slider);
    const gap = parseFloat(styles.columnGap || styles.gap || "16") || 16;
    return card.getBoundingClientRect().width + gap;
  };

  const scrollToIndex = (index) => {
    const wrapped = (index + totalSlides) % totalSlides;
    slider.scrollTo({ left: wrapped * getStepWidth(), behavior: "smooth" });
  };

  const updateDots = () => {
    if (!dotsContainer) return;
    const step = getStepWidth();
    const activeIdx = Math.min(totalSlides - 1, Math.max(0, Math.round(slider.scrollLeft / step)));
    dotsContainer.querySelectorAll(".slider-dot").forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === activeIdx);
    });
  };

  slider.addEventListener("scroll", () => {
    window.requestAnimationFrame(updateDots);
  }, { passive: true });

  prevBtn?.addEventListener("click", () => {
    const step = getStepWidth();
    if (slider.scrollLeft <= 10) {
      slider.scrollTo({ left: slider.scrollWidth, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: -step, behavior: "smooth" });
    }
  });

  nextBtn?.addEventListener("click", () => {
    const step = getStepWidth();
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    if (slider.scrollLeft >= maxScroll - 10) {
      slider.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: step, behavior: "smooth" });
    }
  });

  dotsContainer?.querySelectorAll(".slider-dot").forEach((dot) => {
    dot.addEventListener("click", () => scrollToIndex(Number(dot.dataset.slide)));
  });

  // Gentle auto-slide (respects reduced motion & pauses on user interaction)
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    let autoTimer;
    const startAuto = () => {
      stopAuto();
      autoTimer = setInterval(() => {
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        if (slider.scrollLeft >= maxScroll - 12) {
          slider.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          slider.scrollBy({ left: getStepWidth(), behavior: "smooth" });
        }
      }, 3800);
    };
    const stopAuto = () => clearInterval(autoTimer);

    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);
    slider.addEventListener("touchstart", stopAuto, { passive: true });
    slider.addEventListener("touchend", startAuto, { passive: true });
    slider.addEventListener("focusin", stopAuto);
    slider.addEventListener("focusout", startAuto);
    startAuto();
  }
}

/* ==========================================================================
   PRODUCT CATALOGUE (2 columns on mobile!), COUNTS & FILTERS
   ========================================================================== */
let activeCategory = "all";
let searchQuery = "";

function updateCategoryCounts() {
  const counts = {
    all: PRODUCTS.length,
    sweets: PRODUCTS.filter((p) => p.category === "sweets").length,
    farsan: PRODUCTS.filter((p) => p.category === "farsan").length,
    snacks: PRODUCTS.filter((p) => p.category === "snacks").length,
    dairy: PRODUCTS.filter((p) => p.category === "dairy").length
  };

  Object.entries(counts).forEach(([key, count]) => {
    const badge = document.querySelector(`[data-count='${key}']`);
    if (badge) badge.textContent = String(count);
  });
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  const meta = document.getElementById("catalog-meta");
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((item) => {
    const matchesCat = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      (CATEGORY_LABELS[item.category] || "").toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (meta) {
    const catName = activeCategory === "all" ? "all categories" : CATEGORY_LABELS[activeCategory];
    meta.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "item" : "items"} in ${catName}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="catalog-empty">
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <h3>No matching products found</h3>
        <p>Try clearing your search or choosing another category.</p>
        <button type="button" class="btn btn-primary btn-sm" id="reset-catalog-btn">Show All Products</button>
      </div>
    `;
    document.getElementById("reset-catalog-btn")?.addEventListener("click", () => {
      activeCategory = "all";
      searchQuery = "";
      const searchInput = document.getElementById("product-search");
      if (searchInput) searchInput.value = "";
      syncFilterButtons();
      renderProducts();
    });
    return;
  }

  grid.innerHTML = filtered.map((item) => {
    const waUrl = buildWhatsAppUrl(getProductWhatsAppMessage(item.name));
    const categoryLabel = CATEGORY_LABELS[item.category] || item.category;

    return `
      <article class="product-card" data-category="${escapeHtml(item.category)}">
        <div class="product-media">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} — ${escapeHtml(categoryLabel)} at Ghanshyam Sweet &amp; Farsan" width="600" height="450" loading="lazy" decoding="async">
          <span class="product-cat-badge">${escapeHtml(categoryLabel)}</span>
          ${item.availability ? `<span class="product-avail-badge">${escapeHtml(item.availability)}</span>` : ""}
        </div>
        <div class="product-body">
          <div class="product-title-row">
            <h3>${escapeHtml(item.name)}</h3>
            ${item.price ? `<span class="product-price">${escapeHtml(item.price)}</span>` : ""}
          </div>
          <p class="product-desc">${escapeHtml(item.description)}</p>
          <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
            Enquire on WhatsApp
          </a>
        </div>
      </article>
    `;
  }).join("");
}

function syncFilterButtons() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const isActive = btn.dataset.category === activeCategory;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
}

function initCatalogControls() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category || "all";
      syncFilterButtons();
      renderProducts();
    });
  });

  document.querySelectorAll("[data-footer-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      activeCategory = link.dataset.footerFilter || "all";
      searchQuery = "";
      const searchInput = document.getElementById("product-search");
      if (searchInput) searchInput.value = "";
      syncFilterButtons();
      renderProducts();
    });
  });

  document.getElementById("product-search")?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });
}

/* ==========================================================================
   GALLERY & LIGHTBOX
   ========================================================================== */
let currentLightboxIndex = 0;

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  grid.innerHTML = GALLERY_ITEMS.map((item, idx) => `
    <button type="button" class="gallery-item reveal" data-gallery-index="${idx}" aria-label="View ${escapeHtml(item.title)} full size">
      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" width="640" height="480" loading="lazy" decoding="async">
      <span class="gallery-zoom" aria-hidden="true"><i class="fa-solid fa-expand"></i></span>
      <span class="gallery-caption">
        <span>${escapeHtml(item.category)}</span>
        <strong>${escapeHtml(item.title)}</strong>
      </span>
    </button>
  `).join("");

  grid.querySelectorAll(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.galleryIndex)));
  });
}

function updateLightboxView() {
  const item = GALLERY_ITEMS[currentLightboxIndex];
  const img = document.getElementById("lightbox-img");
  const cat = document.getElementById("lightbox-cat");
  const title = document.getElementById("lightbox-title");
  if (!item || !img) return;
  img.src = item.src;
  img.alt = item.alt;
  if (cat) cat.textContent = item.category;
  if (title) title.textContent = item.title;
}

function openLightbox(index) {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  currentLightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  updateLightboxView();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("lightbox-close")?.focus();
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev")?.addEventListener("click", () => {
    currentLightboxIndex = (currentLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    updateLightboxView();
  });
  document.getElementById("lightbox-next")?.addEventListener("click", () => {
    currentLightboxIndex = (currentLightboxIndex + 1) % GALLERY_ITEMS.length;
    updateLightboxView();
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") {
      currentLightboxIndex = (currentLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      updateLightboxView();
    }
    if (e.key === "ArrowRight") {
      currentLightboxIndex = (currentLightboxIndex + 1) % GALLERY_ITEMS.length;
      updateLightboxView();
    }
  });
}

/* ==========================================================================
   GENUINE GOOGLE REVIEWS RENDERER
   ========================================================================== */
function renderReviews() {
  const grid = document.getElementById("reviews-grid");
  const note = document.getElementById("reviews-setup-note");
  if (!grid || REVIEWS.length === 0) return;

  grid.hidden = false;
  grid.innerHTML = REVIEWS.map((rev) => {
    const rating = Math.min(5, Math.max(1, Number(rev.rating) || 5));
    const stars = Array.from({ length: 5 }, (_, i) =>
      i < rating
        ? '<i class="fa-solid fa-star" aria-hidden="true"></i>'
        : '<i class="fa-regular fa-star" aria-hidden="true"></i>'
    ).join("");

    return `
      <article class="review-card">
        <div class="review-stars" aria-label="${rating} out of 5 stars">${stars}</div>
        <p class="review-text">"${escapeHtml(rev.text)}"</p>
        <div class="review-meta">
          <span>${escapeHtml(rev.author)}</span>
          <span>${escapeHtml(rev.date || "Google Review")}</span>
        </div>
      </article>
    `;
  }).join("");

  if (note) note.textContent = "Reviews shown above are manually copied from our Google Business Profile.";
}

/* ==========================================================================
   WHATSAPP ENQUIRY FORM
   ========================================================================== */
function initEnquiryForm() {
  const form = document.getElementById("whatsapp-enquiry-form");
  if (!form) return;

  const setError = (field, hasError) => {
    field.closest(".form-group")?.classList.toggle("has-error", hasError);
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("enquiry-name");
    const mobileEl = document.getElementById("enquiry-mobile");
    const productEl = document.getElementById("enquiry-product");
    const messageEl = document.getElementById("enquiry-message");

    const name = nameEl.value.trim();
    const mobile = mobileEl.value.trim();
    const product = productEl.value.trim();
    const message = messageEl.value.trim();

    let valid = true;
    setError(nameEl, !name);
    if (!name) valid = false;

    const digits = mobile.replace(/\D/g, "");
    const validMobile = digits.length >= 10 && digits.length <= 13;
    setError(mobileEl, !validMobile);
    if (!validMobile) valid = false;

    setError(productEl, !product);
    if (!product) valid = false;

    if (!valid) return;

    const fullMessage = [
      `Hello Ghanshyam Sweet & Farsan,`,
      `I would like to enquire about ${product}. Please share the details.`,
      ``,
      `Name: ${name}`,
      `Mobile: ${mobile}`,
      message ? `Message: ${message}` : ""
    ].filter(Boolean).join("\n");

    const waUrl = buildWhatsAppUrl(fullMessage);
    window.open(waUrl, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp with your enquiry details...");
  });

  ["enquiry-name", "enquiry-mobile", "enquiry-product"].forEach((id) => {
    const el = document.getElementById(id);
    el?.addEventListener("input", () => setError(el, false));
    el?.addEventListener("change", () => setError(el, false));
  });
}

/* ==========================================================================
   LEFT OFF-CANVAS MOBILE DRAWER, SCROLL EFFECTS & BACK TO TOP
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const backdrop = document.getElementById("drawer-backdrop");
  const fabTop = document.getElementById("fab-top");

  const openDrawer = () => {
    if (!drawer || !backdrop || !toggle) return;
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    backdrop.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    drawerClose?.focus();
  };

  const closeDrawer = () => {
    if (!drawer || !backdrop || !toggle) return;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  toggle?.addEventListener("click", () => {
    drawer?.classList.contains("is-open") ? closeDrawer() : openDrawer();
  });
  drawerClose?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);

  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
      closeDrawer();
      toggle?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960 && drawer?.classList.contains("is-open")) closeDrawer();
  });

  // Scroll state + Back to Top
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 24);
    fabTop?.classList.toggle("is-visible", y > 480);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  fabTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Active nav highlighting
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-desktop .nav-link");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const target = link.getAttribute("href")?.replace("#", "");
            link.classList.toggle("is-active", target === id);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ==========================================================================
   COOKIE CONSENT BANNER
   ========================================================================== */
function initCookieConsent() {
  const banner = document.getElementById("cookie-banner");
  const acceptBtn = document.getElementById("cookie-accept-btn");
  const essentialBtn = document.getElementById("cookie-essential-btn");
  const reopenBtn = document.getElementById("open-cookie-settings");
  if (!banner) return;

  const KEY = "gsf_cookie_consent";
  const saveChoice = (value) => {
    try {
      localStorage.setItem(KEY, value);
    } catch (_) {
      // ignore storage errors in restricted contexts
    }
    banner.hidden = true;
    showToast(value === "accepted" ? "Cookie preferences saved: Accepted all." : "Cookie preferences saved: Essential only.");
  };

  let existing = null;
  try {
    existing = localStorage.getItem(KEY);
  } catch (_) {
    existing = null;
  }

  if (!existing) {
    setTimeout(() => {
      banner.hidden = false;
    }, 600);
  }

  acceptBtn?.addEventListener("click", () => saveChoice("accepted"));
  essentialBtn?.addEventListener("click", () => saveChoice("essential"));
  reopenBtn?.addEventListener("click", () => {
    banner.hidden = false;
  });
}

/* ==========================================================================
   SCROLL REVEAL
   ========================================================================== */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  els.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   INITIALIZE
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  renderFeatured();
  updateCategoryCounts();
  renderProducts();
  initCatalogControls();
  renderGallery();
  initLightbox();
  renderReviews();
  initEnquiryForm();
  initNavigation();
  initCookieConsent();
  initScrollReveal();
});
