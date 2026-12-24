# Arsh Interior Solution — Website

Static portfolio and showcase website for **Arsh Interior Solution** (Ghaziabad).

## Overview
- **Single-file preview:** `arsh-interior-website/arsh-interior-website/index.html` (~2.57 MB) embeds the gallery images inline so it opens directly in any browser without a server.
- **Reusable assets:** `arsh-interior-website/arsh-interior-website/images/` holds standalone copies of all 28 design photos across 6 categories.
- **Fonts:** Uses Google Fonts when online, falling back gracefully to system fonts offline.

## Local preview
Open `arsh-interior-website/arsh-interior-website/index.html` directly in your browser, or run a lightweight local server from `arsh-interior-website/arsh-interior-website/`.

## Validation
Run the automated asset and metadata check (requires Node.js 18+):
```bash
node scripts/check-site.mjs
```
GitHub Actions runs this check automatically on pushes and pull requests to `main`.

## Gallery summary
| Category | Photos | Folder prefix |
| --- | --- | --- |
| Bedroom | 4 | `bedroom-*.jpg` |
| Flooring | 5 | `flooring-*.jpg` |
| Kitchen | 5 | `kitchen-*.jpg` |
| Living Room | 5 | `living-*.jpg` |
| Office | 8 | `office-*.jpg` |
| Owner | 1 | `owner.jpg` |

See [docs/gallery-catalog.md](docs/gallery-catalog.md) for the complete file-by-file inventory and sizes.

## Documentation
- [Gallery catalog](docs/gallery-catalog.md)
- [Deployment & performance guide](docs/deployment.md)
- [Contributing guide](arsh-interior-website/arsh-interior-website/CONTRIBUTING.md)

## Contact
- **WhatsApp:** +91 99103 40178
- **Address:** Near Crossing Sai Garden, Shaberi, Ghaziabad
