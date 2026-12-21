# ShopLite REST API Documentation (`MERN07`)

**Base URL (Local):** `http://localhost:5000/api`  
**Authentication:** Bearer JWT in `Authorization: Bearer <token>` header.

---

## Health

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server & MongoDB connection status |

---

## Auth (`/api/auth`)

| Method | Endpoint | Access | Body / Notes |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | `{ name, email, password }` → returns `{ user, token }` |
| `POST` | `/api/auth/login` | Public | `{ email, password }` → returns `{ user, token }` |
| `POST` | `/api/auth/logout` | Public | `{ success: true }` |
| `GET` | `/api/auth/me` | Private | Returns current authenticated user |

---

## Products (`/api/products`)

| Method | Endpoint | Access | Query / Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Public | Query: `category`, `q`, `featured`, `minPrice`, `maxPrice`, `inStock`, `sort`, `page`, `limit` |
| `GET` | `/api/products/:id` | Public | Single product details |
| `POST` | `/api/products` | Admin | `{ name, description, price, category, image, stock, featured }` |
| `PUT` | `/api/products/:id` | Admin | Partial/full product fields |
| `DELETE` | `/api/products/:id` | Admin | Deletes product |

---

## Cart (`/api/cart`)

| Method | Endpoint | Access | Body / Notes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/cart` | Private | Returns populated user cart |
| `POST` | `/api/cart` | Private | `{ productId, quantity }` |
| `PUT` | `/api/cart/:productId` | Private | `{ quantity }` (`<= 0` removes item) |
| `DELETE` | `/api/cart/:productId` | Private | Removes item from cart |
| `DELETE` | `/api/cart` | Private | Clears entire cart |

---

## Orders (`/api/orders`)

| Method | Endpoint | Access | Body / Notes |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/orders` | Private | `{ shippingAddress: { fullName, address, city, postalCode, country, phone }, paymentMethod }` |
| `GET` | `/api/orders/my` | Private | Current user's order history |
| `GET` | `/api/orders/:id` | Private | Order details (owner or admin) |
| `GET` | `/api/orders` | Admin | All customer orders |
| `PUT` | `/api/orders/:id/status` | Admin | `{ status }` (`Pending`, `Processing`, `Shipped`, `Delivered`) |
