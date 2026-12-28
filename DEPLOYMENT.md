# Deployment

## Backend on Render

1. Import the repository as a Render Blueprint.
2. Render will use [render.yaml](render.yaml).
3. Set `MONGODB_URI` to a reachable MongoDB Atlas connection string.
4. Set `CORS_ORIGIN` to the exact Vercel frontend URL. Vercel `*.vercel.app` origins are also accepted.
5. Render will manage `JWT_SECRET` and expose `https://<service-name>.onrender.com`.
6. Verify `https://<service-name>.onrender.com/api/health`.

## Frontend on Vercel

1. Import the repository into Vercel.
2. Set **Root Directory** to `frontend`.
3. Use the Vite framework preset.
4. Set `VITE_API_URL` to `https://<service-name>.onrender.com/api`.
5. Deploy.

[vercel.json](frontend/vercel.json) enables client-side route fallback for React Router.

## Environment values

Do not commit real database credentials or JWT secrets.

- Backend: `NODE_ENV`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN`
- Frontend: `VITE_API_URL`
