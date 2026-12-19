import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { JSDOM } from 'jsdom';
import { getPrerenderRoutes, validateSnapshot } from './prerender.mjs';

const approvedLines = JSON.parse(readFileSync(new URL('../src/data/approved-publication.json', import.meta.url), 'utf8'));
const profileSelector = 'main header ul li';

function checkProfileLines(route, lines) {
  assert.deepEqual(lines, approvedLines[route], `${route} differs from the approved profile text`);
}

export async function verifyPublishedProfiles(origin) {
  const site = new URL(origin);
  assert.ok(site.protocol === 'https:' || site.hostname === '127.0.0.1', 'Use HTTPS or a loopback test server');
  assert.equal(site.href, `${site.origin}/`, 'Provide the site origin without a path or query');
  const browser = await chromium.launch({ args: process.env.HS_RELEASE_DRAFT_EDGE
    ? [`--host-resolver-rules=MAP ${site.hostname} ${process.env.HS_RELEASE_DRAFT_EDGE}`] : [] });
  try {
    for (const javaScriptEnabled of [false, true]) {
      const page = await browser.newPage({ javaScriptEnabled });
      for (const route of Object.keys(approvedLines)) {
        const url = new URL(route, site).href;
        const response = await page.goto(url, { waitUntil: 'load', timeout: 20000 });
        assert.equal(response?.status(), 200, `${url} must return HTTP 200`);
        assert.equal(page.url(), url, 'Approved page redirected');
        if (javaScriptEnabled) await page.waitForLoadState('networkidle', { timeout: 15000 });
        const rows = page.locator(profileSelector);
        checkProfileLines(route, (await rows.allTextContents()).map((text) => text.trim()));
        for (const [i, row] of (await rows.all()).entries()) {
          const visible = await row.evaluate((element) => {
            if (element.closest('[aria-hidden="true"]')) return false;
            if (!element.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) return false;
            const style = getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            return parseFloat(style.fontSize) > 0 && rect.width > 1 && rect.height > 1 &&
              style.clipPath === 'none' && style.clip === 'auto' && style.color !== 'rgba(0, 0, 0, 0)';
          });
          assert.ok(visible, `${route} approved line ${i + 1} is hidden`);
        }
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
  console.log(`Verified exact approved wording and visibility at ${site.origin} with JavaScript on and off.`);
}

export function releaseOutputDirectory() {
  const directory = process.env.HS_CLINIC_RELEASE_DIRECTORY || 'seo-release';
  assert.ok(['seo-release', 'bilingual-release', 'bilingual-publication', 'about-profile-publication', 'complex-case-preview', 'patient-search-preview'].includes(directory), 'Unknown release output');
  return path.resolve('output', directory);
}
const runtimeRoots = [
  path.resolve('node_modules'),
  path.resolve(path.dirname(process.execPath), 'node_modules/npm'),
  path.resolve(path.dirname(chromium.executablePath()), '..'),
  path.resolve(path.dirname(chromium.executablePath()), '../../',
    path.basename(path.resolve(path.dirname(chromium.executablePath()), '..'))
      .replace('chromium-', 'chromium_headless_shell-')),
];

function hashRuntimeTree(hash, root, directory = root) {
  for (const entry of readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (directory === root && ['.vite', '.vite-temp', '.cache'].includes(entry.name)) continue;
    const filename = path.join(directory, entry.name);
    const relativePath = path.relative(root, filename);
    if (entry.isSymbolicLink()) {
      const target = realpathSync(filename);
      assert.ok(target.startsWith(`${root}${path.sep}`), 'Build runtime link leaves its reviewed root');
      hash.update(JSON.stringify([relativePath, path.relative(root, target)]));
      continue;
    }
    if (entry.isDirectory()) {
      hashRuntimeTree(hash, root, filename);
    } else if (entry.isFile()) {
      hash.update(JSON.stringify([relativePath, statSync(filename).size])).update('\0');
      hash.update(readFileSync(filename));
    }
  }
}

function digestRuntime() {
  const hash = createHash('sha256');
  for (const root of runtimeRoots) {
    hash.update(root).update('\0');
    hashRuntimeTree(hash, root);
  }
  return hash.digest('hex');
}

export function verifyReleaseRuntime() {
  assert.equal(process.env.VITE_SANITY_PROJECT_ID, 'nk38o90y', 'Unexpected public CMS project');
  assert.equal(process.env.VITE_SANITY_DATASET, 'production', 'Unexpected public CMS dataset');
  assert.equal(digestRuntime(), process.env.HS_CLINIC_RELEASE_RUNTIME_SHA256, 'Release runtime changed');
}

function verifyReleaseOutput() {
  const output = releaseOutputDirectory();
  const readOutput = (relativePath) => readFileSync(path.join(output, relativePath), 'utf8');
  const sitemap = readOutput('sitemap.xml');
  const routes = getPrerenderRoutes(sitemap);
  for (const route of Object.keys(approvedLines)) {
    const dom = new JSDOM(readOutput(`${route.slice(1)}index.html`));
    try {
      checkProfileLines(route, [...dom.window.document.querySelectorAll(profileSelector)].map((row) => row.textContent.trim()));
    } finally {
      dom.window.close();
    }
  }
  assert.ok(sitemap.includes('<loc>https://drhaithamsharshar.com/services/neuro-bite-splint/</loc>'));
  assert.ok(!/<loc>[^<]*\/(studio|404\.html)/i.test(sitemap));
  assert.match(readOutput('_redirects'), /^\/\* \/404\.html 404\r?$/m);
  assert.match(readOutput('404.html'), /<h1>Page not found[.!]?<\/h1>/i);
  assert.ok(readOutput('_headers').includes('X-Robots-Tag: noindex, nofollow'));
  assert.match(readOutput('robots.txt'), /^Sitemap: https:\/\/drhaithamsharshar\.com\/sitemap\.xml\r?$/m);

  for (const route of routes) {
    const html = readOutput(path.join(route.slice(1), 'index.html'));
    validateSnapshot(route, html);
    assert.doesNotMatch(html, /(?:src|href)="\/(?:src\/|@vite|@react-refresh)/i);
    for (const [, asset] of html.matchAll(/(?:src|href)="(\/(?:assets|fonts|images)\/[^"?#]+)[^"<>]*"/g)) {
      assert.ok(existsSync(path.join(output, asset.slice(1))), `Missing local asset ${asset}`);
    }
  }

  for (const file of readdirSync(output, { recursive: true, withFileTypes: true })) {
    if (file.isFile()) {
      assert.match(file.name, /(?:\.(?:html|txt|xml|js|css|woff2?|webp|svg|glb|gltf|mp4|ico|json|png|wasm)$|^_(?:headers|redirects)$)/i);
      assert.ok(!file.name.startsWith('.'), 'Hidden file in release output');
    }
  }
  console.log(`Verified ${routes.length} published page files, sitemap, assets and 404 routing files.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === '--runtime-sha256') {
    console.log(digestRuntime());
  } else if (process.argv[2] === '--published') {
    assert.ok(process.argv[3], 'Pass the draft or production origin to --published');
    await verifyPublishedProfiles(process.argv[3]);
  } else {
    verifyReleaseRuntime();
    verifyReleaseOutput();
  }
}
