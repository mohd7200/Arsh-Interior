# Deployment & Performance Guide

The website lives at `arsh-interior-website/arsh-interior-website/` and requires no build step.

## Deployment Options

### GitHub Pages
1. Copy or publish `arsh-interior-website/arsh-interior-website/` as the site root (or configure a GitHub Pages workflow targeting that directory).
2. Update `sitemap.xml` (`<loc>`) and `robots.txt` (`Sitemap:`) with your live domain URL.
3. Verify `index.html`, `manifest.webmanifest`, `robots.txt`, and `sitemap.xml` return HTTP `200`.

### Netlify
1. Connect the `mohd7200/Arsh-Interior` repository.
2. Leave the **Build command** blank.
3. Set **Publish directory** to `arsh-interior-website/arsh-interior-website`.

### Vercel
1. Import the repository into Vercel.
2. Choose **Framework Preset:** `Other`.
3. Set **Root Directory** to `arsh-interior-website/arsh-interior-website`.

## Performance Optimization Checklist
Currently `index.html` is **~2.57 MB** because all 28 gallery images are base64-embedded inline. For faster mobile load times in production:
- Replace inline `data:image/jpeg;base64,...` sources with relative `images/<file>.jpg` paths.
- Add `loading="lazy"` and `decoding="async"` to gallery `<img>` tags below the fold.
- Add explicit `width` and `height` attributes to prevent layout shifts (CLS).
- Convert high-resolution JPGs (such as `office-0.jpg` at ~220 KB) to WebP where supported.
- Keep `docs/gallery-catalog.md` updated and run `node scripts/check-site.mjs` before deploying.
