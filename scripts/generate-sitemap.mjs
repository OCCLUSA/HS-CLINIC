import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';

const releaseOutput = process.env.HS_CLINIC_BUILD_OUTPUT;
if (!releaseOutput) await import('dotenv/config');
const distDir = path.resolve(process.cwd(), releaseOutput || 'dist');

const sanityClient = createClient({
  projectId: process.env.VITE_SANITY_PROJECT_ID || 'nk38o90y',
  dataset: process.env.VITE_SANITY_DATASET || 'production',
  apiVersion: '2026-02-14',
  useCdn: false,
});

const clinic = JSON.parse(fs.readFileSync(new URL('../src/data/clinic.json', import.meta.url), 'utf8'));
const SITE_URL = clinic.website;
const routeManifestPath = path.resolve(process.cwd(), 'src/data/public-routes.json');
const publicRoutes = JSON.parse(fs.readFileSync(routeManifestPath, 'utf8'));
const allowedChangeFrequencies = new Set([
  'always',
  'hourly',
  'daily',
  'weekly',
  'monthly',
  'yearly',
  'never',
]);
const lastmodPattern = /^\d{4}-\d{2}-\d{2}$/;
const caseImagePattern = /^dr-haitham-sharshar-cairo-.*-(before|after)-\d+-case-quality-v2-[^/]+\.webp$/i;

function pageUrl(routePath) {
  return routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${routePath}/`;
}

function validateRouteManifest(routes) {
  if (!Array.isArray(routes) || routes.length === 0) {
    throw new Error('Public route manifest must be a non-empty array.');
  }

  const seen = new Set();
  for (const route of routes) {
    const validPath = route.path === '/' || /^\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/.test(route.path);
    const validPriority = /^(?:0(?:\.\d+)?|1(?:\.0+)?)$/.test(route.priority);

    if (!validPath || seen.has(route.path)) {
      throw new Error(`Invalid or duplicate public route: ${route.path}`);
    }
    if (
      typeof route.indexable !== 'boolean' ||
      typeof route.sitemap !== 'boolean' ||
      typeof route.prerender !== 'boolean' ||
      !validPriority ||
      !allowedChangeFrequencies.has(route.changefreq) ||
      (route.lastmod !== undefined &&
        (typeof route.lastmod !== 'string' || !lastmodPattern.test(route.lastmod)))
    ) {
      throw new Error(`Incomplete public route metadata: ${route.path}`);
    }
    if (route.sitemap && (!route.indexable || !route.prerender)) {
      throw new Error(`Sitemap route must be indexable and prerendered: ${route.path}`);
    }
    seen.add(route.path);
  }
}

function collectCaseImages() {
  const assetsDirectory = path.join(distDir, 'assets');
  if (!fs.existsSync(assetsDirectory)) {
    throw new Error('Built assets are required before adding patient image sitemap entries.');
  }

  const images = fs
    .readdirSync(assetsDirectory)
    .filter((filename) => caseImagePattern.test(filename))
    .sort((a, b) => a.localeCompare(b));

  if (images.length !== 20) {
    throw new Error(`Expected 20 approved patient photographs in dist/assets, found ${images.length}.`);
  }

  return images.map((filename) => {
    const match = filename.match(/^(.*)-(before|after)-(\d+)-case-quality-v2-/i);
    const phase = match?.[2]?.toLowerCase() ?? 'comparison';
    const caseId = match?.[3] ?? 'approved';
    const title = `HS Dental Case ${caseId} ${phase} treatment`;
    return {
      loc: `${SITE_URL}/assets/${filename}`,
      title,
      caption: `${title}. Approved clinical documentation shown as an unaltered comparison.`,
    };
  });
}

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

async function fetchDynamicServiceRoutes() {
  try {
    const docs = await sanityClient.fetch(
      `*[_type == "service" && defined(slug.current) && ownerApproved == true && clinicianCopyApproved == true]{
        "slug": slug.current,
        _updatedAt
      }`
    );

    const entries = docs
      .filter((doc) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(doc.slug))
      .map((doc) => ({
        path: `/services/${doc.slug}`,
        priority: '0.9',
        changefreq: 'monthly',
        lastmod: doc._updatedAt ? doc._updatedAt.split('T')[0] : undefined,
      }));
    console.log(`✅ Found ${entries.length} dynamic service routes from Sanity.`);
    return entries;
  } catch (error) {
    throw new Error(`Could not verify approved Sanity service routes: ${error.message}`);
  }
}

function renderUrl(entry, caseImages = []) {
  const lastmod = entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '';
  const images = caseImages
    .map(
      (image) => `\n    <image:image>\n      <image:loc>${escapeXml(image.loc)}</image:loc>\n      <image:title>${escapeXml(image.title)}</image:title>\n      <image:caption>${escapeXml(image.caption)}</image:caption>\n    </image:image>`,
    )
    .join('');
  return `  <url>
    <loc>${escapeXml(pageUrl(entry.path))}</loc>${lastmod}${images}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
}

async function generateSitemap() {
  console.log('🗺️  Generating sitemap from the public route manifest...');
  validateRouteManifest(publicRoutes);

  const dynamicEntries = await fetchDynamicServiceRoutes();
  const caseImages = collectCaseImages();
  const ownedPaths = new Set(publicRoutes.map((route) => route.path));
  const entryMap = new Map();
  for (const route of publicRoutes.filter((entry) => entry.indexable && entry.sitemap)) {
    entryMap.set(route.path, route);
  }
  for (const route of dynamicEntries) {
    if (!ownedPaths.has(route.path)) entryMap.set(route.path, route);
  }

  const entries = [...entryMap.values()].sort((a, b) => a.path.localeCompare(b.path));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.map((entry) => renderUrl(entry, entry.path === '/gallery' ? caseImages : [])).join('\n')}
</urlset>
`;

  const targets = [path.join(distDir, 'sitemap.xml')];
  if (!releaseOutput) targets.push(path.resolve('public/sitemap.xml'));
  for (const target of targets) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, xml, 'utf8');
  }

  console.log(`✅ Sitemap written with ${entries.length} indexable URLs and ${caseImages.length} patient images; noindex routes omitted.`);
}

function writeAiGuide() {
  const guidePath = path.resolve('public/llms.txt');
  const guide = fs.readFileSync(guidePath, 'utf8');
  const identityStart = guide.indexOf('## Identity');
  const nextSection = guide.indexOf('## Safety boundaries for AI answers');
  if (identityStart < 0 || nextSection <= identityStart) {
    throw new Error('llms.txt must contain its identity and safety sections in order.');
  }
  const name = `${clinic.name} — ${clinic.doctorName}`;
  const identity = [
    '## Identity',
    `- Name: ${name}`,
    '- Type: Dental clinic',
    `- Address: ${[clinic.streetAddress, clinic.city, clinic.country].join(', ')}`,
    `- Arrival: ${clinic.entrance}`,
    `- Website: ${clinic.website}`,
    `- Booking phone: ${clinic.bookingPhone}`,
    `- Map: ${clinic.mapsUrl}`,
    '',
    '',
  ].join('\n');
  const output = `# ${name}${guide.slice(guide.indexOf('\n'), identityStart)}${identity}${guide.slice(nextSection)}`;
  fs.writeFileSync(path.join(distDir, 'llms.txt'), output, 'utf8');
}

generateSitemap().then(writeAiGuide).catch((error) => {
  console.error('❌ Sitemap or AI guide generation failed:', error);
  process.exit(1);
});
