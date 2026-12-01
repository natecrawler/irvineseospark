# Irvine SEO Spark

The official irvineseospark.com website. Built with Astro, deployed on Netlify, fully editable via Claude Code prompts.

## Quick start

```sh
npm install
npm run dev        # local dev server at http://localhost:4321
npm run build      # production build to ./dist
npm run preview    # preview the production build locally
```

## Project layout

```
src/
  components/       Reusable Astro components (Header, Footer, Button)
  layouts/          Page layout with shared header, footer, SEO meta
  pages/            Each .astro file is a route
    services/       /services hub + /services/seo + /services/paid-search
  styles/global.css Tailwind theme + design tokens
public/             Static assets served at the root
astro.config.mjs    Astro config (sitemap + Tailwind)
netlify.toml        Netlify build + headers + legacy WP redirects
```

## Editing

The whole site is plain Astro + Tailwind. Tell Claude Code what to change in natural language and it'll make the edit.

Common edits:

- **Client results:** edit `src/data/results.ts`. The home page and both service pages read from it.
- **Testimonials:** add real client quotes to `src/data/testimonials.ts`. The home page section appears automatically once the list is not empty.
- **Change contact info:** search-and-replace in `src/components/Footer.astro`, `src/pages/contact.astro`, and the JSON-LD block in `src/layouts/Layout.astro`.
- **Add a service detail page:** create `src/pages/services/<slug>.astro` (copy from `seo.astro`), then add a card to `src/pages/services/index.astro` and a link to the Header submenu.
- **Tune brand colors / fonts:** edit `src/styles/global.css` design tokens at the top.

## Deployment

Push to `main` → Netlify auto-builds → live.

## Contact form

The contact form uses Netlify Forms (no backend code needed). Submissions appear in the Netlify dashboard under **Forms**. Configure email notifications there.
