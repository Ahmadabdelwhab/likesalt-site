# LikeSalt

A small React website for [likesalt.net](https://likesalt.net), built with Vite.

## Local development

Use Node.js 26.14.0, the latest stable LTS release (see `.nvmrc`), and npm:

```sh
N_PREFIX="$HOME/.n" n exec --download 26.14.0 npm install
N_PREFIX="$HOME/.n" n exec 26.14.0 npm run dev
```

Create a production build with `N_PREFIX="$HOME/.n" n exec 26.14.0 npm run build`.

## SEO

The page title, description, canonical URL, social preview metadata, and
structured data are in `index.html`. Crawler rules and the sitemap are in
`public/robots.txt` and `public/sitemap.xml`. Update the page copy and metadata
with the channel's actual topic once it is decided.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds the app and deploys `dist`
when changes are pushed to `main`.

1. In the repository, open **Settings > Pages** and choose **GitHub Actions** as
   the build and deployment source.
2. In Cloudflare, open **likesalt.net > DNS > Records** and add these records:
   - Four `A` records for `@`, with values `185.199.108.153`,
     `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`
   - A `CNAME` record for `www` pointing to `Ahmadabdelwhab.github.io`

   Set each record to **DNS only** (gray cloud) while setting up GitHub Pages.
3. In **Settings > Pages**, set the custom domain to `likesalt.net` and enable
   **Enforce HTTPS** once it is available.

The repository is currently private. Publishing with GitHub Pages from a private
repository depends on the plan for its owner.
