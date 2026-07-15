# Md. Arafat Hossain — Portfolio (React + Vite + Express + Mistral AI)

Full project with:
- **frontend/** — React + Vite site (all sections from the CV)
- **backend/** — Express API: contact form storage, admin panel auth, and an AI research-assistant chat powered by Mistral AI

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=4000
MISTRAL_API_KEY=your_mistral_api_key_here
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change_this_password
JWT_SECRET=change_this_to_a_random_string
```

Get a Mistral API key at https://console.mistral.ai/

```bash
npm run dev
```
Backend runs at `http://localhost:4000`.

## 2. Frontend setup

```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`. It talks to the backend at `http://localhost:4000` (see `frontend/.env` -> `VITE_API_URL`).

## 3. What's included

- **Contact form** (`/#contact`) → POSTs to `/api/contact` → stored in `backend/data/messages.json`
- **Admin panel** (`/admin`) → login with `ADMIN_USERNAME` / `ADMIN_PASSWORD` → view all messages sent by visitors, mark as read
- **AI chat widget** (bottom-right bubble) → visitors can ask questions about Arafat's research; answered by Mistral AI (`mistral-small-latest`) using his CV as context, via `/api/chat`

## 4. Production build

```bash
cd frontend
npm run build
```
Serve the `dist/` folder with any static host (Vercel, Netlify, Nginx). Deploy `backend/` separately (Render, Railway, a VPS, etc.) and point `VITE_API_URL` at its public URL.

## 5. Security notes before going live

- Change `JWT_SECRET` and `ADMIN_PASSWORD` to strong random values
- Put the backend behind HTTPS
- Consider rate-limiting `/api/chat` and `/api/contact` (a basic limiter is already included)
