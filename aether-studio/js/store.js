const STORE_CONFIG = {
  brandName: "AETHER STUDIO",
  domain: "aether-studio-232201020.myshopify.com",
  liveDomain: "muhammad-hanzala103.github.io/aether-studio",
  storePassword: "aether232201020",
  freeShippingThreshold: 25000,
  promoCode: "XCIT10",
  promoRate: 0.10,
  student: {
    name: "Muhammad Hanzala",
    rollNumber: "232201020",
    className: "BS CS 7A",
    university: "Dr. A. Q. Khan Institute of Computer Sciences and Information Technology (KICSIT)",
    instructor: "Sir Muhammad Usama Asif",
    instructorEmail: "muhammed.usamaasif@gmail.com"
  }
};

const DEFAULT_PRODUCTS = [
  {
    id: "prod-headphones",
    handle: "aether-one-anc-headphones",
    title: "Aether One ANC Wireless Headphones",
    category: "Audio",
    sku: "AS-HP-001",
    price: 44900,
    compareAt: 52000,
    stock: 18,
    image: "assets/product-headphones.jpg",
    tagline: "Studio-grade -45dB hybrid noise cancellation crafted in matte obsidian and brushed titanium.",
    description: "Engineered with custom 40mm beryllium-coated dynamic drivers, CNC-machined titanium yokes, and memory-foam lambskin ear cushions for 45 hours of pure acoustic isolation.",
    variants: ["Obsidian Titanium", "Warm Silver"],
    specs: ["40mm Beryllium Drivers", "45-Hour Battery + USB-C Fast Charge", "Bluetooth 5.4 Multipoint + Lossless DAC", "Weight: 310g"]
  },
  {
    id: "prod-keyboard",
    handle: "tactile-75-mechanical-keyboard",
    title: "Tactile-75 Anodized Mechanical Keyboard",
    category: "Workspace",
    sku: "AS-KB-002",
    price: 32500,
    compareAt: null,
    stock: 24,
    image: "assets/product-keyboard.jpg",
    tagline: "75% gasket-mount CNC aerospace aluminum chassis with terracotta accent keycaps and bronze knob.",
    description: "Milled from a solid billet of 6063 aluminum and mounted on Poron acoustic gaskets. Features hot-swappable Kailh sockets, PBT double-shot keycaps, and a programmable brushed bronze rotary encoder.",
    variants: ["Tactile Brown", "Linear Silent", "Clicky Bronze"],
    specs: ["CNC 6063 Anodized Aluminum", "Tri-Mode Wireless (2.4GHz / BT 5.3 / USB-C)", "QMK & VIA Programmable Rotary Encoder", "4000mAh Internal Battery"]
  },
  {
    id: "prod-dock",
    handle: "monolith-3in1-walnut-dock",
    title: "Monolith 3-in-1 MagSafe Walnut Dock",
    category: "Charging",
    sku: "AS-DK-003",
    price: 18900,
    compareAt: null,
    stock: 35,
    image: "assets/product-dock.jpg",
    tagline: "Solid FSC American walnut and matte aluminum wireless charging station with Qi2 15W MagSafe.",
    description: "Hand-finished American black walnut paired with precision weighted aluminum pucks. Powers your smartphone at 15W Qi2 magnetic alignment alongside wireless earbuds and smartwatch simultaneously.",
    variants: ["American Walnut", "Smoked Oak"],
    specs: ["Qi2 Certified 15W Fast Magnetic Charge", "Solid FSC American Walnut Block", "Weighted Anti-Slip Micro-Suction Base", "Includes 35W GaN Braided Adapter"]
  },
  {
    id: "prod-lamp",
    handle: "lumen-cantilever-desk-lamp",
    title: "Lumen Cantilevered Studio Desk Lamp",
    category: "Lighting",
    sku: "AS-LP-004",
    price: 26400,
    compareAt: null,
    stock: 14,
    image: "assets/product-lamp.jpg",
    tagline: "Sculptural cantilevered LED task lamp with CRI 97+ glare-free optics and brushed bronze hinge.",
    description: "Precision counterbalanced arm crafted in matte obsidian aluminum and brushed bronze. Offers stepless touch dimming from 2700K warm evening ambiance to 4500K studio daylight.",
    variants: ["Matte Bronze", "Brushed Graphite"],
    specs: ["CRI 97+ True-Color Architectural LED", "Stepless Capacitive Touch Dimming", "2700K – 4500K Color Tuning", "50,000-Hour Rated Diode Life"]
  },
  {
    id: "prod-folio",
    handle: "vesper-leather-tech-folio",
    title: "Vesper Full-Grain Leather Tech Folio",
    category: "Everyday Carry",
    sku: "AS-FL-005",
    price: 14500,
    compareAt: null,
    stock: 22,
    image: "assets/product-folio.jpg",
    tagline: "Vegetable-tanned espresso full-grain leather organizer with YKK Excella antique brass hardware.",
    description: "Designed for daily studio transit. Features quilted merino wool laptop suspension, elastic braided cable loops, SSD pockets, and a bespoke antique brass YKK Excella zipper.",
    variants: ["14-inch Compact", "16-inch Pro"],
    specs: ["Italian Full-Grain Vegetable-Tanned Leather", "100% Merino Wool Felt Interior", "YKK Excella Antique Brass Zipper", "Dedicated AirTag & SSD Slots"]
  },
  {
    id: "prod-bundle",
    handle: "aether-complete-desk-ecosystem",
    title: "Aether Complete Desk Ecosystem Bundle",
    category: "Bundles",
    sku: "AS-BN-006",
    price: 118000,
    compareAt: 137200,
    stock: 8,
    image: "assets/hero-banner.jpg",
    tagline: "Complete flagship studio suite: ANC Headphones, Tactile-75 Keyboard, Walnut Dock, and Lumen Lamp.",
    description: "Transform your entire workspace in one unified obsidian and brushed titanium suite while saving Rs 19,200 over individual retail pricing. Includes complimentary priority insured delivery.",
    variants: ["Obsidian Studio Edition"],
    specs: ["4 Flagship Studio Instruments Included", "Instant Rs 19,200 Bundle Savings", "Priority Insured Courier Delivery", "Extended 3-Year Concierge Warranty"]
  }
];

