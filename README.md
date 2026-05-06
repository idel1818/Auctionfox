# Auction Fox 🦊

**Every UK auction lot. Analysed before the gavel drops.**

Auction Fox is a SaaS web application for UK property auction investors. It aggregates active UK auction listings, runs AI-powered due diligence on each lot, automates legal pack retrieval and summarisation, and provides a deal pipeline CRM.

## Tech Stack

- **Frontend:** Next.js 14 (App Router, TypeScript), Tailwind CSS, shadcn/ui, Framer Motion, Recharts
- **Backend:** Next.js API Routes, PostgreSQL via Supabase, Redis via Upstash, BullMQ
- **AI:** Anthropic Claude API (claude-sonnet-4-20250514) for legal pack summarisation, risk flagging, deal scoring
- **Auth & Billing:** Clerk + Stripe (planned)
- **Deployment:** Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll see the marketing landing page.

Navigate to [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the lot discovery feed (seeded with 50 mock UK auction lots).

## Project Structure

```
/app
  /(auth)          — login, signup (Clerk - planned)
  /(marketing)     — landing page, pricing
  /(app)
    /dashboard     — lot discovery feed with filters
    /lots/[id]     — full lot intelligence page
    /pipeline      — kanban deal pipeline CRM
    /alerts        — saved search alert manager
    /calendar      — auction calendar view
    /portfolio     — portfolio dashboard
    /settings      — user settings
  /api             — REST API endpoints
/components
  /ui              — shadcn-style base components
  /fox             — custom Fox-branded components (navbar)
  /lots            — lot cards, filters, detail panels
/lib
  /scraper         — Playwright scrapers (Allsop, iamsold, SDL)
  /jobs            — BullMQ job definitions & processors
  /ai              — Claude API integration
  /apis            — External API clients (EPC, Flood, Land Registry)
  /db              — Mock database & seed data
/supabase/migrations — PostgreSQL schema
/types             — TypeScript type definitions
```

## Design System

Dark-first design with amber/copper accent (#EF9F27):
- **Fonts:** Syne (headings), DM Sans (body), JetBrains Mono (prices/data)
- **Theme:** Bloomberg Terminal meets luxury property portal
- **Colors:** See `app/globals.css` for full token set

## Phase 1 (Current)

- [x] Supabase schema & migrations
- [x] 3 auction house scrapers (Allsop, iamsold, SDL) — stub implementations
- [x] BullMQ job infrastructure
- [x] Lot discovery feed with full filter sidebar
- [x] Lot detail page with AI intelligence panel
- [x] Deal pipeline CRM (kanban)
- [x] Alert manager
- [x] Auction calendar
- [x] Portfolio dashboard
- [x] Marketing landing page with pricing
- [x] 50 seeded mock lots for development
- [x] Full REST API

## Environment Variables (Production)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
UPSTASH_REDIS_URL=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
```

## License

Proprietary — Auction Fox Ltd
