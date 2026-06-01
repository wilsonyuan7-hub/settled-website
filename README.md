# Settled — marketing site

The marketing website for **Settled**, a modern CRM for Australian mortgage brokers.

> Run your broking practice from one calm, fast workspace. Pipeline, lender matching, AI agents that draft client comms, compliance — built for Australia.

## Stack

- **Astro 5** (server output, Vercel adapter)
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Supabase** (waitlist storage, RLS-protected)
- **Vercel** (hosting + serverless API routes)

## Local development

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

You'll need a `.env` with:

```
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
```

A `.env.example` is checked in. The actual `.env` is gitignored.

## Project structure

```
src/
  components/      # Reusable Astro components (Nav, Footer, EmailCapture, etc.)
  layouts/         # Base.astro layout
  pages/
    index.astro            # Home
    pricing.astro
    why-settled.astro
    security.astro
    book-a-demo.astro
    privacy.astro
    terms.astro
    product/
      pipeline.astro
      agents.astro
      automations.astro
      client-portal.astro
      compliance.astro
      team.astro
    api/
      waitlist.ts          # POST email signups → Supabase
  styles/
    global.css     # Tailwind v4 @theme + tokens lifted from the in-product design system
public/
  favicon.svg
hyperframes/       # Sibling project, not deployed (gitignored)
```

## Design tokens

The site uses the same design tokens as the Settled product:

- **Sage/teal accent** `#0F6E56` on warm cream `#FAFAF7`, stone `#F1EFE8`
- **Fraunces** (serif display) + **Inter** (sans body) + **JetBrains Mono**
- Flat surfaces, 0.5px hairline borders, 6–12px radii
- No shadows, no gradients, no glassmorphism, no emoji
- Voice: confident, quiet, low-chrome, Australian English

## Email capture

The site has multiple `<EmailCapture>` instances at intervals. Each writes to the
Supabase `waitlist` table via `/api/waitlist`. The Supabase publishable key is
safe to expose — RLS only allows anon `INSERT` with a valid email. Reads, updates
and deletes require the service-role key (server-only).

## Deploy

Pushes to `main` deploy automatically to Vercel.

```
vercel deploy --prod
```

## License

© Settled. All rights reserved.
