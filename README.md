# SmartResto

SmartResto is a web-first SaaS workspace for restaurants and cafés, designed for Algeria.

## Current foundation

- React + TypeScript + Vite frontend.
- French, Arabic (RTL), and English interface shell.
- Responsive dashboard shell for POS, digital menu/QR, inventory, team, finance, and kitchen modules.
- Supabase multi-tenant foundation with row-level security.
- Cloudflare Pages project connected to the public GitHub repository.

## Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Production build:

```bash
npm run build
```

## Environment

Set these browser-safe variables in your local `.env.local` and Cloudflare Pages:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Only the Supabase publishable key belongs in browser configuration. Never expose a Supabase secret/service-role key in Vite variables or this public repository.

## Database

The initial migration is in `supabase/migrations/20261231193824_initial_saas_foundation.sql`. It is already applied to the linked SmartResto Supabase project; the file is committed here to keep schema history in source control. Do not re-run it against that project.

Direct client-side writes are intentionally not granted yet. Store onboarding and membership assignment must be implemented through a controlled server-side flow so a user cannot self-assign the owner role.

## Deployment

Cloudflare Pages project: `smart-resto`
- Production branch: `main`
- Build command: `npm run build`
- Output directory: `dist`
