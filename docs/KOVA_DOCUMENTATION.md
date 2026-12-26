# KOVA — Try the Look | Runway & E-Commerce Storefront Documentation

Complete technical and usage documentation for the **KOVA** MERN e-commerce storefront (formerly ShopLite, Project Code `MERN07`).

---

## 1. Overview

**KOVA** is a responsive, mobile-first streetwear and lifestyle e-commerce store built on the MERN stack (`MongoDB`, `Express.js`, `React + Vite`, `Node.js`) with a monochrome editorial design system (`#151413` ink, `#66625c` muted, `#c8c8c8` hairlines, `#ffffff` canvas, `0px` radii).

Its flagship centerpiece is the interactive **Try the Look. — Runway** hero section implemented as a native custom element (`<runway-section>`).

---

## 2. Key Features

### A. Runway 3D Hero (`<runway-section>`)
- **Desktop (`≥750px`) — 3D Ring Carousel:** 12 rendered bodies (6 originals + 6 clones), depth blur up to `6.5px`, horizon at `36%` stage height, critically damped spring physics (`K = 95`, `C = 2√95`).
- **Mobile (`≤749px`) — Classic Diagonal Line:** Staggered follow lag (`0.04s`), exit walk past camera, walk progress line, docked horizontal snap-scrolling product cards, and slide-up bottom **size sheet** (`rw-sheet-host`).
- **Interactions:** 5-second autoplay with `01–06` tick progress bars, play/pause & prev/next controls, pointer drag/swipe with momentum, horizontal trackpad wheel, keyboard arrows (`ArrowLeft` / `ArrowRight` / `Escape`).
- **Custom Cursor:** Desktop inertia `Drag / View` cursor (`lerp = 0.18`).
- **View Look Popup (Lightbox):** FLIP grow/shrink transition, numbered interactive product pins with double-ripple halos and glass tooltips, and hot-linking to panel rows.
- **Feet Detection:** Offscreen `48px` canvas alpha scan aligns model soles to the stage floor line.
- **Bundle Math:** Each 3-piece runway look displays `$547.00 → $492.30` (10% bundle discount).
- **Accessibility:** Reduced-motion support (`prefers-reduced-motion: reduce`), ARIA live announcements, keyboard navigation, and focus-visible rings.

### B. Unified Cart, Bag Dialog & Checkout
- **Single Source of Truth:** Runway hero items (with `size`, `variantId`, and `source: 'runway'`) and catalog products share one cart (`shoplite_guest_cart`) synced via `CartContext` and `runway:bag-change` events.
- **Real-Time Checkmark Sync (`_syncAddedStates()`):** Deleting a piece from the bag dialog, `/cart`, clearing the cart, or placing an order automatically resets the runway panel checkmark (`✓`) back to `+` and unlocks **"Add full look to bag"**.
- **In-Page Product Selection:** Clicking a runway piece thumbnail or title opens its size picker directly inside the panel (no external Shopify redirects).
- **Auto Bundle Discount:** Automatically applies **10% off** when 3 or more Runway pieces are in the bag.
- **Bag Dialog (`#bag-dialog`):** Quantity `− / +`, remove `×`, live subtotal/discount/total, **Proceed to checkout** (`/checkout`), and **View full cart** (`/cart`).
- **Checkout (`/checkout`):** Accessible for both guests and signed-in users. Includes shipping address form, payment method selection (**Cash on Delivery**, **Credit / Debit Card**, **EasyPaisa / JazzCash**), order summary, and instant order confirmation receipt (`kova_orders_v1` fallback when DB is offline).

### C. Product Catalog & Filtering (`/products`)
- **20 Unique Products** across **6 Departments:** `Fashion`, `Footwear`, `Electronics`, `Accessories`, `Home & Living`, `Lifestyle`.
- Every product uses a **unique, optimized WebP image** (zero duplicate images).
- Filters: Category pills, keyword search, quick price presets (`Under $50`, `$50–$100`, `$100+`), custom Min/Max inputs, minimum rating (`4.5+`, `4.8+`), In Stock toggle, sorting (`Featured`, `Price Low→High`, `Price High→Low`, `Top Rated`, `Most Reviewed`, `Name A–Z`), items per page (`8 / 12 / 20`), and desktop `4-col / 2-col` grid toggle.

### D. Authentication (`/login`, `/register`)
- Modern split-screen monochrome editorial layout with show/hide password toggle and mobile-first ergonomics.
- **Smart Hybrid Auth (`AuthContext.jsx`):** Calls real backend APIs (`/api/auth/login`, `/api/auth/register`, `/api/auth/me`) first. If the backend or MongoDB Atlas is offline/unreachable, gracefully falls back to local browser storage (`kova_local_users_v1` / `kova_local_session_v1`) so testing works without crashes.

> **Production Security Note:** Before deploying publicly with real user data, configure real credentials in `server/.env` and remove the client-side `localStorage` auth fallback.

---

## 3. Performance Optimizations

