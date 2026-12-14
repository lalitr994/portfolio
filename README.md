# Lalit Rajput · portfolio

Personal portfolio for Lead / Staff AI Engineer roles. Astro static site with one serverless function for the AI twin.

## What's inside

- `src/pages/index.astro`: the whole page (theme picker, neural globe, impact tiles, work, apps, lab, AI twin, timeline, contact).
- `public/anim/*.html`: six hand-coded SVG explainer animations, embedded with `?embed`. Each one also works as a standalone page.
- `src/pages/api/chat.ts`: the "Ask my AI twin" endpoint. Calls Llama 3.3 70B on Groq, grounded in a fixed profile. If the key is missing or Groq fails, the page falls back to prewritten answers.
- `public/Lalit_Rajput_Resume.pdf`: resume download.

## Run locally

```bash
npm install
cp .env.example .env   # add GROQ_API_KEY to try the live twin
npm run dev            # http://localhost:4321
```

## Deploy (Vercel, free)

1. Push this folder to GitHub.
2. On vercel.com: Add New → Project → import the repo. The framework is detected as Astro.
3. Settings → Environment Variables: add `GROQ_API_KEY` (free key from console.groq.com).
4. Deploy. Every later `git push` redeploys automatically.

## Default theme

Neural palette in Auto mode (follows the visitor's system light/dark). Visitors can switch palette and mode from the button next to "Hire me"; the choice is saved in their browser.
