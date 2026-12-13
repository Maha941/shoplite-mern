# ShopLite — MERN Mini E-Commerce Store (`MERN07`)

**Intern:** Mahjbeen (`ZYNVEX-CERT-2597`)  
**Track:** MERN Stack | **Project Code:** `MERN07`  
**Organization:** Zynvex Solutions (Internship Program — Batch 6)

---

## Project Overview

ShopLite is an end-to-end mini online store built on the MERN stack (`MongoDB`, `Express.js`, `React + Vite`, `Node.js`) with `Tailwind CSS`, `React Router`, `Axios`, and `Mongoose`.

---

## Module Roadmap & Submission Status

This repository tracks all four modules sequentially on `main`, with dedicated module branches and release tags for clean review.

| Module | Title | Timeline | Branch / Tag | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Module 1** | Foundation & UI | Nov 30 – Dec 06, 2026 | `module-1` / `v1.0-module-1` | Completed |
| **Module 2** | Core Logic & Data | Dec 07 – Dec 13, 2026 | `module-2` / `v2.0-module-2` | Completed |
| **Module 3** | Secondary Features | Dec 14 – Dec 20, 2026 | `module-3` / `v3.0-module-3` | Upcoming |
| **Module 4** | Testing & Release | Dec 21 – Dec 27, 2026 | `module-4` / `v4.0-module-4` | Upcoming |

---

## Implemented Modules

### Module 1: Foundation & UI
- Git repository setup, `client/` and `server/` architecture, `.gitignore`, and `.env.example` configs
- Mongoose models: `User`, `Product`, `Cart`, `Order`
- Express server & MongoDB Atlas connection (`GET /api/health`)
- React layout (`Navbar`, `Footer`, routing) & static Tailwind UI (`HomePage`, `ProductListPage`, `ProductDetailsPage`)

### Module 2: Core Logic & Data
- **Auth APIs (`server/routes/authRoutes.js`):** Register, login, logout, and `GET /api/auth/me` with `bcryptjs` password hashing & JWT Bearer middleware (`protect`, `admin`)
- **Product CRUD APIs (`server/routes/productRoutes.js`):** List (filter/search/sort), get by ID, and admin-protected create/update/delete + database seeder (`npm run seed`)
- **Cart & Order APIs (`server/routes/cartRoutes.js`, `server/routes/orderRoutes.js`):** Persistent user cart (add, update quantity, remove, clear), order placement with server-side total & stock decrement, and order history (`GET /api/orders/my`)
- **Frontend Integration (`client/src/`):** Axios client (`src/api/axios.js`), `AuthContext`, `CartContext`, `ProtectedRoute`, `LoginPage`, `RegisterPage`, `CartPage`, `CheckoutPage`, and `OrdersPage`

---

## Setup & Run Locally

### 1. Backend (`server/`)
```bash
cd server
npm install
# Copy server/.env.example to server/.env and add your MongoDB Atlas MONGO_URI & JWT_SECRET
npm run seed   # Optional: seeds demo admin/user & 8 sample products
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
