// @ts-check
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const POST_WITH_CODE = '/posts/markdown-guide/';

test.beforeEach(async ({ context }) => {
  // Keep the smoke tests deterministic and offline: block third-party assets
  // (CDN fonts, MathJax, Mermaid, Analytics, Giscus).
  await context.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (route) =>
    route.fulfill({ status: 200, contentType: 'application/javascript', body: '' })
  );
});

test('home renders with palette and theme controls', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Resound|墨筹斋|The Ink/);
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'resound');
  await expect(page.locator('#palette-select option')).toHaveCount(7);

  // Open the sidebar and switch palette.
  await page.locator('#sidebar-toggle').click();
  await expect(page.locator('#sidebar-checkbox')).toBeChecked();
  await page.locator('#palette-select').selectOption('ocean');
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'ocean');
  expect(await page.evaluate(() => localStorage.getItem('resound-palette'))).toBe('ocean');
  const primary = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim()
  );
  expect(primary).toBe('#1f5fa8');

  // Reload keeps the palette choice.
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'ocean');

  // Theme toggle cycles dark -> light -> system (system resolves to light here).
  await page.locator('#sidebar-toggle').click();
  await page.locator('#theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('#sidebar-toggle').click();
  await page.locator('#theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('global search modal opens with keyboard and returns focus', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const modal = page.locator('#search-modal');
  await expect(modal).toBeVisible();
  const input = page.locator('#search-modal-input');
  await expect(input).toBeFocused();
  await input.fill('Hugo');
  await expect(page.locator('.search-modal-result').first()).toBeVisible();
  expect(await page.locator('.search-modal-result').count()).toBeGreaterThan(0);
  await input.press('ArrowDown');
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();

  // Sidebar trigger also opens it; Escape closes and restores focus.
  await page.locator('#sidebar-toggle').click();
  const trigger = page.locator('#sidebar [data-search-open]').first();
  await trigger.click();
  await expect(modal).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('standalone search page works and supports the shortcut', async ({ page }) => {
  await page.goto('/search/');
  await expect(page.locator('#search-modal')).toHaveCount(0);
  await page.keyboard.press('Control+k');
  await expect(page.locator('#search-input')).toBeFocused();
  await page.locator('#search-input').fill('Hugo');
  await expect(page.locator('#results-preview')).toBeVisible();
  expect(await page.locator('#results-preview a').count()).toBeGreaterThan(0);
});

test('post has code toolbar, reading meta, TOC, post nav, series and progress', async ({ page }) => {
  await page.goto(POST_WITH_CODE);
  await expect(page.locator('.post-title')).toBeVisible();
  await expect(page.locator('.code-block').first()).toBeVisible();
  await expect(page.locator('.code-lang').first()).toBeVisible();
  await expect(page.locator('.code-copy').first()).toBeVisible();
  await expect(page.locator('.post-reading-time')).toContainText(/min read|分钟阅读|分で読めます/);
  await expect(page.locator('.post-word-count')).toBeVisible();
  await expect(page.locator('.post-nav')).toBeVisible();
  await expect(page.locator('.post-series')).toBeVisible();

  // Copy button gives feedback.
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  const copy = page.locator('.code-copy').first();
  await copy.click();
  await expect(copy).toHaveClass(/is-copied/);
  await expect(copy.locator('.code-copy-label')).toHaveText(/Copied|已复制|コピーしました/);

  // Desktop TOC is server-rendered.
  await expect(page.locator('#TableOfContents a').first()).toBeVisible();

  // Reading progress advances on scroll.
  const bar = page.locator('.reading-progress-bar');
  await expect(bar).toHaveCount(1);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator('.reading-progress')).toHaveClass(/is-visible/);
  const transform = await bar.evaluate((el) => el.style.transform);
  expect(transform).not.toBe('scaleX(0)');

  // Mobile TOC migration when resizing across the breakpoint.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('#sidebar-toggle').click();
  await expect(page.locator('.sidebar .toc-mobile')).toBeVisible();
  await expect(page.locator('.sidebar .toc-mobile #TableOfContents')).toHaveCount(1);
});

test('mobile bottom navigation is visible and opens search', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const nav = page.locator('.mobile-nav');
  await expect(nav).toBeVisible();
  expect(await nav.locator('.mobile-nav-item').count()).toBe(5);
  await nav.locator('[data-search-open]').click();
  await expect(page.locator('#search-modal')).toBeVisible();
});

