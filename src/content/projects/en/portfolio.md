---
name: "This portfolio"
year: "2026"
type: "personal"
kind: "fullstack"
role: "Author"
summary: "Open-source, bilingual Astro site that scores 100 in all four Lighthouse categories, passes axe-core with zero violations and is covered by 120+ unit tests."
skills: ["TypeScript", "Astro", "Preact", "Zod", "Vitest", "Vercel"]
repo: "https://github.com/janzsh/portfolio"
live: "https://janzsh.com/"
order: 4
---
**Problem.** A portfolio is the first piece of code a hiring team sees, so it should be held to production standards rather than look like a template.

**Approach.** Static HTML by default, with Preact islands only where interactivity needs them. All content lives in typed collections validated by Zod at build time, so a broken date fails the build instead of the page. The contact endpoint is a small hexagonal service: a `Mailer` port with a Resend adapter, a honeypot, rate limiting and escaped emails, all unit-tested without touching the network.

**Result.** Lighthouse 100 · 100 · 100 · 100 on mobile, CLS 0, and an axe-core plus Lighthouse audit that runs in CI on every pull request. Content changes are one JSON or Markdown file away.
