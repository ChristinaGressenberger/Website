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

GitHub Pages workflow builds `out/`. Set the repo variable `CRYSTALLIZE_TENANT_IDENTIFIER`
and trigger a rebuild from a Crystallize webhook (or manually) when content changes.
