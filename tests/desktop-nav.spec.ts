import { expect, test } from '@playwright/test';

test('从项目展示点击内容产出，下划线在滚动期间不会折返', async ({ page }) => {
  await page.setViewportSize({ width: 1250, height: 740 });
  await page.goto(
    (process.env.STUDIO_TEST_URL || 'http://127.0.0.1:3000/') + '#projects',
  );
  const nav = page.locator('#nav-links');
  const projects = nav.getByRole('link', { name: '项目展示' });
  const outputs = nav.getByRole('link', { name: '内容产出' });
  const line = outputs.locator('.link-underline');
  await expect(projects).toHaveAttribute('aria-current', 'location');
  const highlight = nav.locator('.action-highlight');
  await expect(highlight).toHaveCSS('opacity', '1');
  const surface = await highlight.elementHandle();
  await outputs.hover();
  await expect.poll(async () => Math.abs(
    (await highlight.boundingBox())!.x - (await outputs.boundingBox())!.x,
  )).toBeLessThan(0.5);
  expect(await highlight.evaluate((node, initial) => node === initial, surface)).toBe(true);
  await expect.poll(() => line.evaluate(el =>
    new DOMMatrix(getComputedStyle(el, '::after').transform).a,
  )).toBe(1);
  // During the scroll the destination's underline must stay fully expanded.
  const [minimumScale] = await Promise.all([
    line.evaluate(el => new Promise<number>(resolve => {
      const start = performance.now();
      let minimum = 1;
      function sample(now: number) {
        minimum = Math.min(minimum, new DOMMatrix(getComputedStyle(el, '::after').transform).a);
        if (now - start < 900) requestAnimationFrame(sample);
        else resolve(minimum);
      }
      requestAnimationFrame(sample);
    })),
    outputs.click(),
  ]);
  expect(minimumScale).toBe(1);
  await expect(outputs).toHaveAttribute('aria-current', 'location');

  await expect(nav.getByRole('link')).toHaveText(['项目展示', '活动举办', '内容产出', '合作伙伴']);
  await nav.getByRole('link', { name: '活动举办' }).click();
  await nav.getByRole('link', { name: '合作伙伴' }).click();
  await expect(nav.getByRole('link', { name: '合作伙伴' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  // The active link changes immediately, before the browser finishes its smooth scroll.
  await expect.poll(() => page.evaluate(
    () => document.documentElement.scrollHeight - innerHeight - scrollY,
  )).toBeLessThan(2);
  await page.mouse.move(500, 450);
  const height = await page.locator('body').evaluate(el => el.scrollHeight);
  await page.mouse.wheel(0, -height);
  await expect(nav.locator('[aria-current]')).toHaveCount(0);
  await expect(nav.locator('[data-active="true"]')).toHaveCount(0);
});
