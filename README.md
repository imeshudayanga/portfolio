# Portfolio

Built with [Astro](https://astro.build). Everything you edit lives in two places:

- `src/data/site.ts`: name, roles, socials, about, services, skills, projects, education, contact
- `src/content/blog/*.md`: blog posts (one markdown file per post)

Photo, CV and project images go in `public/` (`public/photo.jpg`, `public/cv.pdf`, `public/projects/`).

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## Deploy for free (Netlify)

1. Push this repo to GitHub.
2. On netlify.com choose **Add new site → Import from Git** and pick the repo.
   The build settings come from `netlify.toml`, so just click Deploy.
3. You get a free address like `your-name.netlify.app`. Change the name under
   **Site configuration → Change site name**.
4. Put that address in `astro.config.mjs` (`site: '...'`), commit and push.

Cloudflare Pages works the same way: build command `npm run build`, output directory `dist`.
Every `git push` redeploys the site automatically.