const INITIAL_ORDERS = [
  {
    orderId: "AS-1001",
    date: "2026-12-03 19:20",
    customer: "Zainab Tariq",
    city: "Islamabad",
    paymentMethod: "Cash on Delivery (COD)",
    total: 44900,
    status: "Fulfilled",
    itemsSummary: "1x Aether One ANC Wireless Headphones (Obsidian Titanium)"
  }
];

const FAQS = [
  {
    q: "How do I test purchasing and cash-out on this Shopify storefront?",
    a: "Click 'Add to Bag' on any product or open a product page to select variants. Open your Studio Bag, optionally apply discount code XCIT10 for 10% off, and click 'Proceed to Checkout'. You can complete a live cash-out using Cash on Delivery (COD), the Shopify Bogus/Test Credit Card gateway, or Direct Bank Transfer (IBFT)."
  },
  {
    q: "What is the Storefront Access Password and Domain?",
    a: "The store simulates a password-protected Shopify storefront at domain aether-studio-232201020.myshopify.com (and live preview on GitHub Pages). The storefront access password is included in the official student submission for Roll No: 232201020."
  },
  {
    q: "Are these product photographs generic stock photos?",
    a: "No. All 6 product and hero visuals were custom studio-directed and bespoke-generated specifically for Aether Studio to maintain cohesive dark architectural lighting across every product card and banner."
  },
  {
    q: "How long does nationwide delivery take across Pakistan?",
    a: "Orders placed before 4:00 PM PKT dispatch the same business day. Standard courier delivery takes 2–4 business days (complimentary on orders over Rs 25,000). Priority Air Express delivers in 24–48 hours."
  },
  {
    q: "What warranty covers Aether Studio hardware?",
    a: "Every acoustic, mechanical, and lighting instrument carries a 2-year studio hardware replacement warranty (3 years on the Complete Ecosystem Bundle) alongside a 14-day unopened return guarantee."
  }
];

