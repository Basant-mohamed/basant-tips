# Basant's Tips

The website for Basant's Tips courses, workshops and programming tips. Built with Next.js 16 (App Router), Tailwind CSS 4 and next-intl. Arabic (`/ar`, right to left) is the default language, and English is at `/en`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill it in:

- `NEXT_PUBLIC_SITE_URL`: the live domain, used for canonical links, the sitemap and share images.
- `BREVO_API_KEY`, `BREVO_LIST_ID`: newsletter and workshop signups go to this Brevo list.
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`: contact form messages are emailed here.

Without these keys the forms only log to the console in development, and show an error in production.

## Where things live

| What | Where |
|---|---|
| Arabic and English UI text | `messages/ar.json`, `messages/en.json` |
| Courses | `src/content/courses.ts` |
| Tips articles | `src/content/tips/<slug>.ar.md` and `<slug>.en.md` |
| Brand images | `public/brand/` |
| Colors and fonts | `src/app/globals.css` |
| Pages | `src/app/[locale]/…` |
| SEO: sitemap and robots | `src/app/sitemap.ts`, `src/app/robots.ts` |

### Add a tip

Create `src/content/tips/my-tip.ar.md` (and `my-tip.en.md` for English):

```md
---
title: "Title"
description: "One or two sentences for Google and share cards."
date: "2026-12-20"
pillar: "front-end"   # front-end | code-quality | career
---

Article text in Markdown.
```

It shows up on the Tips page, the home page and in the sitemap automatically.

### Add a course

Add an entry to `src/content/courses.ts`. Set `featured: true` to show it on the home page.

## Deploy

Deploy on Vercel: import the GitHub repo, add the environment variables above, and connect the domain.
