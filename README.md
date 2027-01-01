# Victor Kiprotich Ngetich (V.A.N) — MERN Full-Stack Personal Web App

A restrained, architectural personal web application built with **MongoDB, Express, React 19, Node.js, and Tailwind CSS v4.3**, featuring the **1+1=3 Living Spine & Aperture Stage** layout system.

## Included in This Workspace
- `server/` — Node.js + Express REST API, Mongoose models (`Project`, `Inquiry`, `Profile`, `AdminUser`), Zod validation, Helmet security headers, compression, rate-limiting, HttpOnly JWT cookie authentication, and database seed script.
- `client/` — React 19 + Vite + Tailwind CSS v4.3 (`@tailwindcss/vite`) frontend with CSS-first `@theme` tokens, persistent Living Spine crosshair & continuous-line hands emblem, bundled bio portrait (`src/assets/van-portrait.jpg`), Aperture Stage 3-pane showcase, dynamic `/projects/:slug` detail pages with 3-frame staggered gallery, 17-year Craft Ledger, Contact Anchor, and `/admin` CMS dashboard.

## Quick Start

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Configure Environment Variables
```bash
cd server
cp .env.example .env
```
Open `server/.env` and update:
- `MONGODB_URI` — your MongoDB Atlas or local MongoDB connection string
- `JWT_SECRET` — a long random string (e.g., 64 hex characters)
- `ADMIN_EMAIL` & `ADMIN_PASSWORD` — your owner credentials for `/admin`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, & `CLOUDINARY_API_SECRET` — from your Cloudinary Console dashboard (media uploads)

### 3. Seed MongoDB
Populates V.A.N's profile, 17-year craft eras, 4 case studies (`AthenaLib`, `EOS`, `Gilead & Forge`, `Elewa (Soma Andika)`), and your admin login:
```bash
npm run seed
```

### 4. Run Locally (Two Terminals)
```bash
# Terminal 1 — Express API (http://localhost:5000)
npm run dev:server

# Terminal 2 — Vite + React Frontend (http://localhost:5173)
npm run dev:client
```
Vite automatically proxies `/api/*` requests to `http://localhost:5000`.

## Owner CMS (`/admin`)
Navigate to `http://localhost:5173/admin` and sign in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `server/.env` to:
- Publish, edit, reorder, or delete project case studies (including staggered gallery image URLs)
- Review and update status (`new` / `read` / `replied`) on incoming inquiries
- Update your live availability chip and hero statement
