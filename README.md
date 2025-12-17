# Slooze Commodities Management System (CMS)

## Overview
- Modern React (Vite) frontend implementing role-based access for `Manager` and `StoreKeeper`.
- Secure session handling with a JWT-shaped token (mock) and role in `sessionStorage`.
- Router guards and dynamic UI restrictions for dashboard and product actions.
- Professional, responsive UI with Light/Dark mode persisted in `localStorage`.
- Uses mock data and local storage to simulate `/products` and `/auth/login`.

## Assumptions
- Authentication calls are mocked; `POST /auth/login` is simulated client-side with demo users:
  - `manager@slooze.com` / `password123` → role `Manager`
  - `keeper@slooze.com` / `password123` → role `StoreKeeper`
- Product data is stored in `localStorage` and seeded on first load.
- No backend is required to run this demo.

## Features
- Login with validation and session persistence.
- Role-based router guards:
  - Dashboard → `Manager` only
  - Products → `Manager` and `StoreKeeper`
- Role-based UI restrictions:
  - Sidebar links disabled based on role
  - Buttons (e.g., Add/Edit) disabled when not permitted
- Products:
  - List, Add, Edit with validation
  - Low-stock highlighting
- Dashboard:
  - Total products
  - Low-stock count
  - Category distribution
  - Recent updates
- Theme:
  - Light/Dark toggle with persistence

## Getting Started
1. Install dependencies:
   - `npm install`
2. Start dev server:
   - `npm run dev`
3. Open the local URL shown in the terminal (typically `http://localhost:5173/`).

## Project Structure
- `index.html` – Vite app entry
- `src/main.jsx` – React root, router, providers
- `src/App.jsx` – Routes and guards wiring
- `src/components/Layout.jsx` – Topbar, sidebar, theme toggle, logout
- `src/components/GuardedRoute.jsx` – Role-based gate
- `src/pages/Login.jsx` – Email/password login form
- `src/pages/Dashboard.jsx` – Manager-only analytics
- `src/pages/Products.jsx` – Listing with Add/Edit forms
- `src/context/AuthContext.jsx` – Session state and actions
- `src/services/auth.js` – Mock `/auth/login`, session helpers
- `src/services/api.js` – Products CRUD over `localStorage`
- `src/hooks/useTheme.js` – Theme toggle and persistence
- `src/styles.css` – Enterprise-style UI
- `src/theme.css` – Theme helpers

## Security Notes
- Demo-only mock auth with client-generated token; replace with a real API for production.
- Avoid storing real secrets in `localStorage`/`sessionStorage` for production systems.

## Next Steps (if integrating a backend)
- Replace `src/services/auth.js` with real `fetch` calls to `/auth/login`.
- Replace `src/services/api.js` with `GET/POST/PUT /products` endpoints.
- Add server-side authorization and CSRF protections.
