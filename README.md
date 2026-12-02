# Christina Gressenberger — Room Art

Next.js (static export) site whose page content comes from [Crystallize](https://crystallize.com).

## Run

```bash
npm install
cp .env.example .env.local   # set CRYSTALLIZE_TENANT_IDENTIFIER
npm run dev
```

Without a tenant identifier the site builds from the seed content in `content/services.ts`.

## Crystallize setup

Portfolio items and workshops are Crystallize **products**:

- folder `/portfolio` → `interior-design`, `marketing`, `fine-art-painting`
- folder `/workshops` → `basic-homestyling`, `your-art`, `business-art`

Shapes (`portfolio-item`, `workshop`, `folder`, `home`) are defined in `crystallize/shapes.json`;
apply them with `crystallize mass-operation run gressenberger crystallize/shapes.json`.
Each product has one default variant (SKU = slug). Language: `de`. New products added to
either folder get their own page automatically; missing products or components fall
back to the seed content field by field. The portfolio items shown on the home page are chosen by linking products in the
`portfolio-items` field of the document at `/home` (shape `home`); order = display order,
alternating left/right. Without links the three default items are shown.
The home intro, quotes, About and footer contact texts come from the same `/home` document.

Content import: `crystallize/content.json` + `crystallize/import_content.py` (already run once for the
tenant `gressenberger`; skips items that exist). Crystallize strips `class` attributes from rich text,
so the emphasised closing line on Basic Homestyling is an `<em>` styled via CSS.

## Deploy

The site is a Next.js standalone server. Crystallize content is fetched **at request time** and cached
for 60s (`CRYSTALLIZE_REVALIDATE_SECONDS`), so content changes go live within about a minute — no rebuild.
Remember to *publish* changes in Crystallize; only published content is read.

`.github/workflows/docker.yml` builds the image and pushes it to
`ghcr.io/christinagressenberger/gressenberger-web` on every push to `main` (or manually). Code changes then need
a manual rollout: `./deploy/deploy.sh` (kubectl context `fanscouts-prod`, namespace `gressenberger`,
manifest in `deploy/k8s.yaml`, tenant set via the Deployment env).
