# Spec: Update Landing Page

## Overview

Replace all placeholder/lorem ipsum content across every homepage section with real portfolio content for Hasan Rifat. This includes updating the Hero, About Me, Skills, Work/Projects, Contact, Footer, and SEO meta — removing all fake testimonials, placeholder text, and the "I work 13-14 hours every day" line. The goal is to transform the portfolio from a development scaffold into a polished, production-ready personal site.

## Depends on

No previous steps required — this is the first step.

## Routes

No new routes.

## Templates

No new templates.

## Files to change

- `client/components/Home/Hero.tsx` — Replace greeting, title, description, buttons, and social links
- `client/components/Home/AboutMe.tsx` — Replace bio paragraphs, remove "13-14 hours" line, update info array
- `client/components/Home/Skills.tsx` — Update skill lists, progress percentages, add Postman and Requestly imports (if icons exist), remove Firebase from backend, add Firebase to database
- `client/components/Home/Work.tsx` — Replace entire `works` array with 6 real projects, remove all commented-out projects, remove unused image imports
- `client/components/Home/Contact.tsx` — Add availability line, keep existing contact info
- `client/components/shared/Footer.tsx` — Implement footer with copyright text
- `client/app/layout.tsx` — Add SEO metadata (`<title>` and `<meta name="description">`)
- `client/app/page.tsx` — Import and render Footer component

## Files to create

None.

## New dependencies

No new dependencies. `react-icons` already provides icons for GitHub (`FaGithub`), LinkedIn (`FaLinkedinIn`), Upwork (`SiUpwork`), Fiverr (`SiFiverr`). If Upwork/Fiverr icons are unavailable, fall back to `FaExternalLinkAlt` or generic link icons.

## Rules for implementation

- Do not break existing component structure or layout
- Keep all existing animations, styles, and Tailwind classes
- Only replace text content, links, and data arrays
- Use existing Tailwind custom colors (`primary`, `secondary`, `accent`, `success`) — no arbitrary hex
- All page components must keep `"use client"` directive
- Preserve the `"use client"` directive in `layout.tsx`
- Keep image imports that are still referenced; remove only orphaned imports
- Social links in Hero: replace Twitter/Facebook with GitHub/Upwork/Fiverr (keep LinkedIn)
- Skills: reorganize Firebase from backend to database category; add Postman to tools
- Work.tsx: keep the `dynamic()` wrapper with `ssr: false`
- Footer must be imported in `page.tsx` after `<Contact />`

## Definition of done

- [ ] Hero shows "Hi, I'm Hasan Rifat" with correct subheadline and description
- [ ] Hero has two buttons: "View My Work" and "Hire Me"
- [ ] Hero social links point to GitHub, LinkedIn, Upwork, Fiverr
- [ ] About section displays the three-paragraph bio text
- [ ] "I work 13-14 hours every day" line is removed
- [ ] Skills section shows all 4 categories with correct items and percentages
- [ ] Work section shows exactly 6 projects with correct titles, tech, descriptions, and live URLs
- [ ] Contact section shows email, phone, location, and availability
- [ ] Footer renders "© 2026 Hasan Rifat. Designed & Built by me."
- [ ] Layout `<title>` tag reads "Hasan Rifat — Full Stack MERN & Next.js Developer"
- [ ] Layout `<meta name="description">` contains the specified SEO text
- [ ] No lorem ipsum, placeholder text, or fake testimonials remain
- [ ] `yarn build` completes without errors
- [ ] `yarn lint` passes without new errors