let state = {
  currency: "PKR",
  rateUsd: 0.0036,
  currentPage: "home",
  categoryFilter: "All",
  searchQuery: "",
  sortBy: "featured",
  promoApplied: false,
  paymentMethod: "COD",
  shippingMethod: "standard",
  products: loadProducts(),
  cart: loadCart(),
  orders: loadOrders(),
  activeModalProduct: null,
  activeVariant: null
};

function loadProducts() {
  try {
    const saved = localStorage.getItem("aether_products_v1");
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
}
function saveProducts() {
  try { localStorage.setItem("aether_products_v1", JSON.stringify(state.products)); } catch (e) {}
}
function loadCart() {
  try {
    const saved = localStorage.getItem("aether_cart_v1");
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return [];
}
function saveCart() {
  try { localStorage.setItem("aether_cart_v1", JSON.stringify(state.cart)); } catch (e) {}
}
function loadOrders() {
  try {
    const saved = localStorage.getItem("aether_orders_v1");
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return JSON.parse(JSON.stringify(INITIAL_ORDERS));
}
function saveOrders() {
  try { localStorage.setItem("aether_orders_v1", JSON.stringify(state.orders)); } catch (e) {}
}

function formatMoney(pkr) {
  if (state.currency === "USD") {
    const usd = Math.round(pkr * state.rateUsd);
    return "$" + usd.toLocaleString("en-US") + " USD";
  }
  return "Rs " + Number(pkr).toLocaleString("en-PK");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.add("hidden"), 2800);
}

/* Password Gate */
function checkPasswordGateOnLoad() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("locked") === "1") {
    sessionStorage.removeItem("aether_unlocked");
  }
  const unlocked = sessionStorage.getItem("aether_unlocked") === "true";
  const gate = document.getElementById("password-gate");
  if (unlocked) {
    gate.classList.add("hidden");
  } else {
    gate.classList.remove("hidden");
  }
}

function handlePasswordSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("store-password-input");
  const err = document.getElementById("password-error");
  if (input.value.trim() === STORE_CONFIG.storePassword) {
    sessionStorage.setItem("aether_unlocked", "true");
    document.getElementById("password-gate").classList.add("hidden");
    err.textContent = "";
    showToast("Storefront unlocked — Welcome to Aether Studio");
  } else {
    err.textContent = "Incorrect storefront password. Please check your submission credentials.";
  }
}

function lockStorefront() {
  sessionStorage.removeItem("aether_unlocked");
  document.getElementById("store-password-input").value = "";
  document.getElementById("password-error").textContent = "";
  document.getElementById("password-gate").classList.remove("hidden");
}

/* Routing */
function navigateTo(pageId) {
  const validPages = ["home", "shop", "about", "contact", "shipping", "faq", "privacy", "admin"];
  if (!validPages.includes(pageId)) pageId = "home";
  state.currentPage = pageId;
  document.querySelectorAll(".page-view").forEach(el => {
    el.classList.toggle("hidden", el.dataset.page !== pageId);
  });
  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.nav === pageId);
  });
  document.getElementById("primary-nav").classList.remove("open");
  if (window.location.hash !== "#" + pageId) {
    history.replaceState(null, "", "#" + pageId);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (pageId === "admin") renderAdminView();
  if (pageId === "shop") renderCatalogGrid();
}

