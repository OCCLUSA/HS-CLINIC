import { chromium } from 'playwright';
import { spawn } from 'child_process';
import fs from 'fs';
import net from 'net';
import path from 'path';
import { fileURLToPath } from 'node:url';

const clinic = JSON.parse(fs.readFileSync(new URL('../src/data/clinic.json', import.meta.url), 'utf8'));
const SITE_URL = clinic.website;
const routeManifestPath = path.resolve(process.cwd(), 'src/data/public-routes.json');
const publicRoutes = JSON.parse(fs.readFileSync(routeManifestPath, 'utf8'));
const manifestByPath = new Map(publicRoutes.map((route) => [route.path, route]));
const bilingualPaths = JSON.parse(fs.readFileSync(new URL('../src/data/arabic-pairs.json', import.meta.url), 'utf8'));
const bilingualAlternates = new Map(bilingualPaths.flatMap((en) => {
  const ar = en === '/' ? '/ar' : `/ar${en}`;
  const urls = { en: pageUrl(en), ar: pageUrl(ar), 'x-default': pageUrl(en) };
  return [[en, urls], [ar, urls]];
}));

function pageUrl(route) {
  return route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}/`;
}

function validateRouteManifest(routes) {
  const seen = new Set();
  for (const route of routes) {
    if (!route.path?.startsWith('/') || seen.has(route.path)) {
      throw new Error(`Invalid or duplicate public route: ${route.path}`);
    }
    if (route.sitemap && (!route.indexable || !route.prerender)) {
      throw new Error(`Sitemap route must be indexable and prerendered: ${route.path}`);
    }
    seen.add(route.path);
  }
  for (const route of bilingualAlternates.keys()) {
    const entry = manifestByPath.get(route);
    if (!entry?.sitemap || !entry.indexable || !entry.prerender) {
      throw new Error(`Bilingual route must be indexable, prerendered and in the sitemap: ${route}`);
    }
  }
}

export function getPrerenderRoutes(sitemapXml) {
  validateRouteManifest(publicRoutes);
  const sitemapRoutes = new Set();

  for (const [, loc] of sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const route = new URL(loc).pathname.replace(/\/$/, '') || '/';
    const manifestEntry = manifestByPath.get(route);
    const allowed = manifestEntry
      ? manifestEntry.indexable && manifestEntry.prerender && manifestEntry.sitemap
      : /^\/services\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(route);
    if (pageUrl(route) !== loc || !allowed || sitemapRoutes.has(route)) {
      throw new Error(`Unexpected or duplicate sitemap URL: ${loc}`);
    }
    sitemapRoutes.add(route);
  }

  for (const entry of publicRoutes) {
    if (entry.sitemap && !sitemapRoutes.has(entry.path)) {
      throw new Error(`Missing sitemap URL: ${pageUrl(entry.path)}`);
    }
  }

  return [...new Set([
    ...publicRoutes.filter((route) => route.prerender).map((route) => route.path),
    ...sitemapRoutes,
  ])];
}

export function sanitizePrerenderedHtml(html) {
  let sanitized = html.replace(/<script>try\{[\s\S]*?console-ninja[\s\S]*?<\/script>/gi, '');
  sanitized = sanitized.replace(/<script>try\{[\s\S]*?wallabyjs[\s\S]*?<\/script>/gi, '');
  return sanitized;
}

function getAttribute(tag, name) {
  const match = tag.match(new RegExp(`\\s${name}=["']([^"']*)["']`, 'i'));
  return match?.[1];
}

function tagsByAttribute(html, tagName, attribute, value) {
  const tags = html.match(new RegExp(`<${tagName}\\b[^>]*>`, 'gi')) ?? [];
  return tags.filter((tag) => getAttribute(tag, attribute)?.toLowerCase() === value.toLowerCase());
}

function validateJsonLd(route, html) {
  const scripts = [
    ...html.matchAll(
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
    ),
  ];
  for (const script of scripts) {
    try {
      JSON.parse(script[1]);
    } catch (error) {
      throw new Error(`${route} contains invalid JSON-LD: ${error.message}`);
    }
  }
}

export function validateSnapshot(route, html) {
  const errors = [];
  const htmlWithoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const expectedCanonical = pageUrl(route);
  const titleMatches = [...html.matchAll(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/gi)];
  const descriptions = tagsByAttribute(html, 'meta', 'name', 'description');
  const canonicals = tagsByAttribute(html, 'link', 'rel', 'canonical');
  const robots = tagsByAttribute(html, 'meta', 'name', 'robots');
  const h1Count = (htmlWithoutScripts.match(/<h1\b/gi) ?? []).length;
  const alternateTags = tagsByAttribute(html, 'link', 'rel', 'alternate');
  const hrefLangs = alternateTags.map((tag) => getAttribute(tag, 'hreflang')).filter(Boolean);
  const routePolicy = manifestByPath.get(route);

  if (titleMatches.length !== 1 || !titleMatches[0]?.[1].trim()) {
    errors.push(`expected one non-empty title, found ${titleMatches.length}`);
  }
  if (descriptions.length !== 1 || !getAttribute(descriptions[0], 'content')?.trim()) {
    errors.push(`expected one non-empty description, found ${descriptions.length}`);
  }
  if (canonicals.length !== 1) {
    errors.push(`expected one canonical, found ${canonicals.length}`);
  } else if (getAttribute(canonicals[0], 'href') !== expectedCanonical) {
    errors.push(
      `canonical mismatch: ${getAttribute(canonicals[0], 'href')} instead of ${expectedCanonical}`
    );
  }
  if (h1Count !== 1) {
    errors.push(`expected one H1, found ${h1Count}`);
  }
  if (robots.length !== 1) {
    errors.push(`expected one robots tag, found ${robots.length}`);
  }
  if (new Set(hrefLangs).size !== hrefLangs.length) {
    errors.push('duplicate hreflang values');
  }
  const alternates = bilingualAlternates.get(route);
  if (alternates) {
    const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? '';
    const isArabic = expectedCanonical === alternates.ar;
    const lang = isArabic ? 'ar-EG' : 'en';
    const dir = isArabic ? 'rtl' : 'ltr';
    if (getAttribute(htmlTag, 'lang') !== lang || getAttribute(htmlTag, 'dir') !== dir) {
      errors.push(`expected document language ${lang} and direction ${dir}`);
    }
    for (const [language, expectedUrl] of Object.entries(alternates)) {
      const tag = alternateTags.find((alternate) => getAttribute(alternate, 'hreflang') === language);
      if (!tag || getAttribute(tag, 'href') !== expectedUrl) {
        errors.push(`missing or incorrect ${language} alternate`);
      }
    }
    if (alternateTags.length !== Object.keys(alternates).length) {
      errors.push('unexpected alternate on a bilingual page');
    }
  }

  const requiredSocialTags = [
    ['property', 'og:title'],
    ['property', 'og:description'],
    ['property', 'og:url'],
    ['property', 'og:image'],
    ['property', 'og:image:alt'],
    ['property', 'og:type'],
    ['property', 'og:site_name'],
    ['name', 'twitter:card'],
    ['name', 'twitter:title'],
    ['name', 'twitter:description'],
    ['name', 'twitter:image'],
  ];
  for (const [attribute, value] of requiredSocialTags) {
    const matches = tagsByAttribute(html, 'meta', attribute, value);
    if (matches.length !== 1 || !getAttribute(matches[0], 'content')?.trim()) {
      errors.push(`missing required social tag ${value}`);
    }
  }

  const ogUrls = tagsByAttribute(html, 'meta', 'property', 'og:url');
  if (ogUrls.length === 1 && getAttribute(ogUrls[0], 'content') !== expectedCanonical) {
    errors.push('Open Graph URL does not match canonical');
  }

  const robotsContent = robots.map((tag) => getAttribute(tag, 'content') ?? '').join(',').toLowerCase();
  if (routePolicy?.indexable === false && !robotsContent.includes('noindex')) {
    errors.push('manifest marks route noindex but HTML does not');
  }
  if (routePolicy?.indexable !== false && robotsContent.includes('noindex')) {
    errors.push('indexable route rendered noindex');
  }
  if (routePolicy?.indexable !== false && !hrefLangs.some((value) => value.toLowerCase() === 'x-default')) {
    errors.push('missing x-default hreflang');
  }
  if (/visibility:\s*visible\s*!important/i.test(html) || /data-prerender-helper/i.test(html)) {
    errors.push('temporary prerender CSS leaked into the saved page');
  }
  if (/Page Not Found|The page you are looking for does not exist/i.test(htmlWithoutScripts)) {
    errors.push('not-found content rendered for a public route');
  }

  try {
    validateJsonLd(route, html);
  } catch (error) {
    errors.push(error.message);
  }

  if (errors.length > 0) {
    throw new Error(`${route}: ${errors.join('; ')}`);
  }
}

async function findAvailablePreviewPort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') {
        server.close(() => reject(new Error('Could not allocate a local preview port.')));
        return;
      }
      server.close(() => resolve(address.port));
    });
  });
}

async function waitForPreview(previewUrl) {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(`${previewUrl}/`, { method: 'HEAD' });
      if (response.ok) return;
    } catch {
      // The preview process is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error('Preview server did not become healthy within 15 seconds.');
}

async function settleViewportAnimations(page) {
  await page.evaluate(async () => {
    const pause = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
    const maximumScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
    const step = Math.max(Math.floor(window.innerHeight * 0.8), 600);
    for (let position = 0; position <= maximumScroll; position += step) {
      window.scrollTo(0, position);
      await pause(35);
    }
    window.scrollTo(0, 0);
    await pause(250);
  });
}

async function stopServer(server) {
  if (server.exitCode !== null || server.killed) return;
  const exited = new Promise((resolve) => server.once('exit', resolve));
  server.kill();
  await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 3000))]);
}

async function run() {
  console.log('🚀 Starting fail-closed prerender process...');
  const distDir = path.resolve(process.cwd(), process.env.HS_CLINIC_BUILD_OUTPUT || 'dist');
  // Capture the exact approved routes listed by this build, even if CMS contents change afterward.
  const allRoutes = getPrerenderRoutes(fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8'));
  const snapshots = new Map();
  const failures = [];
  const viteBin = path.resolve(process.cwd(), 'node_modules/vite/bin/vite.js');
  const previewPort = await findAvailablePreviewPort();
  const previewUrl = `http://127.0.0.1:${previewPort}`;
  const server = spawn(process.execPath, [viteBin, 'preview', '--outDir', distDir, '--host', '127.0.0.1', '--port', String(previewPort), '--strictPort'], {
    stdio: 'ignore',
    shell: false,
  });
  let browser;

  try {
    await waitForPreview(previewUrl);
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ reducedMotion: 'reduce' });

    for (const route of allRoutes) {
      const page = await context.newPage();
      const pageErrors = [];
      page.on('pageerror', (error) => pageErrors.push(error.message));

      try {
        console.log(`📸 Auditing: ${route}`);
        const response = await page.goto(`${previewUrl}${route}`, {
          waitUntil: 'networkidle',
          timeout: 30000,
        });
        if (!response?.ok()) {
          throw new Error(`HTTP ${response?.status() ?? 'unknown'}`);
        }

        const finalPath = new URL(page.url()).pathname.replace(/\/$/, '') || '/';
        const expectedPath = route.replace(/\/$/, '') || '/';
        if (finalPath !== expectedPath) {
          throw new Error(`route redirected to ${finalPath}`);
        }

        await page.locator('h1').first().waitFor({ state: 'visible', timeout: 10000 });
        await settleViewportAnimations(page);
        if (pageErrors.length > 0) {
          throw new Error(`browser error: ${pageErrors.join(' | ')}`);
        }

        const html = sanitizePrerenderedHtml(await page.content());
        validateSnapshot(route, html);
        snapshots.set(route, html);
      } catch (error) {
        failures.push(`${route}: ${error.message}`);
      } finally {
        await page.close();
      }
    }
  } finally {
    if (browser) await browser.close();
    await stopServer(server);
  }

  if (failures.length > 0) {
    throw new Error(`Prerender quality gate failed:\n${failures.join('\n')}`);
  }

  for (const [route, html] of snapshots) {
    const relativeRoute = route === '/' ? '' : route.replace(/^\/+/, '');
    const targetDir = path.join(distDir, relativeRoute);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  }

  console.log(`✅ Prerendered and validated ${snapshots.size} routes after stopping the server.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run().catch((error) => {
    console.error('❌ Prerender failed:', error.message);
    process.exit(1);
  });
}
