# Axel Lopez's portfolio

This Astro site presents my professional experience, education, and personal projects. It is built as static assets for Cloudflare Workers at [axellopez.dev](https://axellopez.dev).

## Local development

Use Node.js 24 and start the development server with these commands.

```sh
npm ci
npm run dev
```

Check the project and preview the production build locally with Wrangler.

```sh
npm run check
npm run build
npm run preview
```

## Editing content

Update the profile, experience, education, and links in `src/data/portfolio.ts`. Each entry in `personalProjects` takes a `title`, a `description`, and an optional `url`. The first entry makes the Personal Projects section and its navigation link visible.

The site uses an optimized portrait from `src/assets/axel-lopez.webp`.

## Deployment

In Cloudflare **Workers & Pages**, choose **Create application** and import `lopezac/axellopez-dev` from GitHub. Select the Cloudflare account that owns `axellopez.dev` and use these Workers Builds settings.

| Setting | Value |
| --- | --- |
| Worker name | `axellopez-dev` |
| Production branch | `main` |
| Root directory | `/` |
| Build command | `npm run check && npm run build` |
| Deploy command | `npx wrangler deploy` |

Cloudflare deploys updates pushed to `main`. Wrangler serves the build from `dist/` and declares the custom domain. The deploy identity needs permission to attach `axellopez.dev` to the Worker on the first deploy. An authenticated Wrangler session can also deploy with `npm run deploy`.
