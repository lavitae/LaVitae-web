# La Vitae Feeds — Website

A static marketing site for La Vitae Feeds Private Limited, built with Next.js
(App Router) and Tailwind CSS. No backend or database — every page is
prerendered at build time.

## Requirements

- Node.js 24.x (pinned in `.nvmrc` and enforced by `package.json`)
- npm 10 or newer

Vercel deployments use Node.js 24.x through the `engines.node` setting in `package.json`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (Next.js will pick the
next free port if 3000 is busy).

```bash
npm run build   # production build — verify everything still prerenders as static
npm run lint
```

## Structure

- `src/app/*` — one folder per route (`about`, `products`, `leadership`, `contact`)
- `src/components/*` — shared UI (Navbar, Footer, cards, section headings)
- `src/data/*` — all site copy lives here (`site.ts`, `products.ts`, `leadership.ts`)
  — edit these files to change text without touching page markup

## Before going live

- **`src/data/site.ts`** has placeholder contact details (`CONTACT`) —
  replace the email, phone and address with the real ones.
- **Favicon** — `src/app/favicon.ico` is still the default Next.js icon;
  swap in a La Vitae Feeds mark when you have one.
- No contact form is wired up (no backend to send it from). The contact page
  uses `mailto:`/`tel:` links. If you want a working form later, a
  third-party form endpoint (e.g. Formspree, Web3Forms) can post straight
  from the browser with no server of your own.

## Deploy

Any static/Node host works since there's no server-side data layer — Vercel,
Netlify, or `next build && next start` on your own host.
