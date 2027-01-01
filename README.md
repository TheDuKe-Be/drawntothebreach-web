# Drawn to the Breach

Static Astro site deployed from GitHub with Cloudflare Workers Static Assets.

## Run locally

Use Node.js 24 LTS.

```sh
npm ci --include=dev
npm run dev -- --background
```

## Publish an article

Add one Markdown file to `src/content/blog/`. Its filename becomes the article slug. Include a title, description, publication date, series and at least one source. Use `episode`, `explainer` or `weekly` for the series. The episode article is a working example.

Save a cover in `public/images/` and include its path and alt text. An illustration from the same episode can serve as its cover. Use a new illustration for a roundup unless an existing image is directly relevant to the story. Add a YouTube URL when the video is available.

Open a pull request, check the Cloudflare preview and merge when approved. A merge to `main` deploys the site. Keep unpublished material out of public branches and preview URLs.

```sh
npm audit --include=dev --audit-level=low
npm run build
```