| Optimization | Before | After |
| :--- | :---: | :---: |
| **Runway hero stage models** | `original-look-*.webp` (~950 KB each ≈ **~5.7 MB**) | `model-*-640.webp` (~61.7 KB each ≈ **~370 KB**) — **~15× faster** |
| **Zoom popup HD images** | Always loaded upfront | Loaded on-demand only when **"View look"** opens (`data-hd-src`) |
| **Catalog & homepage photos** | `w=800–1200&q=80` | `auto=format,compress&fm=webp&fit=crop&w=600–960&q=72` |
| **Off-screen images** | Eager decoding | `loading="lazy"` + `decoding="async"` |
| **Hero visibility guard** | Could stay invisible if `decode()` lagged | Default `opacity: 1` + queue body hides only when hero image is truly `complete && naturalWidth > 0` |
| **Login/Sign Up visuals** | `1080×1920` default | Responsive `srcSet` (`640w` default / `1080w` high-DPI) |

---

## 4. Responsive Breakpoints

| Breakpoint | Layout Behavior |
| :--- | :--- |
| **`≤374px`** | Compact `16px` padding, fluid title `min(24px, 11.5vw)`, zero horizontal overflow |
| **`375px–749px`** | `68px` header + drawer, mobile `classic` diagonal runway, snap-scroll piece cards, bottom size sheet |
| **`750px–1099px`** | 3D ring hero with adjusted head spacing & `130px` active tick, 2-column grids |
| **`≥1100px`** | `88px` sticky header, 3D ring hero + `380px` panel, custom Drag/View cursor, 4-column grids, split auth |
| **Height `≤520px`** | Compact landscape-phone header & hidden subtitle to preserve model height |

---

## 5. Folder Structure

```text
├── client/
│   ├── index.html                  # Meta, favicon link, hero preload
│   ├── public/
│   │   └── favicon.svg             # KOVA monogram browser tab logo
│   └── src/
│       ├── api/axios.js            # Axios client & auth interceptor
│       ├── components/
│       │   ├── KovaLogo.jsx        # Custom geometric SVG logo + wordmark
│       │   ├── Navbar.jsx          # 88px/68px sticky editorial header
│       │   ├── Footer.jsx          # Dark #151413 editorial footer + newsletter
│       │   ├── ProductCard.jsx     # Sharp monochrome product card
│       │   ├── RunwayHero.jsx      # React wrapper for <runway-section>
│       │   ├── runwayElement.js    # Custom element 3D ring & classic engine
│       │   └── StylingBagDialog.jsx# Unified bag modal & toast status
│       ├── context/
│       │   ├── AuthContext.jsx     # Smart hybrid JWT / local auth
│       │   ├── CartContext.jsx     # Unified cart + 10% bundle math
│       │   └── ToastContext.jsx    # Global notification context
│       ├── data/
│       │   ├── products.js         # 20 unique products, 6 categories
│       │   └── runwayData.js       # 6 runway looks, pins, variant IDs
│       ├── pages/
│       │   ├── HomePage.jsx        # Runway hero + editorial storefront
│       │   ├── ProductListPage.jsx # Full catalog with filters & pagination
│       │   ├── CartPage.jsx        # Unified cart page
│       │   ├── CheckoutPage.jsx    # Shipping, payment methods & receipt
│       │   ├── LoginPage.jsx       # Split-screen KOVA sign-in
│       │   ├── RegisterPage.jsx    # Split-screen KOVA sign-up
│       │   └── ...                 # ProductDetails, Orders, Admin, NotFound
│       ├── styles/runway.css       # Tokens, animations, ring/sheet/lightbox CSS
│       └── utils/stylingBag.js     # Unified cart helpers & money formatter
├── server/                         # Express + Mongoose REST API
│   ├── tests/                      # Automated API & schema test suite (12/12)
│   └── .env.example                # Required environment variables template
└── docs/
    ├── API.md                      # REST API endpoint reference
    ├── DEPLOYMENT.md               # Deployment guide
    └── KOVA_DOCUMENTATION.md       # This document
```

---

## 6. Setup, Run & Verify Locally

### Backend (`server/`)
```bash
cd server
npm install
# Copy server/.env.example to server/.env and add your MongoDB Atlas MONGO_URI & JWT_SECRET
npm test       # Runs 12 automated API & Mongoose schema tests
npm run seed   # Optional: seeds demo admin/user & sample products
npm run dev    # http://localhost:5000
```

### Frontend (`client/`)
```bash
cd client
npm install
npm run dev    # http://localhost:5173
npm run build  # Production bundle in client/dist/
```

---

## 7. Deployment

- **Frontend (Vercel):** Connect repository, set **Root Directory** to `client`, build command `npm run build`, output directory `dist`, and set `VITE_API_URL` to your deployed backend URL.
- **Backend (Render / Railway):** Set **Root Directory** to `server`, start command `npm start`, and configure `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL`.

---

## 8. Repository

- **GitHub:** https://github.com/Maha941/shoplite-mern
- **Branch:** `main`
