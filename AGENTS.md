# AGENTS.md

Project overview and architecture guide for AI agents working on this codebase.

## Project Overview

Single-page marketing and recruitment website for **IMRA Conseils**, a consulting firm in Hardricourt (78) specializing in social, fiscal, and commercial management advisory. Built with TanStack Start on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + inline styles |
| Forms | Netlify Forms |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
public/
  recruitment-form.html   # Static Netlify Forms skeleton — do NOT remove
src/
  routes/
    __root.tsx            # Root layout: sets <html lang="fr">, meta title, imports styles.css
    index.tsx             # Main page: all sections (hero, services, about, recruitment form)
  data/
    products.ts           # Unused — leftover from original template, safe to delete
  styles.css              # Tailwind CSS 4 import + base resets
  router.tsx              # TanStack Router setup
netlify.toml              # Build config: vite build, publish dist/client
```

## Key Architecture Decisions

### Single-page layout
All content lives in `src/routes/index.tsx` as one component with anchor-based navigation. There are no sub-routes.

### Netlify Forms
The recruitment form uses Netlify Forms via AJAX (`fetch` + `application/x-www-form-urlencoded`). Form name: `recrutement`.

- `public/recruitment-form.html` is the **static skeleton** Netlify scans at build time to register the form. Every field in the React form must also appear here.
- The React form posts to `/recruitment-form.html` (the static file path), not `/`.
- Honeypot field `bot-field` is included for spam protection.

### Styling
Inline styles (JavaScript objects) are used for precise corporate branding (blue `#1a3a6b`, amber `#f59e0b`). Tailwind is still imported for future use.

### Responsive design
`hidden-mobile` / `show-mobile` CSS classes injected via a `<style>` tag toggle desktop nav vs. mobile burger menu.

## Coding Conventions

- TypeScript strict mode, `@/` alias for `src/`
- No external UI library — plain React + inline styles
- Form state managed with `useState`

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
netlify dev      # Start with Netlify feature emulation (port 8888)
npm run build    # Production build
```

## Environment Variables

None required.