/* Product Rendering */
function createProductCardHTML(p) {
  const saleBadge = p.compareAt ? `<span class="badge badge-sale">Save ${Math.round(((p.compareAt - p.price)/p.compareAt)*100)}%</span>` : "";
  const stockBadge = `<span class="badge badge-stock">${p.stock > 0 ? p.stock + " in stock" : "Sold Out"}</span>`;
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="product-thumb" onclick="openProductModal('${p.id}')">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <div class="product-badges">${saleBadge}${stockBadge}</div>
      </div>
      <div class="product-body">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-title" onclick="openProductModal('${p.id}')">${p.title}</h3>
        <p class="product-tagline">${p.tagline}</p>
        <div class="product-meta-row">
          <div class="price-wrap">
            <span>${formatMoney(p.price)}</span>
            ${p.compareAt ? `<span class="price-compare">${formatMoney(p.compareAt)}</span>` : ""}
          </div>
          <span class="sku-label">${p.sku}</span>
        </div>
        <div class="product-card-actions">
          <button class="btn btn-primary btn-sm" onclick="quickAdd('${p.id}')" ${p.stock <= 0 ? "disabled" : ""}>
            ${p.stock > 0 ? "Add to Bag" : "Out of Stock"}
          </button>
          <button class="btn btn-secondary btn-sm" onclick="openProductModal('${p.id}')">Details</button>
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedGrid() {
  const el = document.getElementById("featured-grid");
  if (el) el.innerHTML = state.products.map(createProductCardHTML).join("");
}

function renderCatalogGrid() {
  const el = document.getElementById("catalog-grid");
  if (!el) return;
  let list = [...state.products];
  if (state.categoryFilter !== "All") {
    list = list.filter(p => p.category === state.categoryFilter);
  }
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.trim().toLowerCase();
    list = list.filter(p => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
  }
  if (state.sortBy === "price-asc") list.sort((a,b) => a.price - b.price);
  if (state.sortBy === "price-desc") list.sort((a,b) => b.price - a.price);

  if (list.length === 0) {
    el.innerHTML = `<div class="info-card" style="grid-column:1/-1;text-align:center;"><h3>No matching hardware found</h3><p>Try clearing your filter or search query.</p></div>`;
  } else {
    el.innerHTML = list.map(createProductCardHTML).join("");
  }
}

function setCategoryFilter(cat) {
  state.categoryFilter = cat;
  document.querySelectorAll(".filter-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });
  renderCatalogGrid();
}

/* Product Detail Modal */
function openProductModal(productId) {
  const p = state.products.find(x => x.id === productId);
  if (!p) return;
  state.activeModalProduct = p;
  state.activeVariant = p.variants[0];
  document.getElementById("pm-image").src = p.image;
  document.getElementById("pm-image").alt = p.title;
  document.getElementById("pm-category").textContent = p.category + " • SKU: " + p.sku;
  document.getElementById("pm-title").textContent = p.title;
  document.getElementById("pm-price").innerHTML = `${formatMoney(p.price)} ${p.compareAt ? `<span class="price-compare" style="margin-left:8px">${formatMoney(p.compareAt)}</span>` : ""}`;
  document.getElementById("pm-stock").textContent = p.stock > 0 ? `${p.stock} units ready for immediate dispatch` : "Currently Sold Out";
  document.getElementById("pm-desc").textContent = p.description;
  document.getElementById("pm-qty").value = 1;
  document.getElementById("pm-specs").innerHTML = p.specs.map(s => `<li><span class="spec-dot"></span><span>${s}</span></li>`).join("");
  renderVariantPills(p);
  document.getElementById("product-modal").classList.remove("hidden");
}

function renderVariantPills(p) {
  const wrap = document.getElementById("pm-variants");
  wrap.innerHTML = p.variants.map(v => `
    <button type="button" class="variant-pill ${v === state.activeVariant ? "active" : ""}" onclick="selectVariant('${v.replace(/'/g, "\\'")}')">${v}</button>
  `).join("");
}

function selectVariant(v) {
  state.activeVariant = v;
  if (state.activeModalProduct) renderVariantPills(state.activeModalProduct);
}

function closeProductModal() {
  document.getElementById("product-modal").classList.add("hidden");
}

function addFromModal(goToCheckout = false) {
  const p = state.activeModalProduct;
  if (!p || p.stock <= 0) return;
  const qty = Math.max(1, Math.min(p.stock, parseInt(document.getElementById("pm-qty").value || "1", 10)));
  addToCart(p.id, state.activeVariant || p.variants[0], qty);
  closeProductModal();
  if (goToCheckout) {
    openCheckoutModal();
  } else {
    openCartDrawer();
  }
}

/* Cart Logic */
function quickAdd(productId) {
  const p = state.products.find(x => x.id === productId);
  if (!p || p.stock <= 0) return;
  addToCart(p.id, p.variants[0], 1);
  openCartDrawer();
}

function addToCart(productId, variant, qty) {
  const p = state.products.find(x => x.id === productId);
  if (!p) return;
  const existing = state.cart.find(item => item.productId === productId && item.variant === variant);
  if (existing) {
    existing.qty = Math.min(p.stock, existing.qty + qty);
  } else {
    state.cart.push({ productId, variant, qty });
  }
  saveCart();
  updateCartUI();
  showToast(`Added ${p.title} to Studio Bag`);
}

function updateCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  const p = state.products.find(x => x.id === item.productId);
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  } else if (p && item.qty > p.stock) {
    item.qty = p.stock;
  }
  saveCart();
  updateCartUI();
}

