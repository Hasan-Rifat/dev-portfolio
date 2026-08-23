# AGENTS.md

## Stack

- Next.js 16 (App Router, `experimental.appDir` still set in `next.config.js`)
- TypeScript 5.0, Tailwind CSS 3, Redux Toolkit, GSAP, next-themes
- Package manager: **Yarn v1 classic** (yarn.lock present)
- No test framework, no CI pipelines

## Commands

- `yarn dev` — dev server
- `yarn build` — production build
- `yarn lint` — ESLint (flat config `eslint.config.mjs` with `next/core-web-vitals`)
- No test or typecheck scripts; run `npx tsc --noEmit` manually if needed

## Architecture

- **App Router** in `app/` — all routes use `"use client"`
- Homepage sections live in `components/Home/` (Hero, AboutMe, Services, Skills, Work, Contact)
- Shared components in `components/shared/` (Nav, Footer, Model, Curser)
- Project detail page: `app/projects/[id]/page.tsx`
- API route example: `app/api/hello/route.ts`
- Static images in `/images` directory (imported directly, not served from `/public`)
- Public assets in `/public` (only SVGs: next.svg, thirteen.svg, vercel.svg)

## Key Quirks

- **Dark mode** uses Tailwind `class` strategy via `next-themes`; default theme is `"dark"`
- Custom Tailwind theme colors: `primary` (#ee5f38), `secondary` (#000248), `accent` (#181a1d), `success` (#212428) — use these, not arbitrary hex values
- Custom responsive breakpoints override defaults: `xs: 480px, sm: 640px, md: 768px, lg: 1024px, xl: 1230px, 2xl: 1440px, 3xl: 1920px`
- Font is **Poppins** (set in tailwind.config.js and globals.css)
- Path alias `@/*` maps to project root
- `react/no-unescaped-entities` is disabled in ESLint
- Two ESLint configs exist (`.eslintrc.json` and `eslint.config.mjs`); flat config takes precedence with newer ESLint
- `next.config.js` still sets `experimental.appDir: true` even though App Router is stable in Next.js 13+

## Adding Pages/Sections

- New homepage section: add component to `components/Home/`, import in `app/page.tsx`
- New route: create directory under `app/` with `page.tsx`
- All page components must have `"use client"` directive
- Import images from `/images` as ES modules (e.g., `import img from "@/images/foo.png"`)
