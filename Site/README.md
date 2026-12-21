# Aimo Docs

The documentation site for [Aimo](https://getaimo.app), built with [Fumadocs](https://fumadocs.dev) on Next.js and exported as a fully static site.

- Content: `content/docs/**/*.mdx` (sidebar order and icons live in each folder's `meta.json`)
- Design: `src/app/global.css` (brand colors), `src/app/(home)/page.tsx` (home page), `src/components/icons.tsx`
- Search: built at build time and run in the browser (no server needed)

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Deploy to Cloudflare Pages (docs.getaimo.app)

**Git-connected (recommended):** Workers & Pages → Create → Pages → connect the repo, then

| Setting | Value |
| --- | --- |
| Root directory | `Documentation (Site)` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node version | 22 (set by `.node-version`) |

Then add the custom domain `docs.getaimo.app` under the project's Custom domains tab.

**Direct upload from your machine:**

```bash
npx wrangler login
npm run deploy   # builds, then uploads out/ to the "aimo-docs" Pages project
```

`public/_headers` sets security headers and long-lived caching for hashed assets.
