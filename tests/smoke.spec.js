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
  await expect(page.locator('.sidebar-theme-credit a')).toHaveAttribute('href', 'https://github.com/ifeitao/hugo-theme-resound');
  await expect(page.locator('.sidebar-settings')).not.toHaveAttribute('open', '');
  await page.locator('.sidebar-settings-summary').click();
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

test('responsive images generate AVIF/WebP, dimensions and LQIP', async ({ page }) => {
  await page.goto('/docs/shortcodes/');
  await expect(page.locator('link[rel="preload"][as="image"][type="image/avif"]')).toHaveCount(1);
  const pic = page.locator('.responsive-picture').first();
  await expect(pic).toBeVisible();
  await expect(pic.locator('source[type="image/avif"]')).not.toHaveCount(0);
  await expect(pic.locator('source[type="image/webp"]')).not.toHaveCount(0);
  const img = pic.locator('img');
  await expect(img).toHaveAttribute('width', /500|400|\d+/);
  await expect(img).toHaveAttribute('height', /\d+/);
  await expect(img).toHaveAttribute('srcset', /400w|500w/);
  const bg = await img.evaluate((el) => el.style.backgroundImage);
  expect(bg).toContain('data:image');
  const ratioImg = page.locator('img[alt*="外链"]');
  expect(await ratioImg.evaluate((el) => el.style.aspectRatio)).toMatch(/16\s*\/\s*9/);
});

test('gallery lightbox supports double-click zoom and reset', async ({ page }) => {
  await page.goto('/gallery/');
  await page.locator('.gallery-item').first().click();
  const large = page.locator('#gallery-large');
  await expect(page.locator('#gallery-lightbox')).toBeVisible();
  await large.dblclick();
  await expect(large).toHaveClass(/is-zoomed/);
  const transform = await large.evaluate((el) => el.style.transform);
  expect(transform).toContain('scale(2)');
  await large.dblclick();
  await expect(large).not.toHaveClass(/is-zoomed/);
  await page.keyboard.press('Escape');
  await expect(page.locator('#gallery-lightbox')).toBeHidden();
});

test('search supports pinyin matching and category/tag filters', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const input = page.locator('#search-modal-input');
  await input.fill('rumen');
  await expect(page.locator('.search-modal-result').first()).toContainText(/入门/);
  await page.keyboard.press('Escape');

  await page.goto('/search/');
  await page.locator('#search-input').fill('Hugo');
  await expect(page.locator('#results-preview a').first()).toBeVisible();
  const filterSelects = page.locator('#search-filters select');
  await expect(filterSelects.first()).toBeVisible();
  await filterSelects.first().selectOption('技术');
  await expect(page.locator('#results-preview')).toContainText(/Hugo 静态站点生成器入门/);
  const sortSelect = page.locator('#search-filters select').last();
  await sortSelect.selectOption('relevance');
  await expect(page.locator('#results-preview a').first()).toBeVisible();
});

test('search modal passes query and filters to the full search page', async ({ page }) => {
  await page.goto('/');
  await page.locator('#sidebar-toggle').click();
  await expect(page.locator('.sidebar a[href="/search/"]')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await page.keyboard.press('Control+k');
  await page.locator('#search-modal-input').fill('Hugo');
  await expect(page.locator('.search-modal-result').first()).toBeVisible();
  const modalFilters = page.locator('#search-modal-filters select');
  await modalFilters.first().selectOption('技术');
  await modalFilters.last().selectOption('newest');
  const allLink = page.locator('.search-modal-all');
  await expect(allLink).toBeVisible();
  expect(await allLink.getAttribute('href')).toContain('q=Hugo');
  await allLink.click();
  await expect(page).toHaveURL(/\/search\/\?/);
  const url = new URL(page.url());
  expect(url.searchParams.get('q')).toBe('Hugo');
  expect(url.searchParams.get('category')).toBe('技术');
  expect(url.searchParams.get('sort')).toBe('newest');
  await expect(page.locator('#search-input')).toHaveValue('Hugo');
  await expect(page.locator('#search-filters select').first()).toHaveValue('技术');
  await expect(page.locator('#search-filters select').last()).toHaveValue('newest');
  await expect(page.locator('#results-preview')).toContainText(/Hugo 静态站点生成器入门/);
  await expect(page.locator('#results-preview a').first()).toBeVisible();
});

test('code block tools fold, wrap and toggle line numbers', async ({ page }) => {
  await page.goto('/docs/components/');
  const block = page.locator('.code-block').filter({ hasText: 'Resound code block demo' }).first();
  await expect(block).toHaveClass(/is-folded/);
  const fold = block.locator('.code-fold-toggle');
  await expect(fold).toBeVisible();
  await fold.click();
  await expect(block).toHaveClass(/is-expanded/);
  await expect(fold).toHaveAttribute('aria-expanded', 'true');

  await block.locator('[data-code-wrap]').click();
  await expect(block).toHaveClass(/is-wrapped/);
  await expect(block.locator('[data-code-wrap]')).toHaveAttribute('aria-pressed', 'true');
  await block.locator('[data-code-lines]').click();
  await expect(block).toHaveClass(/show-lines/);
  await expect(block.locator('.highlight .line').first()).toBeVisible();
});

test('search modal scripts load lazily on first use', async ({ page }) => {
  const loaded = [];
  page.on('request', (req) => {
    if (/\/js\/search-(core|modal)\./.test(req.url())) loaded.push(req.url());
  });
  await page.goto('/');
  expect(loaded).toEqual([]);
  await page.keyboard.press('Control+k');
  await expect(page.locator('#search-modal')).toBeVisible();
  await expect(page.locator('#search-modal-input')).toBeFocused();
  await expect.poll(() => loaded.length).toBeGreaterThanOrEqual(2);
  const count = loaded.length;
  await page.keyboard.press('Escape');
  await page.keyboard.press('Control+k');
  await expect(page.locator('#search-modal')).toBeVisible();
  expect(loaded.length).toBe(count);
});

test('TOC follows sidebar position on wide screens', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(POST_WITH_CODE);
  const rightPost = await page.locator('.post').boundingBox();
  const rightToc = await page.locator('.toc').boundingBox();
  expect(rightToc.x).toBeGreaterThan(rightPost.x);
  await page.evaluate(() => document.documentElement.setAttribute('data-sidebar', 'left'));
  await page.waitForTimeout(80);
  const leftPost = await page.locator('.post').boundingBox();
  const leftToc = await page.locator('.toc').boundingBox();
  expect(leftToc.x).toBeLessThan(leftPost.x);
  await page.evaluate(() => window.scrollTo(0, 1500));
  await expect(page.locator('.toc-nav')).toHaveClass(/affix/);
  const navBox = await page.locator('.toc-nav').boundingBox();
  expect(navBox.x).toBeLessThan(leftPost.x);
});