function getCartTotals() {
  let subtotal = 0;
  let count = 0;
  state.cart.forEach(item => {
    const p = state.products.find(x => x.id === item.productId);
    if (p) {
      subtotal += p.price * item.qty;
      count += item.qty;
    }
  });
  const discount = state.promoApplied ? Math.round(subtotal * STORE_CONFIG.promoRate) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const qualifiesFree = afterDiscount >= STORE_CONFIG.freeShippingThreshold || afterDiscount === 0;
  let shipping = 0;
  if (afterDiscount > 0) {
    if (state.shippingMethod === "express") shipping = 950;
    else shipping = qualifiesFree ? 0 : 450;
  }
  const total = afterDiscount + shipping;
  return { subtotal, discount, afterDiscount, shipping, total, count, qualifiesFree };
}

function updateCartUI() {
  const totals = getCartTotals();
  document.getElementById("header-cart-count").textContent = totals.count;

  const pct = Math.min(100, Math.round((totals.afterDiscount / STORE_CONFIG.freeShippingThreshold) * 100));
  document.getElementById("shipping-progress-fill").style.width = pct + "%";
  const progText = document.getElementById("shipping-progress-text");
  if (totals.afterDiscount === 0) {
    progText.textContent = `Complimentary Express Shipping on orders over ${formatMoney(STORE_CONFIG.freeShippingThreshold)}`;
  } else if (totals.qualifiesFree) {
    progText.innerHTML = `<strong style="color:var(--success)">Unlocked!</strong> You qualify for Complimentary Nationwide Shipping.`;
  } else {
    const rem = STORE_CONFIG.freeShippingThreshold - totals.afterDiscount;
    progText.textContent = `Add ${formatMoney(rem)} more to unlock Complimentary Shipping.`;
  }

  const list = document.getElementById("cart-items-list");
  if (state.cart.length === 0) {
    list.innerHTML = `<div class="info-card" style="text-align:center;"><h3>Your Studio Bag is empty</h3><p>Explore our handcrafted desk and acoustic instruments to begin.</p></div>`;
  } else {
    list.innerHTML = state.cart.map((item, idx) => {
      const p = state.products.find(x => x.id === item.productId);
      if (!p) return "";
      return `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.title}">
          <div style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-weight:600;font-size:0.9rem;">${p.title}</div>
              <div style="font-size:0.76rem;color:var(--text-muted);">${item.variant} • ${p.sku}</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.45rem;">
              <div class="qty-control">
                <button type="button" onclick="updateCartQty(${idx}, -1)">−</button>
                <span>${item.qty}</span>
                <button type="button" onclick="updateCartQty(${idx}, 1)">+</button>
              </div>
              <strong style="font-size:0.9rem;">${formatMoney(p.price * item.qty)}</strong>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("cart-subtotal-val").textContent = formatMoney(totals.subtotal);
  document.getElementById("cart-discount-row").classList.toggle("hidden", !state.promoApplied || totals.discount === 0);
  document.getElementById("cart-discount-val").textContent = "-" + formatMoney(totals.discount);
  document.getElementById("cart-checkout-btn").disabled = state.cart.length === 0;
}

function applyPromoCode() {
  const code = document.getElementById("promo-input").value.trim().toUpperCase();
  if (code === STORE_CONFIG.promoCode) {
    state.promoApplied = true;
    updateCartUI();
    showToast("Promo XCIT10 applied (10% Studio Discount)");
  } else {
    showToast("Invalid code. Try XCIT10 for 10% off.");
  }
}

function openCartDrawer() {
  updateCartUI();
  document.getElementById("cart-backdrop").classList.remove("hidden");
  document.getElementById("cart-drawer").classList.remove("hidden");
}
function closeCartDrawer() {
  document.getElementById("cart-backdrop").classList.add("hidden");
  document.getElementById("cart-drawer").classList.add("hidden");
}

/* Checkout & Cash Out */
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Add an instrument to your bag first");
    return;
  }
  closeCartDrawer();
  document.getElementById("checkout-form-view").classList.remove("hidden");
  document.getElementById("checkout-receipt-view").classList.add("hidden");
  renderCheckoutSummary();
  document.getElementById("checkout-modal").classList.remove("hidden");
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal").classList.add("hidden");
}

function setShippingMethod(method) {
  state.shippingMethod = method;
  renderCheckoutSummary();
}

function setPaymentMethod(method) {
  state.paymentMethod = method;
  document.querySelectorAll(".payment-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.pay === method);
  });
  document.getElementById("pay-box-cod").classList.toggle("hidden", method !== "COD");
  document.getElementById("pay-box-card").classList.toggle("hidden", method !== "CARD");
  document.getElementById("pay-box-bank").classList.toggle("hidden", method !== "BANK");
}

function renderCheckoutSummary() {
  const totals = getCartTotals();
  const itemsWrap = document.getElementById("co-items");
  itemsWrap.innerHTML = state.cart.map(item => {
    const p = state.products.find(x => x.id === item.productId);
    return `<div class="summary-line"><span>${item.qty}x ${p.title} <small style="color:var(--text-muted)">(${item.variant})</small></span><span>${formatMoney(p.price * item.qty)}</span></div>`;
  }).join("");
  document.getElementById("co-subtotal").textContent = formatMoney(totals.subtotal);
  document.getElementById("co-discount-line").classList.toggle("hidden", !state.promoApplied || totals.discount === 0);
  document.getElementById("co-discount").textContent = "-" + formatMoney(totals.discount);
  document.getElementById("co-shipping").textContent = totals.shipping === 0 ? "Complimentary (Free)" : formatMoney(totals.shipping);
  document.getElementById("co-total").textContent = formatMoney(totals.total);
}

function completeCheckout(e) {
  e.preventDefault();
  const name = document.getElementById("co-name").value.trim();
  const email = document.getElementById("co-email").value.trim();
  const phone = document.getElementById("co-phone").value.trim();
  const address = document.getElementById("co-address").value.trim();
  const city = document.getElementById("co-city").value.trim();

  if (!name || !email || !phone || !address || !city) {
    showToast("Please complete all shipping fields");
    return;
  }
  if (state.paymentMethod === "CARD") {
    const cardNum = document.getElementById("co-card-number").value.trim();
    if (cardNum.length < 12) {
      showToast("Enter a valid test card number (e.g. 4242 4242 4242 4242)");
      return;
    }
  }

  const totals = getCartTotals();
  const orderId = "AS-" + (1002 + state.orders.length);
  const summaryParts = [];

  // Decrement inventory
  state.cart.forEach(item => {
    const p = state.products.find(x => x.id === item.productId);
    if (p) {
      p.stock = Math.max(0, p.stock - item.qty);
      summaryParts.push(`${item.qty}x ${p.title} (${item.variant})`);
    }
  });
  saveProducts();

  const payLabels = {
    COD: "Cash on Delivery (COD)",
    CARD: "Shopify Payments Test Card",
    BANK: "Direct Bank Transfer (Raast/IBFT)"
  };

  const newOrder = {
    orderId,
    date: new Date().toISOString().slice(0, 16).replace("T", " "),
    customer: name,
    city,
    paymentMethod: payLabels[state.paymentMethod],
    total: totals.total,
    status: state.paymentMethod === "CARD" ? "Paid & Confirmed" : "Confirmed (Pending Cash-Out)",
    itemsSummary: summaryParts.join(", ")
  };
  state.orders.unshift(newOrder);
  saveOrders();

  document.getElementById("rc-order-id").textContent = "#" + orderId;
  document.getElementById("rc-customer").textContent = `${name} (${email}, ${phone})`;
  document.getElementById("rc-address").textContent = `${address}, ${city}, Pakistan`;
  document.getElementById("rc-payment").textContent = newOrder.paymentMethod;
  document.getElementById("rc-items").textContent = newOrder.itemsSummary;
  document.getElementById("rc-total").textContent = formatMoney(totals.total);

  state.cart = [];
  state.promoApplied = false;
  saveCart();
  updateCartUI();
  renderFeaturedGrid();
  renderCatalogGrid();

  document.getElementById("checkout-form-view").classList.add("hidden");
  document.getElementById("checkout-receipt-view").classList.remove("hidden");
  showToast("Order #" + orderId + " confirmed!");
}

/* Contact & FAQ & Admin */
function submitContactForm(e) {
  e.preventDefault();
  const ticket = "TKT-" + Math.floor(100000 + Math.random() * 899999);
  const statusEl = document.getElementById("contact-status");
  statusEl.textContent = `Message received (Reference #${ticket}). Our Islamabad studio concierge will respond within 24 hours.`;
  statusEl.classList.remove("hidden");
  e.target.reset();
}

function renderFAQs() {
  const wrap = document.getElementById("faq-accordion");
  if (!wrap) return;
  wrap.innerHTML = FAQS.map((item, idx) => `
    <div class="faq-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="faq-question" onclick="this.parentElement.classList.toggle('open')">
        <span>${item.q}</span>
        <span>+</span>
      </button>
      <div class="faq-answer">${item.a}</div>
    </div>
  `).join("");
}

function renderAdminView() {
  const invBody = document.getElementById("admin-inventory-body");
  invBody.innerHTML = state.products.map(p => `
    <tr>
      <td><strong>${p.title}</strong><br><small style="color:var(--text-muted)">${p.category}</small></td>
      <td>${p.sku}</td>
      <td>${formatMoney(p.price)}</td>
      <td><strong style="color:${p.stock < 10 ? 'var(--accent-light)' : 'var(--success)'}">${p.stock} units</strong></td>
      <td>Active</td>
    </tr>
  `).join("");

  const ordBody = document.getElementById("admin-orders-body");
  ordBody.innerHTML = state.orders.map(o => `
    <tr>
      <td><strong>#${o.orderId}</strong><br><small style="color:var(--text-muted)">${o.date}</small></td>
      <td>${o.customer} (${o.city})</td>
      <td>${o.itemsSummary}</td>
      <td>${o.paymentMethod}</td>
      <td><strong>${formatMoney(o.total)}</strong></td>
      <td><span class="badge badge-sale">${o.status}</span></td>
    </tr>
  `).join("");
}

function toggleCurrency() {
  state.currency = state.currency === "PKR" ? "USD" : "PKR";
  document.getElementById("currency-btn").textContent = state.currency;
  renderFeaturedGrid();
  renderCatalogGrid();
  updateCartUI();
  if (state.currentPage === "admin") renderAdminView();
}

function resetDemoData() {
  localStorage.removeItem("aether_products_v1");
  localStorage.removeItem("aether_cart_v1");
  localStorage.removeItem("aether_orders_v1");
  state.products = loadProducts();
  state.cart = [];
  state.orders = loadOrders();
  renderFeaturedGrid();
  renderCatalogGrid();
  updateCartUI();
  renderAdminView();
  showToast("Store inventory & demo orders reset");
}

document.addEventListener("DOMContentLoaded", () => {
  checkPasswordGateOnLoad();
  renderFeaturedGrid();
  renderCatalogGrid();
  renderFAQs();
  updateCartUI();

  const initialHash = window.location.hash.replace("#", "").split("?")[0];
  if (initialHash) navigateTo(initialHash);

  document.getElementById("password-form").addEventListener("submit", handlePasswordSubmit);
  document.getElementById("checkout-form").addEventListener("submit", completeCheckout);
  document.getElementById("contact-form").addEventListener("submit", submitContactForm);
  document.getElementById("catalog-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderCatalogGrid();
  });
  document.getElementById("catalog-sort").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalogGrid();
  });
});
