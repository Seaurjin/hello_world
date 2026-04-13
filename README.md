# BgRemove — AI-Powered Background Removal SaaS

A production-ready, full-stack SaaS application for AI-powered image background removal built with Next.js 16, TypeScript, Tailwind CSS v4, Stripe, and next-intl.

## Features

- **AI Background Removal** — Client-side processing via `@imgly/background-removal` (WebAssembly), server-side fallback via remove.bg API
- **Subscription Billing** — Stripe Checkout, Customer Portal, and webhook-driven lifecycle management
- **Three Tiers** — Free (5 credits/mo), Pro ($9.99/mo, 100 credits), Business ($29.99/mo, unlimited)
- **Internationalization** — 8 locales: `en`, `es`, `fr`, `de`, `ja`, `zh`, `pt`, `ar` with RTL support for Arabic
- **Authentication** — NextAuth.js with Google OAuth and email/password
- **SEO** — Dynamic sitemap, robots.txt, JSON-LD structured data, locale-aware metadata
- **Google Analytics 4** — Custom events, GDPR consent banner
- **Blog** — MDX-powered content with 3 sample posts

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL + Prisma ORM v7 |
| Auth | NextAuth.js v4 |
| Payments | Stripe v22 |
| BG Removal | @imgly/background-removal + remove.bg API |
| i18n | next-intl v4 |
| Analytics | GA4 via @next/third-parties |

## Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL database
- Stripe account
- Google OAuth credentials (optional)
- remove.bg API key (optional, for server-side fallback)

### 1. Clone and Install

```bash
git clone <your-repo>
cd bgremove
npm install
```

### 2. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<generate with: openssl rand -base64 32>
GOOGLE_CLIENT_ID=<from Google Cloud Console>
GOOGLE_CLIENT_SECRET=<from Google Cloud Console>
DATABASE_URL=postgresql://user:password@localhost:5432/bgremove
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRO_PRICE_ID=price_...
STRIPE_BUSINESS_PRICE_ID=price_...
REMOVE_BG_API_KEY=<from remove.bg>
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 3. Database Setup

```bash
npx prisma generate
DATABASE_URL=<your-db-url> npx prisma db push
```

### 4. Stripe Setup

1. Create two recurring products in Stripe Dashboard (Pro $9.99/mo, Business $29.99/mo)
2. Copy price IDs to `.env.local`
3. For local webhooks: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/[locale]/        # Locale-based routes (8 languages)
│   ├── page.tsx         # Marketing homepage
│   ├── pricing/         # Pricing page
│   ├── blog/            # Blog listing + MDX posts
│   ├── auth/            # Sign in / Sign up
│   └── app/             # Protected dashboard (dashboard, billing, usage)
├── app/api/             # API routes
├── components/          # UI, layout, marketing, dashboard, analytics
├── lib/                 # auth, prisma, stripe, credits, blog utilities
├── i18n/                # Locale routing config
├── config/              # Site + pricing constants
└── hooks/               # React hooks
messages/                # Translation files (8 locales)
content/blog/            # MDX blog posts
prisma/schema.prisma     # Database schema (6 models)
```

## Subscription Tiers

| Tier | Price | Credits/mo | Features |
|------|-------|-----------|----------|
| Free | $0 | 5 | Basic removal, watermark |
| Pro | $9.99/mo | 100 | HD, no watermark, priority |
| Business | $29.99/mo | Unlimited | Batch, API, priority support |

## Database Schema

7 Prisma models: **User**, **Account**, **Session**, **VerificationToken** (NextAuth), **Subscription**, **CreditBalance**, **UsageLog**

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/remove-bg` | POST | Remove background (10 req/min rate limit) |
| `/api/credits/check` | GET | Check credit balance |
| `/api/credits/check` | POST | Deduct a credit + log usage |
| `/api/checkout` | POST | Create Stripe Checkout session |
| `/api/portal` | POST | Open Stripe billing portal |
| `/api/webhooks/stripe` | POST | Handle Stripe lifecycle events |
| `/api/auth/register` | POST | Register new user |

## GA4 Custom Events

`image_uploaded`, `background_removed`, `subscription_started`, `credit_limit_reached`, `file_downloaded`

## Deployment (Vercel)

1. Push to GitHub, import project in Vercel
2. Set all environment variables in Vercel settings
3. Set build command: `npx prisma generate && next build`
4. Add Stripe webhook: `https://your-domain.com/api/webhooks/stripe`

## Adding Blog Posts

Create `.mdx` files in `content/blog/` with frontmatter:

```mdx
---
title: "Post Title"
description: "Brief description"
date: "2024-12-01"
author: "Author Name"
tags: ["tag1", "tag2"]
---

Content here...
```

## Localization

Edit files in `messages/[locale].json` to update translations. Supported locales: `en`, `es`, `fr`, `de`, `ja`, `zh`, `pt`, `ar`.

## License

MIT
