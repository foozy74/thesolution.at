# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev                     # Dev server at http://localhost:3000 (DE), /en for English
npm run build                   # Production build (output: standalone)
npm run start                   # Run the production build
npm run lint                    # next lint (ESLint) — the build does NOT run it (eslint.ignoreDuringBuilds)
npx tsc --noEmit                # Type check (no npm script for it)
node --test lib/ebooks.test.mjs # The only automated test (node:test, imports .ts directly → needs Node ≥ 22.18)
rm -rf .next && npm run dev     # Cache reset on odd build errors
```

Everything else is tested manually in the browser — check both `/…` (DE) and `/en/…` (EN).

Note: `AGENTS.md` lists `npm run lint:fix` / `npm run typecheck` — those scripts do not exist.

## Architecture

Next.js 15 App Router + React 19 marketing site for thesolution.at (IT consulting: virtualization/VCF, hybrid cloud, Private AI), bilingual DE/EN.

### i18n (next-intl) — affects every page

- Locales `de` (default, **no URL prefix**) and `en` (`/en/...`), `localePrefix: "as-needed"` — see `i18n/routing.ts`. `middleware.ts` applies the locale routing to everything except `/api`, `/_next` and files.
- All pages live under `app/[locale]/`. There is **no** `app/layout.tsx`: `app/[locale]/layout.tsx` renders `<html>`, the Organization JSON-LD, `NextIntlClientProvider`, Navbar/Footer/CookieBanner.
- Use `Link`, `useRouter`, `usePathname` from `@/i18n/routing` (locale-aware), not from `next/link` / `next/navigation`.
- UI strings: `messages/de.json` and `messages/en.json` (namespaces `common`, `nav`, `home`, `blog`, `team`, `tools`, …). Keep both files key-identical. Server components: `setRequestLocale(locale)` + `getTranslations`; client components: `useTranslations`.
- URL convention for canonicals/hreflang: DE = `https://thesolution.at/path`, EN = `https://thesolution.at/en/path`.
- The tool pages under `tools/solution/*` and `tools/product/cloudshift` are mostly **not** translated (hardcoded content, `"use client"`). Their metadata comes from a sibling `layout.tsx` via `buildMetadata()` in `components/MetaTags.tsx`, which is locale-unaware (always DE canonical, `de_AT`).

### Content & data

- **Blog**: posts are TypeScript data in `lib/blog.ts` (`BLOG_POSTS`), each with a full `de` and `en` block (sections: paragraphs, bullets, table, code). Images go to `public/blog/`, audio to `public/audio/`. `app/[locale]/blog/[slug]/page.tsx` pre-renders via `generateStaticParams`; the homepage teaser and the sitemap pick new posts up automatically. Commit style: `feat(blog): … (DE/EN)`.
- **E-Book catalog**: `public/ebooks-data.json` (~129k rows) → `app/api/ebooks/route.ts` (Node runtime, in-memory index cached per process) → query/pagination logic in `lib/ebooks.ts` (covered by the test) → client page `app/[locale]/ebook/page.tsx` fetches `/api/ebooks`.
- **Sitemap**: `app/sitemap.ts` emits DE+EN entries. Static routes are a hand-maintained `STATIC_ROUTES` list — add new pages there (and to `components/Navbar.tsx` if they need a nav entry).

### Cross-cutting config

- `next.config.ts` sets security headers including a strict **CSP**. Any new external host (fetch, script, image, font) must be added to the CSP or the browser blocks it. Currently allowed in `connect-src`: EmailJS, `dns.google` (web-check), Sentry ingest.
- Sentry (`instrumentation*.ts`, `sentry.*.config.ts`, `app/global-error.tsx`): `sendDefaultPii: false` (DSGVO); the Sentry webpack wrapper is only applied when `SENTRY_AUTH_TOKEN` is set; tunnel route `/monitoring`.
- Contact form (`components/ContactForm.tsx`) sends client-side via EmailJS (`NEXT_PUBLIC_EMAILJS_*`, see `.env.example`).
- Deployment: `Dockerfile` (multi-stage, `.next/standalone`, `node server.js` on port 3000, used with Coolify). `images.unoptimized: true`.

### TypeScript / lint

- `strict: true`, path alias `@/` → repo root. Unused vars are an ESLint warning (not a tsc error); prefix with `_` to silence.

### Legacy leftovers (Vite era, not part of the Next.js build)

`dist/`, `ebook/` (old static catalog), root `tools/openclaw-iac/`, `netlify.toml`, `nginx.conf`, `MIGRATION-README.md`, and the tech-stack section of `README.md`. The `.github/workflows/nginx-update.yml` job looks for an nginx image in the Dockerfile, which no longer has one. Don't treat these as live code.

## Design conventions

- Dark glassmorphism. Brand variables in `app/globals.css`: `--bg-color` `#0a0f1a`, `--accent-teal` `#7dd3c0`, `--accent-blue` `#5b9bd5`, `--accent-purple` `#9b8fb8`, `--glass-bg`, `--glass-border`, `--transition`. Use these rather than the shadcn oklch variables that also live there.
- Utility classes in `globals.css`: `.glass` (cards), `.gradient-text`, `.btn`, `.container`, `.grid-2/3/4`. Styling is a mix of these, Tailwind 4 and inline `style={{…}}` with `isHovered` state for hover effects.
- Tailwind 4 is compiled by `@tailwindcss/postcss` (`postcss.config.mjs`). Class scanning is limited to `app/`, `components/`, `lib/` via `@source` in `globals.css` — add a directory there if it renders classes. Precedence: inline styles > unlayered rules in `globals.css` (`body`, `section`, `.glass`, `.btn`, `.container`, `.grid`) > Tailwind utilities (`@layer utilities`) > `@layer base`. So e.g. `rounded-xl`/`bg-*` on a `.glass` element and `gap-*` on `.grid` have no effect.
- Card standard (from `AGENTS.md`): padding `2.5rem`, radius `12px`, icon `margin-bottom: 1.5rem`, title `1.5rem` / `margin-bottom: 1rem`, list items `margin-bottom: 0.75rem`.
- Fonts self-hosted (`app/fonts.css`, `public/fonts/`): Inter (body), Outfit (headings).
- Icons: Lucide React only, e.g. `<Icon size={48} strokeWidth={1.5} />`.
