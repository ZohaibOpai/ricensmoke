# Rice n Smoke — Next.js + Backend

React (Next.js 14, App Router) version of the Rice n Smoke site, with a real backend for
Pre-Orders and Contact form submissions.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## What's inside

- **Frontend**: fully componentized (`/components`) — Navbar (with mobile menu), Hero, Marquee,
  About, Menu (tabs), Pre-Order form, Instagram gallery, Contact form, Footer.
- **Backend (API routes)**:
  - `POST /api/preorder` — validates + saves a pre-order
  - `GET /api/preorder` — list all pre-orders
  - `POST /api/contact` — validates + saves a contact message
  - `GET /api/contact` — list all messages
- **Admin dashboard**: visit `/admin` to see incoming pre-orders and messages in a table.
- **Toasts instead of `alert()`** for a nicer confirmation experience.
- Form validation with inline error messages + loading spinners on submit.

## Storage

Right now orders/messages are stored in local JSON files (`/data/orders.json`,
`/data/messages.json`) via `lib/db.js`. Great for local dev.

**Before deploying to Vercel**: Vercel's filesystem is read-only at runtime, so file writes won't
persist in production. Swap `lib/db.js`'s two functions (`readCollection` / `appendToCollection`)
to use a real database — MongoDB Atlas and Supabase both have generous free tiers and plug in
easily. Every API route only calls those two functions, so that's the only file to touch.

## Deploy

Push to GitHub, then import the repo on [vercel.com](https://vercel.com) — same flow you already
used for your portfolio. Next.js needs zero extra config on Vercel.
