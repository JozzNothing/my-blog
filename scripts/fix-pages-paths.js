const fs = require('fs');
const path = require('path');

const publicDir = path.resolve(process.argv[2] || 'public');
const baseUrl = process.argv[3] || process.env.PAGES_BASE_URL || process.env.HUGO_BASEURL || '';

function getBasePath(value) {
  if (!value) return '';

  let pathname = value;
  try {
    pathname = new URL(value.endsWith('/') ? value : `${value}/`).pathname;
  } catch (_) {
    pathname = value;
  }

  pathname = pathname.replace(/\\/g, '/').replace(/\/+$/g, '');
  if (!pathname || pathname === '/') return '';
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

const basePath = getBasePath(baseUrl);

if (!basePath) {
  console.log('No Pages base path detected; skipping path fix.');
  process.exit(0);
}

if (!fs.existsSync(publicDir)) {
  throw new Error(`Public directory not found: ${publicDir}`);
}

const extensions = new Set(['.html', '.css', '.js', '.json', '.xml', '.txt']);
const rootSegments = [
  'about',
  'audio',
  'bangumi-planet',
  'booklist',
  'categories',
  'css',
  'data',
  'fonts',
  'friends-circle',
  'gallery',
  'gear',
  'go',
  'img',
  'index.json',
  'index.xml',
  'js',
  'links',
  'message',
  'music-planet',
  'posts',
  'search',
  'shuoshuo',
  'sitemap.xml',
  'supporters',
  'tags',
  'wishlist',
];

const escapedSegments = rootSegments
  .map((segment) => segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  .join('|');

const rootUrlPattern = new RegExp(`(^|[^A-Za-z0-9_-])/(?:${escapedSegments})(?=/|\\b)`, 'g');

function fixContent(content) {
  return content.replace(rootUrlPattern, (match, prefix) => {
    const rootPath = match.slice(prefix.length);
    return `${prefix}${basePath}${rootPath}`;
  });
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }

    if (!extensions.has(path.extname(entry.name).toLowerCase())) {
      continue;
    }

    const original = fs.readFileSync(fullPath, 'utf8');
    const fixed = fixContent(original);
    if (fixed !== original) {
      fs.writeFileSync(fullPath, fixed);
    }
  }
}

walk(publicDir);
console.log(`Fixed root-relative URLs for GitHub Pages base path: ${basePath}`);
