# Hoàng Thị Ngọc Lan — Digital Marketing & AI Growth Portfolio

Elegant pastel portfolio built with **Next.js (App Router)**, **Tailwind CSS**, **TypeScript**, and **Framer Motion** — ready to deploy on **Vercel**.

## Design System
- **Palette**: Primary pastel beige (`#FAF6F0`, `#F3ECE1`, `#E9DEC9`) with soft blush pink accents (`#F9EAEB`, `#E7B7BE`, `#9E5361`) and warm espresso ink (`#2F2520`).
- **Buttons & Action Links**: Slightly rounded (`8px` / `rounded-btn`).
- **Motion**: Refined spring animations (`ELEGANT_SPRING` & `TACTILE_SPRING` in `src/lib/motion.ts`) respecting `prefers-reduced-motion`.
- **Portrait**: Real photo extracted directly from the CV PDF to `public/images/ngoc-lan-portrait.jpg`.

## Google Fonts API Used
Fonts are imported via Google Fonts API inside `src/app/layout.tsx`:
- **Display / Headings**: `Cormorant Garamond` (weights `400, 500, 600, 700`, regular & italic, supports Vietnamese)
- **Body / UI**: `Be Vietnam Pro` (weights `300, 400, 500, 600, 700`, crafted for Vietnamese & English)

Google Fonts API URL:
```html
<link
  href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
  rel="stylesheet"
/>
```

## Editing Your Content (JSON + Internal API)
All text, metrics, experience timeline entries, AI toolkit, education, FAQs, and social links live in one file:
- **`src/data/portfolio.json`** (both `en` and `vi` versions side by side)

Before deploying, update the placeholder URLs under `shared.socials` in `src/data/portfolio.json` with your actual LinkedIn, Facebook, Instagram, and TikTok profile links.

Internal API endpoints:
- `GET /api/portfolio` — returns the full JSON database
- `GET /api/portfolio?lang=en` — returns English content + shared contact info
- `GET /api/portfolio?lang=vi` — returns Vietnamese content + shared contact info

## Multilanguage Support (EN / VI)
- Language toggle in the top navbar switches seamlessly between **English (`en`)** and **Vietnamese (`vi`)**.
- User preference is saved in `localStorage` under the key `portfolio_lang`.

## Local Development & Vercel Deployment
1. Install Node.js LTS (`>= 20`) if not already installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run locally:
   ```bash
   npm run dev
   ```
4. Verify production build:
   ```bash
   npm run build
   ```
5. Push this folder to GitHub and import it into [Vercel](https://vercel.com) — Vercel auto-detects Next.js and deploys with zero extra configuration.
