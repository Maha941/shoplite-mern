# ShopLite — MERN Mini E-Commerce Store (`MERN07`)

**Intern:** Mahjbeen (`ZYNVEX-CERT-2597`)  
**Track:** MERN Stack | **Project Code:** `MERN07`  
**Organization:** Zynvex Solutions (Internship Program — Batch 6)

---

## Project Overview

ShopLite is an end-to-end mini online store built on the MERN stack (`MongoDB`, `Express.js`, `React + Vite`, `Node.js`) with `Tailwind CSS`, `React Router`, and `Mongoose`.

---

## Module Roadmap & Submission Status

This repository is structured to track all four modules sequentially on `main`, with dedicated module branches/tags for clean review.

| Module | Title | Timeline | Branch / Tag | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Module 1** | Foundation & UI | Nov 30 – Dec 06, 2026 | `module-1` / `v1.0-module-1` | Completed |
| **Module 2** | Core Logic & Data | Dec 07 – Dec 13, 2026 | `module-2` / `v2.0-module-2` | Upcoming |
| **Module 3** | Secondary Features | Dec 14 – Dec 20, 2026 | `module-3` / `v3.0-module-3` | Upcoming |
| **Module 4** | Testing & Release | Dec 21 – Dec 27, 2026 | `module-4` / `v4.0-module-4` | Upcoming |

---

## Module 1: Foundation & UI (Completed)

- **Repository & Architecture:** Git initialized with `main` branch, `client/` and `server/` folder architecture, `.gitignore`, and `.env` / `.env.example` configs.
- **MongoDB Schemas (`server/models/`):**
  - `User` (`name`, `email`, `password`, `role`)
  - `Product` (`name`, `description`, `price`, `category`, `image`, `stock`, `rating`, `numReviews`, `featured`)
  - `Cart` (`user`, `items[{ product, quantity }]`)
  - `Order` (`user`, `items`, `shippingAddress`, `paymentMethod`, `totalAmount`, `status`)
- **Express Server & MongoDB Atlas Connection (`server/`):**
  - `server/config/db.js` for Mongoose Atlas connection
  - `server/server.js` with CORS, JSON middleware, `GET /`, `GET /api/health`, 404 & error handlers
- **React Core Layout & Static UI (`client/`):**
  - Responsive `Navbar` (search bar & mobile menu) and `Footer`
  - Routing via `react-router-dom` (`/`, `/products`, `/products/:id`, `*`)
  - `HomePage`, `ProductListPage` (category filters, search, sorting), `ProductDetailsPage`, and `NotFoundPage`

---

## Folder Structure

```text
shoplite-mern/
├── .gitignore
├── README.md
├── client/                     # React + Vite + Tailwind CSS frontend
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
└── server/                     # Node.js + Express + Mongoose backend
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
# Copy server/.env.example to server/.env and add your MongoDB Atlas MONGO_URI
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
