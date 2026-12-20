import { expect, test } from '@playwright/test';

const url = process.env.STUDIO_TEST_URL || 'http://127.0.0.1:3000/';

test('点击方块后跟随落点，放置完成后可从新位置再次抓取', async ({ page }) => {
  await page.goto(url);
  const cube = page.getByRole('button', { name: '抓取橙色方块' });
  const status = page.locator('#arm-help');
  await expect(cube).toBeVisible();
  const before = (await cube.boundingBox())!;
  await cube.click();
  await expect(status).toContainText('已抓取');
  const canvas = page.getByRole('group', { name: 'Franka 抓放工作台' });
  const box = (await canvas.boundingBox())!;
  const spot = { x: box.width * 0.75, y: box.height * 0.79 };
  await canvas.hover({ position: spot });
  await canvas.click({ position: spot });
  await expect(status).toContainText('方块已放置');
  expect(Math.abs((await cube.boundingBox())!.x - before.x)).toBeGreaterThan(10);
  await cube.click();
  await canvas.click({
    position: { x: box.width * 0.55, y: box.height * 0.82 },
  });
  await expect(status).toContainText('方块已放置');
  await expect(cube).toBeVisible();
});

test('减少动态效果时仍可用键盘抓取和放置', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(url);
  const cube = page.getByRole('button', { name: '抓取橙色方块' });
  await cube.press('Enter');
  await expect(page.locator('#arm-help')).toContainText('已抓取');
  const canvas = page.getByRole('group', { name: 'Franka 抓放工作台' });
  await expect(canvas).toBeFocused();
  await canvas.press('ArrowRight');
  await canvas.press('Enter');
  await expect(page.locator('#arm-help')).toContainText('方块已放置');
  await expect(cube).toBeVisible();
});

test('手机可轻点方块再轻点台面放置', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  try {
    const page = await context.newPage();
    await page.goto(url);
    const cube = page.getByRole('button', { name: '抓取橙色方块' });
    await cube.tap();
    const table = page.getByRole('group', { name: 'Franka 抓放工作台' });
    const box = (await table.boundingBox())!;
    await table.tap({ position: { x: box.width * 0.75, y: box.height * 0.8 } });
    await expect(page.locator('#arm-help')).toContainText('方块已放置');
  } finally {
    await context.close();
  }
});

test('斜视工作台只接受桌面上的落点，放下后仍能播放演示', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(url);
  const cube = page.getByRole('button', { name: '抓取橙色方块' });
  const canvas = page.getByRole('group', { name: 'Franka 抓放工作台' });
  const status = page.locator('#arm-help');
  await cube.click();
  await expect(status).toContainText('已抓取');
  const box = (await canvas.boundingBox())!;
  await canvas.click({ position: { x: box.width * 0.85, y: box.height * 0.15 } });
  await expect(status).toContainText('已抓取');
  await canvas.click({ position: { x: box.width * 0.55, y: box.height * 0.82 } });
  await expect(status).toContainText('方块已放置');
  const before = (await cube.boundingBox())!;
  await page.getByRole('button', { name: '播放抓放演示' }).click();
  await expect
    .poll(async () => (await cube.boundingBox())?.x ?? 0)
    .toBeGreaterThan(before.x + 10);
});

test('三维场景加载失败时保留同视角预览', async ({ page }) => {
  await page.route('**/franka-panda.glb', (route) => route.abort());
  await page.goto(url);
  await expect(page.locator('#arm-help')).toContainText('无法加载三维演示');
  const poster = page.locator('.scene-poster');
  await expect(poster).toBeVisible();
  await expect
    .poll(() =>
      poster.evaluate((img: HTMLImageElement) => img.naturalWidth / img.naturalHeight),
    )
    .toBeCloseTo(1.49);
});
