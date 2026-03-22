# CLAUDE.md

## Project

Ramadan Aamals — A public Next.js web app with step-by-step guided workflows for Ramadan nights (Alavi Bohra community). Static content, no AI/auth/database.

## Commands

All commands run from `ramadan-app/`:

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build (SSG)
npm run lint     # ESLint
```

## Architecture

- **Next.js 16** App Router, TypeScript, Tailwind CSS v4, `src/` directory
- **shadcn/ui** (dark theme, slate base) + custom amber accent
- **Geist Sans** (UI) + **Amiri** (Arabic/transliteration text) via `next/font/google`
- **@ducanh2912/next-pwa** for offline/PWA with CacheFirst for audio
- **SSG** — all 7 night pages statically generated via `generateStaticParams`

## Key Files

- `src/data/nights.ts` — Single source of truth for all 7 nights and their steps
- `src/components/step-navigator.tsx` — Client component managing step state, swipe, navigation
- `src/components/audio-player.tsx` — Custom audio player (play/pause/seek)
- `src/app/[slug]/page.tsx` — Dynamic night pages with JSON-LD structured data
- `public/audio/` — 15 audio files (mp4/ogg)

## Conventions

- Dark mode only (`class="dark"` on `<html>`)
- Amber-500 accent color throughout
- Arabic text uses Amiri font via CSS variable `--font-amiri`
- Audio files named with URL-safe slugs (e.g., `qadr-1-kun-faya-kun.mp4`)
