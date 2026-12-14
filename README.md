# Nicole Wang, personal site

Next.js 16 (App Router), Tailwind CSS 4, Framer Motion and lucide-react. Fully static; no server routes or environment variables.

## Local development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

| What | Where |
|------|-------|
| Projects (work index and case studies) | `data/projects.ts` |
| Hobby photo cards and captions | `data/hobbies.ts` |
| Hero line and spec sheet | `components/Hero.tsx` |
| About chapters (sticky scroll story) | `components/Story.tsx` |
| Email and social links | `components/Contact.tsx` |
| "Open to ... roles" season logic | `lib/season.ts` |
| Resume | overwrite `public/Nicole_Wang_Resume.pdf` |

### Projects

Each entry in `data/projects.ts` has: `slug` (URL key, so `kali` lives at `/work/kali`), `title`, `kind`, `role`, `year`, `outcome` (one line for the index row), `summary`, `problem`, `built` (exactly 4 bullets), optional `stats`, `results`, `tools`, `links`, `award`, and `visuals` (the first image is the cover and hover preview). Optional `features`, `deepDive`, `stackNote` and `team` add sections to the case study. Array order is the index order.

Search the repo for `TODO` to find content that still needs an answer.

## Design tokens

All colors, radii, dash patterns, spacing and type sizes are CSS variables at the top of `app/globals.css`, exposed to Tailwind via `@theme`. `lib/tokens.ts` mirrors the colors for the icon and Open Graph image routes, which can't read CSS variables. Keep the two in sync.

| Token | Job |
|-------|-----|
| `paper` | Base background |
| `ink`, `ink-muted` | Text |
| `rose` / `rose-ink` | Primary accent: fills / text-safe version |
| `sage`, `moss` | Supporting: dashes and dots / labels and illustration strokes |
| `wash`, `blush`, `butter`, `mint` | Small-dose surfaces and tag tints |

Fonts: Instrument Serif (display), IBM Plex Sans (body), IBM Plex Mono (labels and numbers), loaded with `next/font`.

## Deployment

Push to GitHub and import the repo at vercel.com/new. No environment variables are needed. `metadataBase` in `app/layout.tsx` is set to https://nicoleswang.com so social previews resolve absolute image links.
