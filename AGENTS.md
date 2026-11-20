# AGENTS.md

Guidance for AI coding agents working on this repository.

## Project Overview

A highly interactive, visually impressive developer portfolio built with SvelteKit. It must feel like an _experience_, not a static "about me" page: immersive, animated, engineered, memorable, production-grade.

### Showcase goals

Frontend engineering skill, interaction design, performance optimization, creative thinking, Svelte mastery.

## About the Developer (read this first)

- Knows HTML, CSS, JavaScript and React (React Router, multi-page apps). **New to Svelte/SvelteKit.**
- When introducing a Svelte/SvelteKit concept, explain it with a React analogy and show the idiomatic Svelte way.
- Prefer direct answers and working code over Socratic questioning.
- Scope is fixed: implement everything in this document. Do not propose cutting required features. Prioritize low-risk, well-executed approaches over ambitious, fragile ones.

## Tech Stack

| Concern              | Choice                                                                                                                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework            | SvelteKit (scaffolded with `npx sv create`, **SvelteKit minimal** template)                                                                                                                       |
| Language             | JavaScript with JSDoc type comments (no TypeScript)                                                                                                                                               |
| Svelte syntax        | **Svelte 5 (runes)**. Use `$state`, `$derived`, `$effect`, `$props`, and `onclick`-style event attributes. Do **not** use legacy syntax (`export let`, `$:`, `on:click`, `createEventDispatcher`) |
| Styling              | TailwindCSS + `@tailwindcss/typography` plugin; component-scoped `<style>` where it helps                                                                                                         |
| Formatting / linting | Prettier, ESLint                                                                                                                                                                                  |
| Animation            | Native Svelte transitions/motion first (`svelte/transition`, `svelte/motion`, `svelte/animate`); GSAP or Motion One only if clearly needed                                                        |
| Deployment           | Vercel, Netlify or Cloudflare Pages (**TBD**; install the matching `@sveltejs/adapter-*` once chosen)                                                                                             |

Deliberately **not** installed: Vitest, Playwright, Drizzle, better-auth, mdsvex, Paraglide, Storybook, MCP.

## Commands

```bash
npm install        # install dependencies
npm run dev        # start dev server
npm run build      # production build
npm run preview    # preview the production build
npm run check      # svelte-check (types/a11y diagnostics)
npm run lint       # eslint + prettier check
npm run format     # prettier --write
```

Before considering any task done: `npm run check`, `npm run lint`, and `npm run build` must pass with **zero warnings or errors** (including browser console).

## Project Structure

```
src/
  routes/
    +layout.svelte        # shell: nav, theme, page transitions, skip link
    +page.svelte          # landing page (hero + sections)
    projects/             # optional: project detail routes
      [slug]/+page.svelte
    contact/              # optional: dedicated contact route
  lib/
    components/           # reusable UI components (Button, Card, Modal, ...)
    data/                 # projects.js, skills.js (typed with JSDoc)
    stores/               # shared state (theme, reduced-motion, ...) as .svelte.js
    actions/              # reusable Svelte actions/attachments (reveal, tilt, ...)
    utils/                # helpers (sanitize, validate, ...)
static/                   # resume PDF, favicons, optimized images
```

File-based routing: a folder under `src/routes/` with a `+page.svelte` becomes a route (the equivalent of declaring `<Route>`s in React Router).

## Required Features (acceptance checklist)

### 1. SvelteKit implementation

- [ ] Component composition, reactive state handling, proper routing, clean architecture
- [ ] Bonus: SSR, static generation, progressive enhancement

### 2. Hero section

- [ ] Strong visual identity, smooth entrance animations, responsive layout, clear CTA
- [ ] Includes: name/title, short intro, social/contact links, resume download CTA
- [ ] Bonus: animated background, particles, 3D, cursor interactions, shaders

### 3. Projects showcase

- [ ] Data-driven (rendered from `src/lib/data/projects.js`)
- [ ] Each project: title, description, technologies, screenshots/video, live demo link, GitHub repo
- [ ] Hover effects, animated transitions, responsive layout
- [ ] Bonus: filtering, category tabs, cinematic transitions, expandable modals

