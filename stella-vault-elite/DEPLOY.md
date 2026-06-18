# Deploying outside Lovable

This project builds a static client bundle for external hosts. Vercel/Netlify
must publish `dist/client` and use a history fallback so routes like
`/products`, `/checkout`, and `/product/...` load `index.html` instead of
returning `404: NOT_FOUND`.

`vite.config.ts` keeps Nitro disabled on external hosts unless you explicitly
set `NITRO_PRESET`. For Vercel/Netlify, use the included static-host configs.

| Host        | Build command | Publish/output directory | Routing fallback |
| ----------- | ------------- | ------------------------ | ---------------- |
| Vercel      | `npm run build` | `dist/client` | `vercel.json` rewrites to `/index.html` |
| Netlify     | `npm run build` | `dist/client` | `netlify.toml` redirects to `/index.html` |
| Other static hosts | `npm run build` | `dist/client` | route all paths to `/index.html` |

## Vercel

1. Import the Git repo.
2. Framework Preset: **Other** (a `vercel.json` is included).
3. Build Command: `npm run build`.
4. Output Directory: `dist/client`.
5. Install Command: `npm install`.
6. Node.js Version: `22.x`.
7. Deploy.

## Netlify

1. Import the Git repo (a `netlify.toml` is included).
2. Build Command: `npm run build`.
3. Publish Directory: `dist/client`.
4. Node.js Version: `22.x`.
5. Deploy.

## Other hosts

Run `npm run build`, publish `dist/client`, and configure a single-page-app
fallback from all paths to `/index.html`.

## Optional SSR hosts

Only set `NITRO_PRESET` if you intentionally want an SSR/server deployment.
For a normal Vercel or Netlify import, leave `NITRO_PRESET` unset.
