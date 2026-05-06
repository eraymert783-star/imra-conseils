# IMRA Conseils

Professional website for **IMRA Conseils**, a business consulting firm based in Hardricourt (78) specializing in social, fiscal, and commercial management advisory services.

## Features

- Sticky navigation with smooth-scroll anchor links
- "Rejoindre l'équipe" / "Stages / Alternance" CTA in nav and hero section
- Services presentation (social, fiscal, commercial consulting)
- About section with firm values
- Recruitment section with an enforced single-channel application policy
- Netlify Forms-powered application form (stage / alternance)
- Fully responsive layout (mobile + desktop)

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + inline styles |
| Forms | Netlify Forms |
| Deployment | Netlify |

## Local Development

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:3000` (or port 8888 via `netlify dev` for full Netlify feature emulation).

> **Note:** Netlify Forms submissions do not work in local development. Deploy to Netlify to test form submissions.

## Environment Variables

No environment variables are required for this project.
