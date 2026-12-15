// @ts-check
const { test, expect } = require('@playwright/test');
const { PNG } = require('pngjs');

test.beforeEach(async ({ context }) => {
  await context.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (route) =>
    route.fulfill({ status: 200, contentType: 'application/javascript', body: '' })
  );
});

function screenshotStats(buffer) {
  const png = PNG.sync.read(buffer);
  let lum = 0;
  let sat = 0;
  let count = 0;
  for (let i = 0; i < png.data.length; i += 4) {
    const r = png.data[i];
    const g = png.data[i + 1];
    const b = png.data[i + 2];
    const a = png.data[i + 3];
    if (!a) continue;
    lum += 0.2126 * r + 0.7152 * g + 0.0722 * b;
    sat += Math.max(r, g, b) - Math.min(r, g, b);
    count++;
  }
  return { luminance: lum / count, saturation: sat / count };
}

test('visual regression: light, dark and e-ink palettes render distinct tokens', async ({ page }, testInfo) => {
  await page.goto('/en/about/');
  const target = page.locator('.page');
  await expect(target).toBeVisible();

  async function capture(palette, theme) {
    await page.evaluate(({ palette, theme }) => {
      document.documentElement.setAttribute('data-palette', palette);
      document.documentElement.setAttribute('data-theme', theme);
    }, { palette, theme });
    await page.waitForTimeout(120);
    const buffer = await target.screenshot();
    return { buffer, stats: screenshotStats(buffer) };
  }

  const light = await capture('inkandcoin', 'light');
  const dark = await capture('inkandcoin', 'dark');
  const einkLight = await capture('eink', 'light');
  const einkDark = await capture('eink', 'dark');

  // Light pages must be substantially brighter than dark pages.
  expect(light.stats.luminance - dark.stats.luminance).toBeGreaterThan(70);
  expect(einkLight.stats.luminance - einkDark.stats.luminance).toBeGreaterThan(70);

  // E-ink must be monochrome (antialiasing allowed).
  expect(einkLight.stats.saturation).toBeLessThan(4);
  expect(einkDark.stats.saturation).toBeLessThan(4);

  await testInfo.attach('home-light-inkandcoin.png', { body: light.buffer, contentType: 'image/png' });
  await testInfo.attach('home-dark-inkandcoin.png', { body: dark.buffer, contentType: 'image/png' });
  await testInfo.attach('home-light-eink.png', { body: einkLight.buffer, contentType: 'image/png' });
  await testInfo.attach('home-dark-eink.png', { body: einkDark.buffer, contentType: 'image/png' });
});
