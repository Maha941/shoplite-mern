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
| **Module 3** | Secondary Features | Dec 14 – Dec 20, 2026 | `module-3` / `v3.0-module-3` | Completed |
| **Module 4** | Testing & Release | Dec 21 – Dec 27, 2026 | `module-4` / `v4.0-module-4` | Upcoming |

---

## Implemented Modules

### Module 1: Foundation & UI
- Git repository setup, `client/` and `server/` architecture, `.gitignore`, and `.env.example` configs
- Mongoose models: `User`, `Product`, `Cart`, `Order`
- Express server & MongoDB Atlas connection (`GET /api/health`)
- React layout (`Navbar`, `Footer`, routing) & static Tailwind UI (`HomePage`, `ProductListPage`, `ProductDetailsPage`)

### Module 2: Core Logic & Data
- **Auth APIs:** Register, login, logout, `GET /api/auth/me` (`bcryptjs` + JWT middleware)
- **Product CRUD APIs & Seeder:** List, get by ID, admin create/update/delete, and `npm run seed`
- **Cart & Order APIs:** Persistent cart, order placement with stock validation/decrement, and order history
- **Frontend Integration:** Axios client, `AuthContext`, `CartContext`, `ProtectedRoute`, `LoginPage`, `RegisterPage`, `CartPage`, `CheckoutPage`, `OrdersPage`

### Module 3: Secondary Features
- **Search, Filtering & Pagination:** Backend pagination/price-range/in-stock query support (`GET /api/products`) + frontend pagination, price range inputs, in-stock toggle, category pills, and sorting in `ProductListPage`
- **Admin Dashboard (`/admin`):** `AdminRoute` + `AdminDashboardPage` with summary stats, product Add/Edit/Delete modal, and order status management (`GET /api/orders`, `PUT /api/orders/:id/status`)
- **Order Status Tracking UI:** 4-step visual progress tracker (`Pending` → `Processing` → `Shipped` → `Delivered`) in `OrdersPage`
- **UX Polish:** Global `ToastContext` notifications and reusable `Spinner` loading state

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
