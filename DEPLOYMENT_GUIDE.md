# 🌍 Deployment Guide

## 1. Frontend (Vercel)
The easiest way to deploy the Next.js frontend is **Vercel**.

1. Push your code to GitHub.
2. Go to [Vercel](https://vercel.com) and "Add New Project".
3. Import your repository.
4. **Root Directory**: Select `client`.
5. **Environment Variables**:
   - `NEXT_PUBLIC_API_URL`: The URL of your deployed backend (see below).
6. Click **Deploy**.

## 2. Backend (Render / Heroku)
For the Node.js/Express backend, **Render** is a good free option.

1. Go to [Render](https://render.com).
2. Create a "Web Service".
3. Connect your GitHub repo.
4. **Root Directory**: `server`.
5. **Build Command**: `npm install`.
6. **Start Command**: `node server.js`.
7. **Environment Variables**:
   - `MONGO_URI`: Your MongoDB connection string.
   - `JWT_SECRET`: A secure secret key.
   - `NODE_ENV`: `production`
8. Click **Create Web Service**.

## 3. Important Notes
- **CORS**: In `server/server.js`, user updates might be needed to allow the Vercel domain if CORS issues arise.
  ```javascript
  app.use(cors({ origin: 'https://your-vercel-app.vercel.app' }));
  ```
- **Image Hosting**:
  - Since this project uses **local** file storage (`uploads/` folder), images uploaded on Render (ephemeral file system) **WILL DISAPPEAR** after restarts.
  - **Action Required**: For production, you MUST switch to a cloud storage provider like **Cloudinary** or **AWS S3**.
  - *We used local storage for simplicity as requested, but it is not suitable for persistent production deployment on serverless platforms.*

## 4. Database (MongoDB Atlas)
- Ensure "Network Access" in MongoDB Atlas allows access from anywhere (`0.0.0.0/0`) or specifically your Render backend IP.
