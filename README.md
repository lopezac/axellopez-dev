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

Edit `src/data/portfolio.ts` to update the website and PDF together. Use `description` for the web version of each work example and `bullets` for the resume. Run `npm run resume` to refresh `public/resume.pdf` during development. The production build also regenerates it.

Adding the first entry to `personalProjects` enables Projects and its navigation link. Each project needs a `title`, `description`, `technologies`, `repository` URL and a short `resumeSummary`. Add a `demo` URL when available. The PDF shows up to three projects in descending `resumePriority` order (default 0), using list order for ties. Keep the title, summary and technologies short enough to fit one line. Generation fails if a line or the page overflows.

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
