# Hindustan Multi Services — Website

Production-grade website for **Hindustan Multi Services**, a home safety and space-saving solutions company based in Pune, Maharashtra.

**Live:** [hindustanmultiservices.com](https://hindustanmultiservices.com)

---

## Tech Stack

- **Framework:** Next.js 16 App Router
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **UI:** shadcn/ui + Lucide React
- **Database:** Supabase PostgreSQL
- **Auth:** Supabase Auth
- **Payments:** Razorpay
- **Email:** Resend
- **Hosting:** Vercel

---

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Fill in your values in .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

See `.env.example` for all required variables. Never commit `.env.local`.

---

## Project Structure

```
src/
  app/
    (website)/     # Public website pages
    (admin)/       # Admin dashboard (Phase 7)
    api/           # API route handlers
  components/
    navigation/    # Header, mobile nav
    layout/        # Footer
    booking/       # Multi-step booking form
    ui/            # Shared UI primitives
  config/          # Site configuration
  constants/       # Products, categories, enums
  features/        # Feature modules (Phase 4+)
  lib/             # Supabase, Razorpay, utils
  types/           # Shared TypeScript types
  styles/          # Global CSS + design tokens
supabase/
  migrations/      # Database migrations (Phase 4)
```

---

## Development Phases

| Phase | Status | Description |
|-------|--------|-------------|
| 0 | ✅ | Discovery & planning |
| 1 | ✅ | Foundation — Next.js, TypeScript, Tailwind, config |
| 2 | ✅ | Design system — tokens, Header, Footer, Button |
| 3 | ✅ | Public website — all pages, booking form |
| 4 | 🔜 | Backend — Supabase, leads API, admin auth |
| 5 | 🔜 | Booking platform — slots, availability, persistence |
| 6 | 🔜 | Payments — Razorpay, webhooks, cash collection |
| 7 | 🔜 | Analytics — GA4, GTM, consent, admin dashboard |
| 8 | 🔜 | SEO & performance — schema, Core Web Vitals |
| 9 | 🔜 | QA & UAT |
| 10 | 🔜 | Production launch |

---

## Commands

```bash
npm run dev       # Development server
npm run build     # Production build
npm run start     # Start production server
npm run lint      # ESLint
```

---

## Business

- **Phone/WhatsApp:** +91 84466 88226
- **Service Areas:** Pune, PCMC, Lonavala
- **Established:** 2016
