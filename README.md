# Shusank Chaudhary — Portfolio

A personal portfolio site built with React, TypeScript, Tailwind CSS and Vite.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production files are output to `dist/`, ready to deploy to Vercel,
Netlify, GitHub Pages, or any static host.

## Features

- **Light / dark mode** — toggle in the top-right of the nav. Preference is
  saved to `localStorage` and respects the visitor's OS setting on first
  visit. Implemented in `src/context/ThemeContext.tsx` using Tailwind's
  `class` dark-mode strategy.
- **Animation** — powered by [Framer Motion](https://www.framer.com/motion/):
  a staggered entrance on the hero (including the MERN stack layers),
  scroll-triggered reveals on Projects and Contact, and hover/tap
  micro-interactions on buttons and cards.
- **Auto-scrolling skills marquee** — the Skills section shows a
  continuously scrolling, centered strip of skill chips (pure CSS
  animation, pauses on hover). Edit the list in `src/data.ts`.

## Where to edit things

- `src/data.ts` — all your content lives here: projects, skills, and
  contact links. Update the `contact` object with your real GitHub,
  LinkedIn, and email.
- `src/components/Hero.tsx` — the download-CV button points to
  `/Shusank_Chaudhary_CV.pdf`. Drop your CV file into `public/` with that
  exact name (or change the path).
- `src/components/Projects.tsx` / `src/data.ts` — add a project by adding
  another object to the `projects` array; add a screenshot by putting it
  in `public/` and rendering an `<img>` if you want thumbnails.
- `tailwind.config.js` — the color palette (charcoal base, amber accent,
  sage secondary) and font families.

## Structure

```
src/
  components/
    Nav.tsx
    ThemeToggle.tsx
    Hero.tsx
    Projects.tsx
    Skills.tsx
    Contact.tsx
    Footer.tsx
  context/
    ThemeContext.tsx   # light/dark mode state + persistence
  data.ts              # content: projects, skills, contact links
  App.tsx
  main.tsx
  index.css
```
