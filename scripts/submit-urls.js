const fs = require('fs');
const path = require('path');

const endpoint = process.env.SEARCH_ENGINE_SUBMIT_ENDPOINT;
const sitemapPath = path.join(process.cwd(), 'public', 'sitemap.xml');

if (!endpoint) {
  console.log('SEARCH_ENGINE_SUBMIT_ENDPOINT is not configured; skipping URL submission.');
  process.exit(0);
}

if (!fs.existsSync(sitemapPath)) {
  console.error(`Sitemap not found: ${sitemapPath}. Run npm run build first.`);
  process.exit(1);
}

const sitemap = fs.readFileSync(sitemapPath, 'utf8');
const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (match) => match[1]);

if (urls.length === 0) {
  console.log('No URLs found in sitemap; skipping URL submission.');
  process.exit(0);
}

async function submitUrls() {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(process.env.SEARCH_ENGINE_SUBMIT_TOKEN
        ? { authorization: `Bearer ${process.env.SEARCH_ENGINE_SUBMIT_TOKEN}` }
        : {}),
    },
    body: JSON.stringify({ urls }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`URL submission failed: ${response.status} ${response.statusText}\n${body}`);
  }

  console.log(`Submitted ${urls.length} URLs.`);
}

submitUrls().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
