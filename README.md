# JCITech Platform website

Redesign of [jcitechplatform.com](https://jcitechplatform.com/). React 19, Vite, TypeScript, Tailwind CSS v4, shadcn/ui-style components, Lucide and Framer Motion.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

## Project structure

```
src/
  content/site.ts      All copy, services and contact details (edit content here)
  components/
    ui/                shadcn-style primitives (Button, Input, Label)
    layout/            Header, Footer, Layout
    home/              Hero, HeroDiagram, homepage sections
    ContactForm.tsx    Validated contact form
  lib/                 utils (cn) and contact validation/submission
  pages/               Route components (Home, About, Services, ServiceDetail, Contact)
  index.css            Tailwind v4 design tokens (@theme)
```

Design tokens (colours, fonts, radii) live in `@theme` in `src/index.css`.

## Placeholders to replace

The live site renders with JavaScript, so only its metadata could be read. Nothing below was confirmed with the company:

- **Services** (`src/content/site.ts`): derived from the site's SEO keywords; descriptions are drafts.
- **Qualities and "why us"**: drafted from the site's "scalable, secure and intelligent" description.
- **About page copy**: generic placeholder text. No founding year, team or achievements are claimed.
- **Contact details**: `info@jcitechplatform.com` is a guess; phone, address and social links are empty and hidden until filled in.
- **Brand**: the logo is a simple placeholder (`public/favicon.svg`); add the real logo and brand colours.
- **Open Graph image**: add a 1200x630 image and an `og:image` tag in `index.html`.
- **Projects/portfolio**: intentionally omitted until real projects are supplied.

## Connecting the contact form

The form validates on the client and posts JSON `{ name, email, company, message }` to `VITE_CONTACT_ENDPOINT`. No endpoint is set, so the form shows an honest "not connected" message instead of faking success.

1. Create an endpoint (Formspree, a serverless function, or your own API).
2. Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT`.
3. Set the same variable in your hosting provider's environment settings.

## Deployment

The build output is static (`dist/`). It is a single-page app, so unknown paths must fall back to `index.html`; `public/_redirects` (Netlify/Cloudflare Pages) and `vercel.json` (Vercel) are included.

- **Netlify / Cloudflare Pages / Vercel:** import the repo, build command `npm run build`, output directory `dist`.
- **Other hosts:** upload `dist/` and configure an `index.html` fallback.
# jcitech
