# ShopLite Deployment Guide (`MERN07`)

## 1. MongoDB Atlas Setup
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (`0.0.0.0/0` for Render).
3. Copy the connection string (`MONGO_URI`).

---

## 2. Backend Deployment (Render)
1. Create a new **Web Service** on [Render](https://render.com) connected to `Maha941/shoplite-mern`.
2. Set **Root Directory** to `server`.
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. Add **Environment Variables**:
   - `NODE_ENV=production`
   - `MONGO_URI=<your_atlas_connection_string>`
   - `JWT_SECRET=<strong_random_secret>`
   - `JWT_EXPIRES_IN=7d`
   - `CLIENT_URL=<your_vercel_frontend_url>`
6. Verify deployment by visiting `https://<your-render-app>.onrender.com/api/health`.

---

## 3. Frontend Deployment (Vercel)
1. Import `Maha941/shoplite-mern` on [Vercel](https://vercel.com).
2. Set **Root Directory** to `client`.
3. **Framework Preset:** `Vite`
4. Add **Environment Variable**:
   - `VITE_API_URL=https://<your-render-app>.onrender.com/api`
5. Deploy! `client/vercel.json` is included for React Router SPA rewrites.