test('structured data, JSON Feed, pagination links and docs pages', async ({ page, request }) => {
  await page.goto('/posts/markdown-guide/');
  const postLd = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(postLd.join('\n')).toContain('"BlogPosting"');
  expect(postLd.join('\n')).toContain('#person');

  await page.goto('/docs/components/');
  const docsLd = await page.locator('script[type="application/ld+json"]').allTextContents();
  const joined = docsLd.join('\n');
  expect(joined).toContain('"FAQPage"');
  expect(joined).toContain('"HowTo"');

  await page.goto('/docs/palettes/');
  await expect(page.locator('.palette-card')).toHaveCount(14);
  const colors = await page.locator('.palette-card').evaluateAll((els) =>
    els.slice(0, 2).map((el) => getComputedStyle(el).backgroundColor)
  );
  expect(colors[0]).not.toBe(colors[1]);

  for (const feedPath of ['/feed.json', '/en/feed.json']) {
    const res = await request.get(feedPath);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toMatch(/application\/(feed\+)?json/);
    const json = await res.json();
    expect(json.version).toBe('https://jsonfeed.org/version/1.1');
    expect(json.items.length).toBeGreaterThan(0);
    expect(json.items[0].content_text).not.toContain('折行 行号 复制代码');
  }

  await page.goto('/posts/');
  await expect(page.locator('link[rel="next"]')).toHaveCount(1);
  await expect(page.locator('link[rel="prev"]')).toHaveCount(0);

  const headers = await request.get('/_headers');
  expect(headers.status()).toBe(200);
  expect(await headers.text()).toContain('X-Content-Type-Options: nosniff');
});

test('third-party failures degrade gracefully', async ({ page }) => {
  await page.route(/cdn\.jsdelivr\.net/, (route) => route.abort());
  await page.goto('/posts/math-example/');
  await expect(page.locator('html')).toHaveClass(/mathjax-failed/);
  await expect(page.locator('.math-fallback')).toBeVisible();
  await expect(page.locator('.post')).toContainText(/质能方程/);

  await page.goto('/posts/mermaid-example/');
  await expect(page.locator('html')).toHaveClass(/mermaid-failed/);
  await expect(page.locator('.mermaid-fallback')).toBeVisible();

  await page.goto('/posts/slide-demo/');
  await expect(page.locator('html')).toHaveClass(/reveal-failed/);
  await expect(page.locator('.reveal-fallback')).toBeVisible();
});

test('fonts default to system with zero requests and switch on demand', async ({ page }) => {
  const fontRequests = [];
  page.on('request', (req) => {
    if (/lxgw|noto-serif-sc|noto-xi-hei|smiley-sans|jetbrains-mono/.test(req.url())) fontRequests.push(req.url());
  });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-font', 'system');
  await expect(page.locator('link[data-font-css*="lxgw"]')).toHaveCount(0);
  expect(fontRequests).toEqual([]);

  await page.locator('#sidebar-toggle').click();
  await page.locator('.sidebar-settings-summary').click();
  await page.locator('#font-select').selectOption('lxgw');
  await expect(page.locator('html')).toHaveAttribute('data-font', 'lxgw');
  await expect(page.locator('link[data-font-css*="lxgw-wenkai-webfont"]')).toHaveCount(1);
  expect(await page.evaluate(() => localStorage.getItem('resound-font'))).toBe('lxgw');
  const bodyFont = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--font-body')
  );
  expect(bodyFont).toContain('LXGW WenKai');

  await page.locator('#font-heading-select').selectOption('smiley');
  await expect(page.locator('html')).toHaveAttribute('data-font-heading', 'smiley');
  await expect(page.locator('link[data-font-css*="smiley-sans"]')).toHaveCount(1);
  const headingFont = await page.evaluate(() =>
    getComputedStyle(document.querySelector('.post-title, .page-title, h1')).fontFamily
  );
  expect(headingFont).toContain('Smiley Sans');

  await page.locator('#font-code-select').selectOption('jetbrains-mono');
  await expect(page.locator('html')).toHaveAttribute('data-font-code', 'jetbrains-mono');
  await expect(page.locator('link[data-font-css*="jetbrains-mono"]')).toHaveCount(1);

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-font', 'lxgw');
  await expect(page.locator('html')).toHaveAttribute('data-font-heading', 'smiley');
  await expect(page.locator('html')).toHaveAttribute('data-font-code', 'jetbrains-mono');
  await expect(page.locator('link[data-font-css*="lxgw-wenkai-webfont"]')).toHaveCount(1);

  await page.evaluate(() => localStorage.setItem('resound-font', 'not-a-real-font'));
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-font', 'system');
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
