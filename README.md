# ShopLite — MERN Mini E-Commerce Store (Module 1)

**Intern:** Mahjbeen (`ZYNVEX-CERT-2597`)  
**Track:** MERN Stack | **Project Code:** `MERN07`  
**Organization:** Zynvex Solutions (Internship Program — Batch 6)  
**Module Completed:** Module 1 — Foundation & UI

---

## Overview

ShopLite is a clean, fast mini e-commerce storefront built on the MERN stack (`MongoDB`, `Express.js`, `React + Vite`, `Node.js`) with `Tailwind CSS` and `React Router`.

### Module 1 Scope Implemented
- **Repository & Architecture:** Git initialized with root `.gitignore`, modular `client/` and `server/` structure, and `.env` / `.env.example` configuration.
- **MongoDB Schemas (`server/models/`):**
  - `User` (`name`, `email`, `password`, `role`)
  - `Product` (`name`, `description`, `price`, `category`, `image`, `stock`, `rating`, `numReviews`, `featured`)
  - `Cart` (`user`, `items[{ product, quantity }]`)
  - `Order` (`user`, `items`, `shippingAddress`, `paymentMethod`, `totalAmount`, `status`)
- **Express Server & MongoDB Atlas Connection (`server/`):**
  - `server/config/db.js` for Mongoose Atlas connection
  - `server/server.js` with CORS, JSON parsing, `GET /`, `GET /api/health`, 404 & error handling
- **React Core Layout & Static UI (`client/`):**
  - Responsive `Navbar` (with search bar & mobile menu) and `Footer`
  - Client-side routing (`/`, `/products`, `/products/:id`, `*`)
  - `HomePage` (Hero, value propositions, categories, featured products)
  - `ProductListPage` (Category filters, keyword search, sorting, responsive grid)
  - `ProductDetailsPage` (Image, stock status, quantity selector, specs, related products)

---

## Folder Structure

```text
module 1/
├── .gitignore
├── README.md
├── client/
│   ├── .env
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── components/
│       │   ├── Footer.jsx
│       │   ├── Navbar.jsx
│       │   └── ProductCard.jsx
│       ├── data/
│       │   └── products.js
│       └── pages/
│           ├── HomePage.jsx
│           ├── NotFoundPage.jsx
│           ├── ProductDetailsPage.jsx
│           └── ProductListPage.jsx
└── server/
    ├── .env
    ├── .env.example
    ├── package.json
    ├── server.js
    ├── config/
    │   └── db.js
    └── models/
        ├── Cart.js
        ├── Order.js
        ├── Product.js
        └── User.js
```

---

## Setup & Run Locally

### 1. Backend (`server/`)
```bash
cd server
npm install
# Update server/.env with your MongoDB Atlas MONGO_URI
npm run dev
```
Server runs on `http://localhost:5000` (Health check: `GET /api/health`).

### 2. Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
Client runs on `http://localhost:5173`.
