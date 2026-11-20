# Developer Portfolio

An immersive, interactive developer portfolio built with **SvelteKit 5**, **Tailwind CSS 4**, and modern web standards. Features an interactive terminal emulator, smooth scroll-based animations, dark/light theming, and production-grade accessibility.

![Portfolio Preview](static/images/project-placeholder.svg)

## ✨ Features

- **Interactive Terminal** — explore the portfolio via a command-line interface
- **Particle Background** — animated canvas particles with connection lines
- **Dark/Light Theme** — persistent toggle with system preference detection
- **Scroll Reveal Animations** — staggered fade-in on scroll with Intersection Observer
- **3D Tilt Effects** — subtle perspective tilt on project cards
- **Category Filtering** — filter projects by tech category
- **Contact Form** — client-side validated with sanitized inputs
- **Responsive Design** — mobile-first, works on all screen sizes
- **Skip Navigation** — accessibility-first skip link
- **Reduced Motion** — all animations respect `prefers-reduced-motion`

## 🚀 Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Type/accessibility check
npm run check

# Lint
npm run lint

# Auto-format
npm run format
```

## 🏗️ Architecture

```
src/
├── routes/
│   ├── +layout.svelte       # App shell: nav, theme init, skip link, footer
│   └── +page.svelte         # Landing page composing all sections
├── lib/
│   ├── components/           # UI components (Svelte 5 runes)
│   │   ├── Hero.svelte       # Animated hero with particles
│   │   ├── Navbar.svelte     # Responsive navigation + theme toggle
│   │   ├── ProjectCard.svelte # Individual project card with tilt
│   │   ├── ProjectsGrid.svelte # Filterable project gallery
│   │   ├── Skills.svelte     # Animated skill bars
│   │   ├── Terminal.svelte   # Interactive CLI emulator
│   │   ├── Contact.svelte    # Validated contact form
│   │   ├── Footer.svelte     # Site footer
│   │   └── ParticleBackground.svelte # Canvas particle animation
│   ├── data/
│   │   ├── projects.js       # Project entries (JSDoc-typed)
│   │   └── skills.js         # Skills entries (JSDoc-typed)
│   ├── stores/
│   │   ├── theme.svelte.js   # Dark/light theme state + persistence
│   │   └── motion.svelte.js  # Reduced-motion media query state
│   ├── actions/
│   │   ├── reveal.js         # Scroll-reveal Intersection Observer action
│   │   └── tilt.js           # 3D mouse-tilt action
│   └── utils/
│       └── index.js          # Sanitisation, validation helpers
└── app.css                   # Tailwind imports + CSS custom properties
```

### Key Design Decisions

**Svelte 5 Runes** — All components use the new runes API (`$state`, `$derived`, `$effect`, `$props`). No legacy `export let`, `$:`, or `on:click` syntax.

**Svelte Actions for DOM Effects** — The `reveal` and `tilt` actions encapsulate Intersection Observer and mouse-tracking logic, keeping components declarative. In React, these would be custom hooks with refs.

**Reactive `.svelte.js` Modules** — Shared state (theme, reduced motion) lives in `.svelte.js` files using `$state` at module scope. No context providers or prop drilling needed — any component that imports the module gets reactive access.

**CSS Custom Properties for Theming** — Theme colours are defined as CSS custom properties and toggled via a `data-theme` attribute on `<html>`. Tailwind's `@theme` directive maps them to utilities.

## 🎬 Animation Decisions

| Animation      | Technique                                          | Why                                            |
| -------------- | -------------------------------------------------- | ---------------------------------------------- |
| Hero entrance  | `svelte/transition` fly + fade                     | Native Svelte transitions; no extra library    |
| Scroll reveals | Intersection Observer action                       | Performant, no scroll listener; lazy by design |
| Card tilt      | CSS `transform: perspective() rotateX() rotateY()` | GPU-accelerated; only animates `transform`     |
| Particles      | Canvas 2D + `requestAnimationFrame`                | Avoids DOM thrashing; smooth at 60fps          |
| Skill bars     | CSS `width` transition on scroll                   | Simple, performant with will-change            |
| Theme toggle   | CSS custom property swap                           | Instant; no FOUC                               |

**All animations** animate only `transform` and `opacity` (or use canvas), avoiding layout thrashing. Every animation checks `prefers-reduced-motion` and disables itself when the user prefers reduced motion.

## ⚡ Performance Optimisation

- **No heavy dependencies** — zero runtime JS libraries beyond Svelte itself
- **Image lazy loading** — all project images use `loading="lazy"` with explicit dimensions
- **Tailwind CSS 4** — zero-runtime CSS; purged automatically by Vite
- **Canvas particles** — offloaded from DOM to `<canvas>` for smooth animation
- **Route-level code splitting** — SvelteKit splits routes automatically via Vite
- **Font preconnect** — Google Fonts loaded with `preconnect` hints
- **Reduced motion** — skips expensive animations when the user opts out

## ♿ Accessibility

- **Skip navigation link** — visible on Tab, jumps to `#main-content`
- **Semantic HTML** — `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` throughout
- **Visible focus states** — custom `:focus-visible` outline on all interactive elements
- **ARIA attributes** — `aria-label`, `aria-expanded`, `aria-live`, `role="progressbar"`, `role="tablist"`, `role="log"` where appropriate
- **Form accessibility** — labels, `aria-invalid`, `aria-describedby` for error messages
- **Colour contrast** — text colours meet WCAG AA contrast ratios
- **Reduced motion** — respects `prefers-reduced-motion: reduce` for every animation
- **Alt text** — all images have descriptive `alt` attributes

## 🔧 Customisation

### Update your info

1. **Name/title**: edit `src/lib/components/Hero.svelte` and `src/routes/+page.svelte`
2. **Projects**: edit `src/lib/data/projects.js`
3. **Skills**: edit `src/lib/data/skills.js`
4. **Social links**: edit `Hero.svelte` and `Footer.svelte`
5. **Resume**: replace `static/resume.pdf`

### Theme colours

Edit the CSS custom properties in `src/app.css` under `:root` (dark) and `[data-theme='light']`.

## ⚖️ Trade-offs

| Decision              | Trade-off                                                                 |
| --------------------- | ------------------------------------------------------------------------- |
| Single-page layout    | Simpler navigation vs. individual project routes with deeper SEO          |
| Client-side form      | No server dependency vs. no actual email delivery (add an API or service) |
| Canvas particles      | Smooth animation vs. slightly higher CPU on low-end devices               |
| Google Fonts via CDN  | Easy setup vs. self-hosting would eliminate the external request          |
| JSDoc over TypeScript | Lower barrier / matches project spec vs. less strict type safety          |

## 📄 License

MIT
