# 925 Poetica — website

Static site built with [Astro](https://astro.build), with content edited in [Sveltia CMS](https://github.com/sveltia/sveltia-cms). Design rules: `../monochrome_living_archive/DESIGN.md`.

## Run

```
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
```

## Where content lives

| What | File(s) |
|---|---|
| Projects (home grid + detail pages) | `src/content/projects/*.md` (`order` sets grid position) |
| Research entries | `src/content/research/*.md` (body text → own page; empty → links out to DOI/URL) |
| About, Let's Connect, site info | `src/data/*.json` |
| Privacy / Cookies | `src/content/pages/*.md` |
| Uploaded images | `public/uploads/` |

## Editing with the CMS

- **Locally:** `npm run dev`, open http://localhost:4321/admin/index.html in Chrome or Edge, click
  "Work with Local Repository" and pick this `web` folder. Edits are saved straight to the files above.
- **Online:** push this folder to a GitHub repo, set `repo:` in `public/admin/config.yml`, and deploy
  Pushes to main deploy to Rumahweb via `.github/workflows/deploy.yml` (FTP account rooted at public_html).
  Editors sign in with a GitHub access token
  at `/admin/`; every save is a commit, which triggers a redeploy.
