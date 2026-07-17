# Md. Arafat Hossain — Portfolio

A full-stack personal portfolio for Md. Arafat Hossain (Assistant Professor, BAUET). The site presents his education, publications, funded research, technical projects, skills, affiliations, and awards, and includes a contact form, an admin panel for reading messages, and an AI research-assistant chat widget.

- **Frontend** — React 18 + Vite single-page app with light/paper themes, scroll-aware navigation, skill/interest-driven publication filtering, and a downloadable CV.
- **Backend** — Express API for the contact form (stored in PostgreSQL), JWT-protected admin routes, and the chat assistant (Mistral AI with a local keyword fallback).

## Tech stack

| Layer     | Technologies |
|-----------|--------------|
| Frontend  | React 18, React Router 6, Vite 5 |
| Backend   | Node.js, Express 4, PostgreSQL (`pg`), JSON Web Tokens, `express-rate-limit` |
| AI chat   | Mistral AI (`mistral-small-latest`), with an offline keyword-matching fallback |

## Project structure

```
portfolio-project/
├── package.json            # Root scripts (install / dev / build / start)
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── public/             # profile.jpeg, ArafatSir.pdf (CV), favicon
│   └── src/
│       ├── App.jsx         # Routes: / (portfolio), /admin, /admin/login
│       ├── pages/          # PortfolioPage
│       ├── components/     # Hero, About, Education, Publications, Research, etc.
│       ├── admin/          # AdminLogin, AdminDashboard
│       ├── data/data.js    # Single source of truth for all CV content
│       └── index.css
└── backend/
    ├── server.js           # Express app; also serves the built frontend
    ├── db.js               # PostgreSQL pool + message queries
    ├── db-push.js          # Creates the database and `messages` table
    └── routes/
        ├── auth.js         # POST /api/auth/login + requireAuth middleware
        ├── contact.js      # Contact form CRUD (list/patch/delete are protected)
        └── chat.js         # AI assistant + keyword fallback
```

All displayed content (education, publications, grants, skills, projects, affiliations, awards, references, interests) lives in `frontend/src/data/data.js`. The chat assistant's knowledge lives in `backend/routes/chat.js`. Update both when the CV changes.

## Prerequisites

- Node.js 18+
- PostgreSQL 13+ (running locally or a hosted instance)
- A Mistral API key (optional — without one, the chat widget uses the built-in keyword fallback)

## Getting started

### 1. Install dependencies

From the repository root (installs root, backend, and frontend):

```bash
npm run install:all
```

### 2. Configure the backend

Create `backend/.env`:

```
PORT=4000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/portfolio_db
CORS_ORIGIN=http://localhost:5173

# AI chat (optional — omit to use the offline fallback)
MISTRAL_API_KEY=your_mistral_api_key_here

# Admin panel
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change_this_password
JWT_SECRET=change_this_to_a_long_random_string
```

Get a Mistral API key at https://console.mistral.ai/

### 3. Create the database and tables

```bash
npm run db:push
```

This creates the database named in `DATABASE_URL` (if missing) and the `messages` table.

### 4. Configure the frontend

Create `frontend/.env` (Vite reads `VITE_`-prefixed vars):

```
VITE_API_URL=http://localhost:4000
```

If omitted, the frontend defaults to `http://localhost:4000`.

### 5. Run in development

From the repository root, start both servers together:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

Or run them individually:

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

## Features

- **Portfolio (`/`)** — Hero with animated stats and CV preview/download, About, Education timeline, year-tabbed Publications with DOI links, Funded & Self-Funded Research, Experience, Skills, Projects, Affiliations & Awards, and Contact.
- **Topic filtering** — Clicking a skill tag or research interest filters Publications, Research, and Projects to matching work (keyword mapping in `Publications.jsx` / `Research.jsx`).
- **Contact form (`/#contact`)** — POSTs to `/api/contact`; messages are stored in PostgreSQL.
- **Admin panel (`/admin`)** — Log in at `/admin/login` with `ADMIN_USERNAME` / `ADMIN_PASSWORD` to view messages, mark them read, and delete them (JWT-protected, 12-hour tokens).
- **AI chat widget** — Bottom-right bubble. With a `MISTRAL_API_KEY`, answers questions about Arafat's work using his CV as context; without one, it falls back to offline keyword matching.

## API reference

| Method | Endpoint                | Auth   | Description |
|--------|-------------------------|--------|-------------|
| GET    | `/api/health`           | —      | Health check |
| POST   | `/api/contact`          | —      | Submit a contact message |
| GET    | `/api/contact`          | Bearer | List all messages |
| PATCH  | `/api/contact/:id/read` | Bearer | Mark a message read/unread |
| DELETE | `/api/contact/:id`      | Bearer | Delete a message |
| POST   | `/api/auth/login`       | —      | Admin login → returns a JWT |
| POST   | `/api/chat`             | —      | Ask the research assistant |

Two rate limiters are active: a global 60 requests/minute/IP (`server.js`) and a per-IP 15 requests/minute limit specifically on chat (`chat.js`).

## Production build & deployment

Build the frontend and serve it from the backend (Express serves `frontend/dist` and handles client-side routing):

```bash
# from the repository root
npm run build   # installs deps, runs db:push, builds the frontend
npm start       # starts the backend, which serves the built site
```

The backend serves the SPA and the API from a single origin, so a separate static host is not required. For a split deployment, host `frontend/dist` on a static host (Vercel, Netlify, Nginx) and point `VITE_API_URL` at the backend's public URL. `frontend/.env.production` is provided as a template for that case.

## Security checklist before going live

- Set a strong, random `JWT_SECRET` and a strong `ADMIN_PASSWORD`.
- Restrict `CORS_ORIGIN` to your real frontend origin (not `*`).
- Serve everything over HTTPS.
- Keep `backend/.env` and `backend/data/messages.json` out of version control (already in `.gitignore`).
