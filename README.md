# ShopLite — MERN Mini E-Commerce Store (`MERN07`)

**Intern:** Mahjbeen (`ZYNVEX-CERT-2597`)  
**Track:** MERN Stack | **Project Code:** `MERN07`  
**Organization:** Zynvex Solutions (Internship Program — Batch 6)

---

## Project Overview

ShopLite is a complete mini online store built on the MERN stack (`MongoDB`, `Express.js`, `React + Vite`, `Node.js`) with `Tailwind CSS`, `React Router`, `Axios`, and `Mongoose`.

---

## Module Roadmap & Submission Status

| Module | Title | Timeline | Branch / Tag | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Module 1** | Foundation & UI | Nov 30 – Dec 06, 2026 | `module-1` / `v1.0-module-1` | Completed |
| **Module 2** | Core Logic & Data | Dec 07 – Dec 13, 2026 | `module-2` / `v2.0-module-2` | Completed |
| **Module 3** | Secondary Features | Dec 14 – Dec 20, 2026 | `module-3` / `v3.0-module-3` | Completed |
| **Module 4** | Testing & Release | Dec 21 – Dec 27, 2026 | `module-4` / `v4.0-module-4` | Completed |

---

## Implemented Modules

- **Module 1 (Foundation & UI):** `client/` & `server/` architecture, `.env.example`, Mongoose schemas (`User`, `Product`, `Cart`, `Order`), Express + MongoDB Atlas setup, and responsive React + Tailwind storefront.
- **Module 2 (Core Logic & Data):** JWT + `bcryptjs` auth (`register`, `login`, `logout`, `me`), Product CRUD & seeder, persistent Cart & Order placement APIs, and React `AuthContext` / `CartContext` integration.
- **Module 3 (Secondary Features):** Product search, price range & stock filtering, pagination, Admin Dashboard (`/admin`), 4-step order status tracker, loading spinners, and global toast notifications.
- **Module 4 (Testing & Release):** Automated backend API & Mongoose schema tests (`npm test`), Postman collection (`docs/ShopLite.postman_collection.json`), `ErrorBoundary`, `client/vercel.json`, [API Documentation](docs/API.md), and [Deployment Guide](docs/DEPLOYMENT.md).

---

## Setup & Run Locally

### 1. Backend (`server/`)
```bash
cd server
npm install
# Copy server/.env.example to server/.env and add your MongoDB Atlas MONGO_URI & JWT_SECRET
npm test       # Run automated API & schema tests
npm run seed   # Optional: seeds demo admin/user & 8 sample products
npm run dev
```

### 2. Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
Client runs on `http://localhost:5173`; server runs on `http://localhost:5000`.
