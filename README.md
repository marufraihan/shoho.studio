# shoho.studio

Website for Shoho Studio (coworking space, Niketon, Dhaka), migrated from Wix (November 2026). Shoho Plus is not part of this site.

- **web/** — the website (Astro, static). Content comes from Sanity at build time.
- **studio/** — the CMS (Sanity Studio), served at **/studio** on the live site.
- **content/** — the content imported from Wix (kept for reference).
- **functions/** — serves the CMS at /studio (sends unknown /studio/... URLs to the CMS app).
- **build.sh** — what Cloudflare Pages runs: builds the CMS and the site into `web/dist`.

## Pages
| Page | URL |
|---|---|
| Home (slideshow only) | `/` |
| Location | `/locations-niketon` |
| Request Booking (JotForm) | `/request-book-niketon` |
| Gallery (Our Spaces, pricing, amenities) | `/gallery-niketon` |
| About | `/about` |
| Blog | `/blog` (old `/post/...` links redirect) |

## Editing content
Open `https://www.shoho.studio/studio` (until the domain moves: `https://shoho-studio-5il.pages.dev/studio`), log in, edit, press **Publish**.
A webhook tells Cloudflare Pages to rebuild; changes are live in about 1–2 minutes.

The booking form itself is edited in JotForm (form 222924170666054); the CMS only holds its link.

## Hosting
- Cloudflare Pages project `shoho-studio` (https://shoho-studio-5il.pages.dev, account plus.maruf@gmail.com), connected to this repo, branch `main`.
- Build command `bash build.sh`, output directory `web/dist`.
- Sanity project `0fsny37k` (“Shoho Studio”), dataset `production`.
- Domain `shoho.studio` is registered at Squarespace Domains (ex-Google Domains); nameservers still point to Wix until the move.

## Local development
```
cd studio && npm install && npm run dev   # CMS at http://localhost:3333/studio
cd web && npm install && npm run dev      # site at http://localhost:4321
```
