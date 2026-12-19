import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { router } from '@/app/routes';

describe('Routes', () => {
  const routes = router.routes[0]; // Root route with Layout

  it('has a root route with Layout', () => {
    expect(routes.path).toBe('/');
    expect('element' in routes ? routes.element : undefined).toBeDefined();
  });

  it('defines core public page routes', () => {
    const children = routes.children ?? [];
    const paths = children.map((r) => r.path ?? '(index)');

    expect(paths).toContain('(index)'); // Home
    expect(paths).toContain('about');
    expect(paths).toContain('services');
    expect(paths).toContain('technology');
    expect(paths).toContain('digital-smile-design');
    expect(paths).toContain('dental-tourism');
    expect(paths).toContain('dental-tourism/:regionSlug/dental-implant-travel-guide');
    expect(paths).toContain('contact');
    for (const slug of ['digital-bite-assessment', 'save-teeth-or-implants', 'problems-after-dental-treatment', 'second-opinion', 'full-mouth-rehabilitation', 'full-arch-rehabilitation']) {
      const path = 'services/' + slug;
      expect(paths.filter(entry => entry === path)).toHaveLength(1);
      const arabic = router.routes.find(route => route.path === '/ar');
      expect(arabic?.children?.filter(route => route.path === path)).toHaveLength(1);
    }
  });

  it('has a separate /studio route', () => {
    const studioRoute = router.routes.find((r) => r.path === '/studio');
    expect(studioRoute).toBeDefined();
  });

  it('loads the explicit Full Mouth page before the generic service route', () => {
    const children = routes.children ?? [];
    const fullMouthIndex = children.findIndex(
      (route) => route.path === 'services/full-mouth-rehabilitation'
    );
    const genericServiceIndex = children.findIndex((route) => route.path === 'services/:slug');
    const source = readFileSync(resolve(process.cwd(), 'src/app/routes.tsx'), 'utf8');

    expect(fullMouthIndex).toBeGreaterThan(-1);
    expect(genericServiceIndex).toBeGreaterThan(fullMouthIndex);
    expect(source).toContain(
      "const FullMouthRehab = lazy(() => import('@/app/pages/services/FullMouthRehab'))"
    );
  });
});
