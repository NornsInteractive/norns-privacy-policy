# Norns Interactive Privacy Policy

This is a static bilingual privacy policy page for Norns Interactive apps on Google Play.

## Files

- `index.html` contains the English and Chinese privacy policy content.
- `styles.css` contains responsive styling.
- `script.js` switches between English and Chinese. English is the default.
- `_headers` contains Cloudflare Pages security headers.

## Cloudflare Pages Deployment

Create a Cloudflare Pages project and use these settings:

- Project root: `projects/norns-privacy-policy`
- Build command: leave empty
- Build output directory: `/`

After deployment, use the deployed root URL as the Google Play privacy policy URL.

## Local Preview

Run:

```bash
python3 -m http.server 8787 --directory /workspace/projects/norns-privacy-policy
```

Then open:

```text
http://localhost:8787/
```

## Maintenance

Update the policy when app behavior, advertising SDKs, advertising partners, or legal requirements change. This page does not load analytics scripts, third-party fonts, or advertising code.
