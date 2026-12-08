# Claude editing guide

This is a static HTML/CSS/JavaScript website for PT. Krisna Dwi Mitra.

## Project rules

- Keep the site framework-free and deployable as plain static files.
- Preserve the existing Indonesian language and visual structure unless asked otherwise.
- Do not invent company details, distributor status, certifications, prices, or contact information.
- Keep `index.html`, `css/style.css`, `js/main.js`, `404.html`, `robots.txt`, `sitemap.xml`, and `.htaccess` consistent.
- The production domain is `krisnadwimitra.co.id`; preserve canonical, Open Graph, robots, sitemap, and asset URLs when editing.
- `images/hero.jpg` is optional and must not be required for rendering.
- The contact form currently opens the user's email application. Do not claim server-side form delivery unless a real backend is added.
- Use responsive, accessible HTML. Preserve labels, alt text, semantic headings, and keyboard navigation.
- Do not add trackers, analytics, secrets, API keys, or third-party form endpoints without approval.

## Editing

- Main content and navigation: `index.html`
- Colors and responsive layout: `css/style.css`
- Contact form behavior: `js/main.js`
- Deployment settings: `netlify.toml`

Run local validation only after installing or available local tooling. For this static site, use an HTTP server for visual review and inspect the result at its local URL.
