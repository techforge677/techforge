# Techforge Digital

Full-service digital agency and software house marketing website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis**.

## Design & Material System

- **Palette:** Midnight Ink (`#030407`), Electric Cobalt (`#0203E2`), Acid Lime (`#D4FF24`), and Off-White (`#F2F4FA`)
- **Three-Layer Materials (`/styles/materials.css`):**
  - `.liquid` — Top interaction layer (floating pill navbar, mobile overlay, hero discipline panel, service hover expansion, showcase container, modal, CTA aurora panel) powered by SVG `#liquid-refraction` (`feTurbulence` + `feDisplacementMap`) with blur fallback
  - `.glass` — Middle content layer (feature cards, FAQ accordions, testimonial cards, contact cards, form container, founder portrait frame)
  - `.clay` (`.clay-lime`, `.clay-cobalt`, `.clay-surface`, `.clay-tile`, `.clay-card`) — Touchable controls (CTAs, filter tabs, service tags, step indicators, pricing tiers, icon tiles)

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the landing page and [http://localhost:3000/portfolio](http://localhost:3000/portfolio) for the filterable portfolio archive.

## Environment Variables

See [`.env.example`](./.env.example):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for Open Graph, Twitter cards, `sitemap.xml`, `robots.txt`, and JSON-LD |
| `RESEND_API_KEY` | Enables live contact email delivery via Resend API |
| `CONTACT_FROM_EMAIL` | Sender address for outgoing contact notifications |
| `CONTACT_TO_EMAIL` | Destination inbox for contact form submissions |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Nodemailer SMTP fallback when `RESEND_API_KEY` is unset |

> When neither `RESEND_API_KEY` nor `SMTP_*` is configured locally, `POST /api/contact` logs submissions on the server and returns a clean `200` response for testing.

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel (framework preset: **Next.js**).
3. Add `NEXT_PUBLIC_SITE_URL` and your email provider environment variables (`RESEND_API_KEY` or `SMTP_*`) in **Project Settings → Environment Variables**.
4. Deploy. `app/sitemap.ts` and `app/robots.ts` automatically serve `/sitemap.xml` and `/robots.txt`.

## Content Replacement Checklist (`TODO`)

Before launch, replace all clearly marked placeholder entries:
- `/lib/site.ts` — Verified phone number, email, LinkedIn/Facebook URLs, founder name/portrait note/quote, and studio stats
- `/data/projects.ts` — Replace sample gradient cards with real client case studies and screenshots in `/public/projects/`
- `/data/testimonials.ts` — Replace `sample: true` placeholder quotes with verified client testimonials
- `/public/techforge-company-portfolio-placeholder.pdf` — Replace with the official Company Profile PDF