test('gallery lightbox opens, traps focus, closes on Escape and restores focus', async ({ page }) => {
  await page.goto('/gallery/');
  // First thumbnail is eager for LCP, subsequent ones are lazy.
  await expect(page.locator('.gallery-thumb img').first()).toHaveAttribute('loading', 'eager');
  await expect(page.locator('.gallery-thumb img').nth(1)).toHaveAttribute('loading', 'lazy');
  const item = page.locator('.gallery-item').first();
  await expect(item).toBeVisible();
  await item.click();
  const lightbox = page.locator('#gallery-lightbox');
  await expect(lightbox).toBeVisible();
  await expect(page.locator('#gallery-large')).toHaveAttribute('src', /pic/);
  await page.keyboard.press('Escape');
  await expect(lightbox).toBeHidden();
  await expect(item).toBeFocused();
});


test('pages expose generated OG share cards', async ({ page, request }) => {
  for (const url of ['/', '/posts/markdown-guide/']) {
    await page.goto(url);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(og).toMatch(/\/images\/og\/[a-z]+_hu_[a-f0-9]+\.png$/);
    const res = await request.get(og);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('image/png');
  }
});

test('callouts render from GitHub alerts and the callout shortcode', async ({ page }) => {
  await page.goto(POST_WITH_CODE);
  const callouts = page.locator('.callout');
  expect(await callouts.count()).toBeGreaterThanOrEqual(6);
  await expect(page.locator('.callout.callout-note')).toHaveCount(1);
  await expect(page.locator('.callout.callout-tip')).toHaveCount(1);
  await expect(page.locator('.callout.callout-warning')).toHaveCount(2);
  await expect(page.locator('.callout.callout-warning .callout-title').last()).toHaveText('自定义标题');
  await expect(page.locator('.callout.callout-note .callout-title')).toHaveText(/注意|Note|注意/);
});

test('video shortcodes use a click-to-load facade', async ({ page }) => {
  await page.goto('/posts/hugo-guide/');
  const facade = page.locator('.video-facade').first();
  await expect(facade).toBeVisible();
  await expect(page.locator('.video-embed iframe')).toHaveCount(0);
  await facade.click();
  const iframe = page.locator('.video-embed iframe').first();
  await expect(iframe).toHaveCount(1);
  await expect(iframe).toHaveAttribute('src', /youtube-nocookie\.com\/embed\//);
  await expect(page.locator('.video-embed .video-facade')).toHaveCount(0);
});

test('sidebar drawer closes on Escape, traps focus and restores focus', async ({ page }) => {
  await page.goto('/');
  const toggle = page.locator('#sidebar-toggle');
  await toggle.click();
  await expect(page.locator('#sidebar-checkbox')).toBeChecked();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('Tab');
    const inside = await page.evaluate(() => document.getElementById('sidebar').contains(document.activeElement));
    expect(inside).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(page.locator('#sidebar-checkbox')).not.toBeChecked();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

test('mobile back-to-top button and TOC active-path expansion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(POST_WITH_CODE);
  const fab = page.locator('#back-to-top-mobile');
  await expect(fab).not.toHaveClass(/is-visible/);
  await page.evaluate(() => window.scrollTo(0, 1500));
  await expect(fab).toHaveClass(/is-visible/);
  await fab.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(60);

  await page.evaluate(() => {
    const el = document.getElementById('无序列表');
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 40);
  });
  await page.locator('#sidebar-toggle').click();
  await expect(page.locator('.sidebar .toc-mobile')).toBeVisible();
  await page.locator('.sidebar .toc-mobile summary').click();
  const group = page.locator('.toc-mobile .toc-nav li.toc-has-children', {
    has: page.locator('a[href="#无序列表"]')
  });
  await expect(group).not.toHaveClass(/toc-collapsed/);
  const other = page.locator('.toc-mobile .toc-nav li.toc-has-children').first();
  if (await other.getAttribute('class').then((c) => /toc-collapsed/.test(c || ''))) {
    await other.locator(':scope > .toc-toggle').click();
    await expect(other).not.toHaveClass(/toc-collapsed/);
  }
  await page.keyboard.press('Escape');
});

test('axe accessibility smoke: home, article and search pages', async ({ page }) => {
  for (const url of ['/', '/posts/markdown-guide/', '/search/']) {
    await page.goto(url);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(results.violations, `${url}: ${results.violations.map((v) => `${v.id} (${v.nodes.length})`).join(', ')}`).toEqual([]);
  }
});
