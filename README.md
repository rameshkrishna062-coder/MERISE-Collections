# MERISE-Collections
MERISE Collections

## Files
- `public/collection.html` — Updated MERISE Collections page (`Luxury Furniture & Interior Brands in Dubai | MERISE`) with updated brand descriptions, metadata, FAQPage JSON-LD schema, and the FAQ accordion section (`#463a35` background, home-page layout and animations).
- `vercel.json` — Static Vercel configuration (`outputDirectory: "public"`, `cleanUrls: true`, `/` -> `/collection`, and external redirects for `/brands/*`, `/about`, `/contact`).
- `local_server.py` — Local Python HTTP server serving `/collection` (default port `4173`).

## Deploy on Vercel
1. Open [Vercel](https://vercel.com/new) and import `rameshkrishna062-coder/MERISE-Collections`.
2. Leave **Framework Preset** as `Other` (configured automatically via `vercel.json`).
3. Click **Deploy**. Your page will be live at `/collection` (and `/` redirects to `/collection`).

## Run Locally
```bash
python local_server.py
```
Then open `http://127.0.0.1:4173/collection`.
