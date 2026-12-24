import fs from 'node:fs';
import path from 'node:path';

const SITE_DIR = 'arsh-interior-website/arsh-interior-website';
const IMAGES_DIR = path.join(SITE_DIR, 'images');
const CATALOG_PATH = 'docs/gallery-catalog.md';
const errors = [];

function checkFile(filePath, { minBytes = 1 } = {}) {
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing required file: ${filePath}`);
    return null;
  }
  const stat = fs.statSync(filePath);
  if (stat.size < minBytes) {
    errors.push(`File too small (${stat.size} bytes): ${filePath}`);
  }
  return stat;
}

// 1. Core site files
const indexStat = checkFile(path.join(SITE_DIR, 'index.html'), { minBytes: 100 });
if (indexStat) {
  console.log(`OK: index.html (${indexStat.size.toLocaleString()} bytes)`);
}

checkFile(path.join(SITE_DIR, 'robots.txt'), { minBytes: 10 });
const sitemapStat = checkFile(path.join(SITE_DIR, 'sitemap.xml'), { minBytes: 20 });
if (sitemapStat) {
  const xml = fs.readFileSync(path.join(SITE_DIR, 'sitemap.xml'), 'utf8');
  if (!xml.includes('<urlset') || !xml.includes('</urlset>')) {
    errors.push('sitemap.xml is missing <urlset> root element');
  } else {
    console.log('OK: sitemap.xml structure valid');
  }
}

// 2. Web app manifest JSON check
const manifestPath = path.join(SITE_DIR, 'manifest.webmanifest');
if (checkFile(manifestPath, { minBytes: 10 })) {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    for (const field of ['name', 'short_name', 'start_url', 'display']) {
      if (!manifest[field]) errors.push(`manifest.webmanifest missing field: ${field}`);
    }
    console.log(`OK: manifest.webmanifest (${manifest.name})`);
  } catch (err) {
    errors.push(`manifest.webmanifest invalid JSON: ${err.message}`);
  }
}

// 3. Image directory & catalog sync
const catalogStat = checkFile(CATALOG_PATH, { minBytes: 50 });
if (!fs.existsSync(IMAGES_DIR)) {
  errors.push(`Missing images directory: ${IMAGES_DIR}`);
} else {
  const jpgs = fs.readdirSync(IMAGES_DIR).filter((f) => f.toLowerCase().endsWith('.jpg')).sort();
  if (jpgs.length === 0) {
    errors.push(`No .jpg assets found in ${IMAGES_DIR}`);
  }
  let totalBytes = 0;
  for (const img of jpgs) {
    const stat = fs.statSync(path.join(IMAGES_DIR, img));
    totalBytes += stat.size;
    if (stat.size === 0) errors.push(`Empty image file: ${img}`);
  }
  console.log(`OK: ${jpgs.length} images found (${totalBytes.toLocaleString()} bytes total)`);

  if (catalogStat) {
    const catalog = fs.readFileSync(CATALOG_PATH, 'utf8');
    const missingFromCatalog = jpgs.filter((img) => !catalog.includes(`\`${img}\``));
    if (missingFromCatalog.length > 0) {
      errors.push(`Images missing from ${CATALOG_PATH}: ${missingFromCatalog.join(', ')}`);
    } else {
      console.log(`OK: all ${jpgs.length} images documented in ${CATALOG_PATH}`);
    }
  }
}

if (errors.length > 0) {
  console.error('\nSite validation failed:');
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}

console.log('\nAll Arsh Interior site checks passed.');
