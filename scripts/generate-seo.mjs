import { writeFile } from 'node:fs/promises';

const rawSiteUrl = process.argv[2] || process.env.SITE_URL || process.env.VITE_SITE_URL;

if (!rawSiteUrl) {
    console.error('Usage: npm run generate:seo -- https://your-domain.com');
    process.exit(1);
}

let siteUrl;
try {
    const parsedUrl = new URL(rawSiteUrl);
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) throw new Error('Unsupported protocol');
    siteUrl = parsedUrl.origin + parsedUrl.pathname.replace(/\/+$/, '');
} catch {
    console.error('SITE_URL must be a complete URL, for example https://your-domain.com');
    process.exit(1);
}

const routes = [
    '/',
    '/nang-loeng',
    '/ban-chang-mai',
    '/khlong-lat-mayom',
    '/talat-noi',
    '/kudi-chin',
    '/contact',
];

const urls = routes
    .map((route) => `  <url>\n    <loc>${siteUrl}${route}</loc>\n  </url>`)
    .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

await Promise.all([
    writeFile(new URL('../public/sitemap.xml', import.meta.url), sitemap, 'utf8'),
    writeFile(new URL('../public/robots.txt', import.meta.url), robots, 'utf8'),
]);

console.log(`Generated SEO files for ${siteUrl}`);
