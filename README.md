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

## Search launch

Verify the domain property in Google Search Console via DNS once the custom domain is live. Submit the production sitemap at `https://drawntothebreach.com/sitemap-index.xml`, then use URL Inspection for the homepage and the first article in each series. Link to the corresponding article from each published YouTube description.

Each article supplies its own title, description, cover and publication date. Set `seoTitle` only when a concise search title adds context. Set `updatedDate` after a substantive revision. The site generates canonical URLs, social share metadata and structured data from those fields. Cloudflare branch previews use noindex, and `public/_headers` applies noindex only to the production workers.dev fallback.

Social icons from [Font Awesome Free 7.3.1](https://fontawesome.com/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The original brand icon paths are used unchanged.

## Schedule a video release

Set the article's publication date and release time to match YouTube Studio. For example, 18:00 in Belgium on 2 January 2027 is `2027-01-02T18:00:00+01:00`. Use the correct offset for the season. Put the public teaser in the description field and add the cover there. Leave the video field empty until the full article and YouTube watch link are ready. The entry stays locked if the video field is missing, even after the proposed time.

Cloudflare checks the release time when a page is requested. Before release, the overview displays the teaser and date, and direct article links return 404. The article, overview links, RSS and sitemap become available at the same time. A merge can happen ahead of the release. After a schedule change in YouTube Studio, update the article time and redeploy.

For editorial review, use `npm run dev` and open `http://localhost:4321/episodes/` or `http://localhost:4321/but-why/`. The local Astro server lets you open scheduled articles and read their current Markdown before release.

Use `npm run build` followed by `npm run preview` to test the release rules locally. Cloudflare branch previews use the same release rules. The delay controls public website access. Treat embargoed media and source material as private because repository history and old preview deployments have their own visibility.