### 4. Animations and transitions

- [ ] Smooth page transitions, staggered reveals, consistent motion, performant animations
- [ ] Avoid laggy animation, excessive motion, janky scroll effects
- [ ] Animate `transform` and `opacity` only; avoid animating layout properties

### 5. Responsive and adaptive design

- [ ] Desktop, tablet, mobile
- [ ] Adaptive layouts, responsive typography, touch-friendly interactions, accessible navigation

### 6. Performance

- [ ] Strong Lighthouse performance score
- [ ] Optimized assets, lazy loading, bundle optimization
- [ ] Bonus: image optimization, route-level code splitting, reduced-motion support

### 7. Accessibility (required)

- [ ] Full keyboard navigation and visible focus states
- [ ] Semantic HTML, alt text where needed, readable contrast
- [ ] Bonus: screen reader enhancements, skip-navigation link, motion accessibility controls

### 8. Contact section

- [ ] Functional contact form **or** mail integration
- [ ] Optional: animated form interactions, validation feedback, email sending, scheduling link

### 9. Theme support

- [ ] Dark mode **or** dynamic theming
- [ ] Bonus: persistence, custom accent colors, animated theme switching

### 10. Creative feature (at least ONE)

Chosen direction: **low-risk, simple, executed exceptionally well.** Pick one of:

- Interactive terminal / command palette (Interactive Experience, Developer Tools Experience)
- Animated timeline (Cinematic Storytelling)

Other allowed categories (higher risk, deferred): 3D/WebGL, AI integration.

- [ ] Final choice: **TBD**

## Technical Requirements

- Clean component structure and reusable UI components
- Modular styling approach (Tailwind utilities + scoped styles)
- Proper state management (runes; shared state in `.svelte.js` modules)
- **No console warnings or errors**
- Deployed to Vercel, Netlify, Cloudflare Pages, or similar

## Security and Stability

- Sanitize and validate all user input (contact form: trim, length limits, email format, escape output)
- Secure external integrations; never expose secrets (use `$env/static/private` / server-only code, never commit `.env`)
- No broken links (verify every demo, repo, social and resume link)
- Handle loading and error states properly (form submit, async data, missing images)

## UI/UX Expectations

The portfolio should feel premium, polished, intentional, smooth and modern.

- Consistent spacing scale, clear typography hierarchy, strong visual rhythm
- Meaningful interactions, clean navigation
- **Avoid:** template-looking layouts, clutter, inconsistent animation, copied designs

## Code Conventions

- Svelte 5 runes only; one component per file, PascalCase filenames in `src/lib/components/`
- Props via `$props()`; document with JSDoc
- Keep logic in `<script>`, markup in the template, styles in `<style>` or Tailwind classes
- Respect `prefers-reduced-motion` in every animation
- Use semantic elements (`<nav>`, `<main>`, `<section>`, `<button>`, `<a>`); never click handlers on non-interactive `div`s
- Lazy-load below-the-fold images (`loading="lazy"`, explicit `width`/`height`)
- Keep dependencies minimal; justify any new package

## Grading Criteria

Svelte/SvelteKit implementation quality, UI/UX polish, animation smoothness, creativity, responsiveness, performance optimization, accessibility, code structure, interaction quality, originality.

**Evaluation focus:** frontend creativity, interaction engineering, animation quality, performance, Svelte mastery, UI/UX thinking, originality, engineering polish.

## Submission

- [ ] GitHub repository
- [ ] Live deployed URL
- [ ] README containing:
  - Setup instructions
  - Architecture explanation
  - Animation decisions
  - Performance optimization techniques
  - Accessibility considerations
  - Trade-offs made
- [ ] Submit via the form above before **11:59 AM, 15 May 2026**

## Definition of Done

A change is done when it works at mobile, tablet and desktop widths, is keyboard-navigable, respects reduced motion, passes `check`, `lint` and `build` with no warnings, and is reflected in the README where relevant.
