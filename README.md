# Kandid – Full Stack Developer (Next.js) Assignment Starter

This is a **fast-start** template that matches the assignment’s stack:
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + **shadcn/ui** (you’ll add components via CLI)
- PostgreSQL + **Drizzle ORM**
- **Better Auth** (Email/Password + Google OAuth)
- **TanStack Query** (infinite leads) + **Zustand** (UI state)

> ✅ Goal: Ship a working MVP of **Leads** and **Campaigns** in ~4–5 hours, then polish.

---

## 1) Quick Start

```bash
# 1. Create project folder and install deps
pnpm i
# or: npm i

# 2. Copy envs
cp .env.example .env.local
# Fill DATABASE_URL, BETTER_AUTH_SECRET, GOOGLE_*

# 3. Init Tailwind + shadcn
# (Tailwind config is auto when using Next.js 15 – if not, follow Tailwind docs)
pnpm dlx shadcn@latest init
# Add components used in this starter:
pnpm dlx shadcn@latest add button input table sheet separator badge progress skeleton avatar breadcrumb

# 4. Generate & push DB schema
pnpm drizzle:generate
pnpm drizzle:push

# 5. Run dev
pnpm dev
```

**Vercel deploy:** Add the same env vars in Vercel → *Project Settings → Environment Variables* and redeploy.

---

## 2) Auth (Better Auth)

- Server instance: `lib/auth.ts`
- API route mount: `app/api/auth/[...all]/route.ts`
- Client: `lib/auth-client.ts`
- Protected routes via `middleware.ts` (cookie presence check) + server validation inside layouts/pages.

Docs:
- Better Auth + Next: https://www.better-auth.com/docs/integrations/next
- Email/Password & Social (Google): https://www.better-auth.com/docs/basic-usage and https://www.better-auth.com/docs/authentication/google

> **Redirect URIs:** For Google create OAuth credentials and set:
> - Local: `http://localhost:3000/api/auth/callback/google`
> - Prod: `https://your-domain.com/api/auth/callback/google`

---

## 3) Database (Drizzle + Postgres)

- Drizzle schema: `lib/db/schema.ts`
- Neon (serverless) client: `lib/db/index.ts`
- Config: `drizzle.config.ts`
- Tables:
  - `campaigns` (status, counters, createdBy)
  - `leads` (campaignId FK, status, lastContactAt, interactions JSONB)

Docs:
- Drizzle + Neon + Next: https://orm.drizzle.team/docs/tutorials/drizzle-nextjs-neon

---

## 4) Data Fetching / State

- **TanStack Query** provider: `lib/query.tsx`
- Infinite leads: `app/(app)/leads/page.tsx` uses `/api/leads?cursor=`
- Campaigns table: `app/(app)/campaigns/page.tsx` uses `/api/campaigns`
- **Zustand**: `lib/store.ts` (sidebar + filters)

Docs:
- TanStack Query + App Router: https://tanstack.com/query/v5/docs/react/guides/advanced-ssr

---

## 5) UI / UX

- App shell layout with sidebar: `app/(app)/layout.tsx`
- Auth screens: `app/(auth)/login` and `app/(auth)/register`
- **Leads**
  - Search/filter, infinite scroll, skeletons
  - Row click → side sheet (details placeholder)
- **Campaigns**
  - Table with status badge, progress, response rate

> Add polish to match the demo video (hover states, color palette, spacing).

---

## 6) API

- `GET /api/leads?take=20&cursor=<id>&q=&status=`
- `GET /api/leads/[id]`
- `PATCH /api/leads/[id]` (update status, lastContactAt, interactions)
- `GET /api/campaigns`

> For **optimistic updates**: use TanStack `useMutation` and update cache.

---

## 7) Notes & Common Pitfalls

- **Biome error (ETARGET)**: if you see `biome@^1.9.4` not found, replace with `@biomejs/biome` latest (or remove it). Clear cache & reinstall:
  ```bash
  npm cache clean --force
  rm -rf node_modules package-lock.json pnpm-lock.yaml
  npm i # or pnpm i
  ```
- On Vercel with Postgres, prefer Neon + `@neondatabase/serverless` (already wired).

References:
- Better Auth Next integration: see docs linked above.
- Google provider setup: see docs linked above.

---

## 8) What To Build Next (for the interview)

- Sortable columns for Campaigns
- Campaign status filters & summary cards fed from API
- Leads detail sheet: full interaction history, "Contact" + "Update Status" actions
- Real breadcrumbs + active sidebar state
- Dark mode toggle (bonus)
- Error boundaries & loading UI streamed with RSC

---

### Scripts

- `pnpm drizzle:generate` – emit SQL from schema
- `pnpm drizzle:push` – apply schema
- `pnpm db:studio` – Drizzle Studio

---

**Good luck!** Ship the MVP first, then iterate.
