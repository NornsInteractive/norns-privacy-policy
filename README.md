# Norns Interactive Privacy Policy

[简体中文](README.zh-CN.md)

Static bilingual Google Play privacy-policy page for Norns Interactive apps. This repository is the page implementation, not a claim about every app's current data processing. `index.html` holds English and Chinese policy text; `styles.css` responsive styling; `script.js` language switch (English default); `_headers` Cloudflare Pages security headers. The page does not itself load analytics scripts, external fonts or advertising code.

## Preview from this repository
```bash
python3 -m http.server 8787
```
Open http://localhost:8787/ and switch both languages. Check headings and links are readable at desktop/mobile sizes and the selected content matches. An ordinary local HTTP server does not exercise Pages-specific security headers.

## Publish and maintain
For standalone Pages project use repository root (or correct nested project folder if embedded), empty build command, root output directory. Use deployed public HTTPS root URL for Google Play disclosure only after review. Existing Git deployments may publish on push; update policy when actual app behavior, SDKs or legal requirements change and keep both languages aligned. Do not include user data or secrets; review accuracy per app. No deployment or legal compliance certification performed by this README update.
