# 🚀 Poster E-Commerce Website - Setup Guide

## 1. Prerequisites
- Node.js installed (v18+)
- MongoDB Atlas Account (or local MongoDB)

## 2. Configuration (`.env`)
Navigate to the `server/` directory and open `.env`.
**You MUST update the `MONGO_URI` with your actual MongoDB connection string.**

```env
PORT=5000
# REPLACE THIS WITH YOUR REAL CONNECTION STRING
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/postershop?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here
```

## 3. Installation & Running

### Backend (Server)
1. Open a terminal in `server/`.
2. Run `npm install` (if not done).
3. **Seed Database** (Optional, creates dummy products and admin):
   ```bash
   node seeder.js
   ```
   *Note: This will clear existing products/admins!*
   **Default Admin:**
   - Username: `admin`
   - Password: `password123`

4. Start Server:
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`.

### Frontend (Client)
1. Open a new terminal in `client/`.
2. Run `npm install` (if not done).
3. Start Client:
   ```bash
   npm run dev
   ```
   App runs on `http://localhost:3000`.

## 4. Features Overview
- **Shop**: Browse products by category.
- **Custom Poster**: Upload your own image.
- **Admin Dashboard**: Login at `/admin/login` to manage orders and products.
- **Checkout**: Cash on Delivery order placement.

## 5. Admin Panel
- Access at `http://localhost:3000/admin/login`
- Use the default credentials created by the seeder, or register a new one via code if needed (Registration route is available in backend for dev).

## 6. Troubleshooting
- **Images not loading?** Ensure `server` is running. Local uploads are served from `server/uploads`.
- **Database Connection Error?** Check your IP Whitelist in MongoDB Atlas and verify `MONGO_URI`.
