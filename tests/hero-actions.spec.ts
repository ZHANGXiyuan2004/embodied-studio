import { expect, test } from '@playwright/test';

const url = process.env.STUDIO_TEST_URL || 'http://127.0.0.1:3000/';

test('标题在手机、平板和桌面都保持一行，且落在标题栏内', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(url);
  const title = page.getByRole('heading', { level: 1, name: '行知具身工作室' });
  for (const width of [320, 390, 700, 701, 950, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const fits = await title.evaluate((h1) => {
      const range = document.createRange();
      const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
      const box = h1.parentElement!.getBoundingClientRect();
      const lines = new Set<number>();
      for (let text = walker.nextNode(); text; text = walker.nextNode()) {
        if (!text.textContent?.trim()) continue;
        range.selectNodeContents(text);
        for (const rect of range.getClientRects()) {
          if (rect.right > box.right + 1 || rect.left < box.left - 4) return false;
          lines.add(Math.round(rect.top));
        }
      }
      return lines.size === 1;
    });
    expect(fits, String(width)).toBe(true);
  }
});

test('首页按钮共享高亮，悬停和键盘操作时文字与伙伴标识保持原位', async ({ page }) => {
  await page.goto(url);
  const actions = page.locator('.hero-actions .hero-action');
  const highlight = page.locator('.hero-copy .action-highlight');
  const browse = page.getByRole('link', { name: '浏览社团' });
  const contact = page.getByRole('button', { name: '联系我们' });
  const firstBox = (await browse.boundingBox())!;
  const secondBox = (await contact.boundingBox())!;
  expect(firstBox.width).toEqual(secondBox.width);
  expect(firstBox.height).toEqual(secondBox.height);
  for (const action of await actions.all()) {
    const label = action.locator('.action-label');
    const resting = await action.boundingBox();
    const text = await label.boundingBox();
    await action.hover();
    await expect(action).toHaveAttribute('data-active', 'true');
    await expect(highlight).toHaveCSS('opacity', '1');
    await expect.poll(async () => {
      const box = (await highlight.boundingBox())!;
      return Math.max(Math.abs(box.x - resting!.x), Math.abs(box.width - resting!.width));
    }).toBeLessThan(0.5);
    expect(await action.boundingBox()).toEqual(resting);
    expect(await label.boundingBox()).toEqual(text);
  }
  await page.mouse.move(0, 0);
  await expect(highlight).toHaveCount(0);
  await browse.press('Tab');
  await expect(contact).toBeFocused();
  await expect(contact).toHaveAttribute('data-active', 'true');
  await expect(highlight).toHaveCSS('opacity', '1');
  await expect(contact.locator('.action-label')).toHaveCSS('translate', 'none');

  const partner = page.locator('#partners a').first();
  await partner.scrollIntoViewIfNeeded();
  const contents = partner.locator('img, .action-label');
  const positions = () => contents.evaluateAll(els => els.map(el => el.getBoundingClientRect().y));
  const before = await positions();
  await partner.hover();
  await expect.poll(() => partner.locator('svg g').first().evaluate(
    el => new DOMMatrix(getComputedStyle(el).transform).e,
  )).toBeGreaterThan(1);
  await expect.poll(() => partner.locator('.action-label').evaluate(
    el => new DOMMatrix(getComputedStyle(el, '::after').transform).a,
  )).toBe(1);
  expect(await positions()).toEqual(before);
});

test('触屏点按后不残留悬停高亮', async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } });
  try {
    await page.goto(url);
    await page.locator('.intro-trigger').tap();
    await expect(page.locator('.intro-panel')).toHaveCSS('opacity', '1');
    await expect(page.locator('.hero-copy .action-highlight')).toHaveCount(0);
  } finally {
    await page.close();
  }
});

test('项目标题、社区投稿及内页链接复用同一条居中展开的下划线', async ({ page }) => {
  test.setTimeout(60_000);
  for (const [path, selectors] of [
    ['', ['.project-card h4', '#projects .text-link', '.output-label', '.footer .link-underline']],
    ['projects/agibot-x2/', ['.back .link-underline', '.solid .link-underline']],
    ['license/', ['.text-link']],
  ] as const) {
    await page.goto(new URL(path, url).href);
    for (const selector of selectors) {
      const lines = page.locator(selector);
      await expect(lines.first()).toBeAttached();
      for (const line of await lines.all()) {
        const scale = () => line.evaluate(el => new DOMMatrix(getComputedStyle(el, '::after').transform).a);
        await line.hover();
        await expect.poll(scale).toBe(1);
        const center = await line.evaluate(el => {
          const lineStyle = getComputedStyle(el, '::after');
          return parseFloat(lineStyle.transformOrigin) / parseFloat(lineStyle.width);
        });
        expect(center).toBeCloseTo(0.5);
        await page.mouse.move(0, 0);
        await expect.poll(scale).toBe(0);
      }
    }
  }
});

test('桌面简介上移展开且项目位置不变，手机简介原位向下展开', async ({ page }) => {
  for (const width of [1280, 1024, 701, 700, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url);
    const intro = page.getByRole('button', { name: '工作室简介' });
    const body = page.locator('.studio-intro');
    for (const action of await page.locator('.hero-actions .hero-action').all()) {
      await expect(action).toHaveCSS('border-width', '0px');
      await action.hover();
      expect(await action.evaluate(el => getComputedStyle(el, '::before').content)).toBe('none');
    }
    await expect(intro).toHaveAttribute('aria-expanded', 'false');
    await expect(body).toBeHidden();
    const header = page.locator('.hero-kicker, .hero-title, .hero-actions .hero-action');
    const positions = () => header.evaluateAll(els => els.map(el => el.getBoundingClientRect().top));
    const layout = () => page.locator('#studio, .arm-scene, #projects').evaluateAll(els =>
      els.map(el => {
        const { top, height } = el.getBoundingClientRect();
        return [top, height];
      }),
    );
    const resting = await layout();
    const initial = await positions();
    const initialBottom = (await intro.boundingBox())!.y + (await intro.boundingBox())!.height;
    await intro.press('Enter');
    await expect(intro).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.hero-copy').getByRole('region', { name: '工作室简介' })).toBeVisible();
    await expect(page.locator('.intro-panel')).toHaveCSS('opacity', '1');
    const expanded = await positions();
    const open = await layout();
    const text = (await body.boundingBox())!;
    const heading = (await page.locator('.hero-title span span').boundingBox())!;
    expect(text.x).toBeCloseTo(heading.x, 1);
    expect(text.width).toBeCloseTo(heading.width, 1);
    expect(text.y + text.height).toBeGreaterThan(initialBottom);
    if (width > 700) {
      expect(open, String(width)).toEqual(resting);
      const rise = initial[0] - expanded[0];
      expect(rise).toBeGreaterThan(12);
      expanded.forEach((top, i) => expect(initial[i] - top).toBeCloseTo(rise, 1));
      expect(text.y + text.height).toBeLessThan(open[2][0]);
    } else {
      expect(expanded).toEqual(initial);
      expect(open[1][0] - resting[1][0]).toBeCloseTo(text.height, 1);
      expect(open[2][0] - resting[2][0]).toBeCloseTo(text.height, 1);
      expect(text.y + text.height).toBeLessThan(open[1][0]);
    }
    expect(expanded[0]).toBeGreaterThanOrEqual(resting[0][0]);
    await intro.press('Space');
    await expect(intro).toHaveAttribute('aria-expanded', 'false');
    await expect(body).toBeHidden();
    await expect.poll(positions).toEqual(initial);
    expect(await layout(), String(width)).toEqual(resting);
  }
});

test('桌面简介展开和收起时标题不反跳，正文始终紧跟按钮', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(url);
  await expect(page.locator('.hero-title span span')).toHaveCSS('opacity', '1');
  const closedTop = (await page.locator('.hero-title').boundingBox())!.y;
  const projectsTop = (await page.locator('#projects').boundingBox())!.y;
  for (const opening of [true, false]) {
    const frames = await page.evaluate(async () => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      const panel = document.querySelector('.intro-panel')!;
      document.querySelector<HTMLButtonElement>('.intro-trigger')!.click();
      const frames = [];
      do {
        await new Promise(requestAnimationFrame);
        const { top, height } = panel.getBoundingClientRect();
        frames.push({
          title: box('.hero-title').top,
          progress: Number(getComputedStyle(panel).opacity),
          height,
          gap: top - box('.hero-actions').bottom,
          projects: box('#projects').top,
        });
      } while (document.querySelector('.hero-composition')!.getAnimations({ subtree: true }).length);
      return frames;
    });
    expect(frames.some(f => f.progress > 0 && f.progress < 1)).toBe(true);
    expect(frames.at(-1)!.progress).toBe(opening ? 1 : 0);
    for (const [i, frame] of frames.entries()) {
      const previous = frames[i - 1]?.progress ?? (opening ? 0 : 1);
      expect((frame.progress - previous) * (opening ? 1 : -1)).toBeGreaterThanOrEqual(0);
      expect(frame.title).toBeCloseTo(closedTop - frame.progress * frame.height / 2, 1);
      expect(frame.gap).toBeCloseTo(0, 1);
      expect(frame.projects).toBe(projectsTop);
    }
  }
});

test('项目画廊按主题展示，实拍、产品图、论文插图和仿真封面均可加载', async ({ page }) => {
  await page.goto(url + '#projects');
  const gallery = page.getByRole('region', { name: '项目展示' });
  await expect(gallery.getByRole('heading', { level: 3 })).toHaveText([
    'Demo 任务演示', 'DIY 自主开发',
  ]);
  await expect(gallery.locator('#demo .project-card h4')).toHaveText([
    '智元机器人共建项目', 'Fast-WAM × LIBERO', 'TacCoRL 触觉反馈', 'LingBot-VA × UR5',
  ]);
  await expect(gallery.locator('#diy .project-card h4')).toHaveText([
    '导航跟拍机器人 DIY', '轮式手机壳机器人', '中国移动「掌心云伴」', '14 自由度灵巧手',
  ]);
  await gallery.getByRole('link', { name: '跳到 DIY 自主开发' }).click();
  await expect(page).toHaveURL(url + '#diy');
  await expect(gallery.locator('#diy-title')).toBeInViewport();
  await expect.poll(() => gallery.locator('.project-photo').evaluateAll(
    (images) => images.filter(img => img instanceof HTMLImageElement && img.naturalWidth && img.alt).length,
  )).toBe(9);
  await expect(page.getByText(/图片预留位|待填写|成员 A/)).toHaveCount(0);
});

test('合作伙伴的标识均已加载，链接指向相应机构或报道', async ({ page }) => {
  await page.goto(url);
  const partners = page.locator('#partners');
  await expect(page.locator('#mentors')).toHaveCount(0);
  await expect(page.locator('main h2')).toHaveText(['项目展示', '活动举办', '内容产出', '合作伙伴']);
  await expect(page.getByText(/合作伙伴待补充|教师姓名待填写/)).toHaveCount(0);
  for (const [name, href] of [
    ['智元机器人', 'https://www.agibot.com/'],
    ['阿里云', 'https://www.aliyun.com/'],
    ['Xbotics 社区', 'https://github.com/Xbotics-Embodied-AI-club'],
    ['舜行奇点', 'https://ori.hangzhou.com.cn/ornews/content/2026-09/30/content_9325259.htm'],
    ['电子科技大学立人班', 'https://news.uestc.edu.cn/info/1004/37771.htm'],
    ['电子科技大学英才科协', 'https://news.uestc.edu.cn/info/1004/2696.htm'],
  ]) {
    const link = partners.getByRole('link', { name });
    await expect(link).toHaveAttribute('href', href);
    await expect.poll(() => link.locator('img').evaluate(
      (img: HTMLImageElement) => img.naturalWidth,
    )).toBeGreaterThan(0);
  }
});

test('悬停内容产出的说明文字时，左侧图标动一次后复位，标题不移动', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(url + '#outputs');
  const links = page.locator('.resource-link');
  await expect(links).toHaveCount(3);
  for (const link of await links.all()) {
    const label = link.locator('.output-label');
    await link.scrollIntoViewIfNeeded();
    const before = await label.boundingBox();
    await link.locator('.output-body').hover();
    const frames = await label.evaluate(async el => {
      const strokes = [...el.querySelectorAll('svg path, svg circle')];
      const frames = [];
      const start = performance.now();
      do {
        await new Promise(requestAnimationFrame);
        const moving = strokes.some(stroke => {
          const style = getComputedStyle(stroke);
          return Number(style.opacity) < 0.99 || Math.abs(new DOMMatrix(style.transform).f) > 0.01;
        });
        frames.push({ moving, y: el.getBoundingClientRect().y });
      } while (performance.now() - start < 550);
      return frames;
    });
    expect(frames.some(f => f.moving)).toBe(true);
    expect(frames.at(-1)!.moving).toBe(false);
    expect(frames.every(f => f.y === before!.y)).toBe(true);
  }
});

test('内容产出直接链接到指定飞书文档，旧章节链接仍可用', async ({ page }) => {
  await page.goto(new URL('#notes', url).href);
  const section = page.getByRole('region', { name: '内容产出', exact: true });
  await expect(section.getByRole('heading', { name: '内容产出' })).toBeInViewport();
  await expect(section.getByRole('link')).toHaveCount(3);
  for (const [name, token] of [
    ['具身智能入门教程', 'Qx8kwPDWGiF9ZYkjjWLcQLibnSe'],
    ['共建知识库', 'MWBpwbiTeipH5EkWVzsc1CO3nQb'],
    ['大群干货总结', 'IoCdwFVjZiLP9LkH4cncNfTFnlb'],
  ]) {
    const link = section.getByRole('link', { name, exact: true });
    await expect(link).toHaveAttribute('href', 'https://aq9xx9qvcb.feishu.cn/wiki/' + token);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
});

test('活动预告保留暂定时间，真机展示链接返回智元项目', async ({ page }) => {
  await page.goto(url + '#events');
  const section = page.getByRole('region', { name: '活动举办' });
  await expect(section.getByRole('article')).toHaveCount(2);
  await expect(section.getByRole('article').first()).toContainText('2026 年 12 月底暂定');
  await expect(section.getByRole('article').last()).toContainText('2027 年春学期暂定');
  await section.getByRole('link', { name: '查看共建项目' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('智元机器人共建项目');
});

test('浏览社团打开协会官网，联系我们复制工作室微信号', async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', '通过浏览器剪贴板权限验证复制结果');
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], {
    origin: new URL(url).origin,
  });
  await page.goto(url);
  await expect(page.getByRole('link', { name: '浏览社团' })).toHaveAttribute(
    'href',
    'https://uestc-ia.github.io/',
  );
  const contact = page.getByRole('button', { name: '联系我们' });
  await page.setViewportSize({ width: 320, height: 844 });
  const projects = page.locator('#projects');
  const before = await projects.boundingBox();
  await contact.click();
  await expect(contact).toHaveText('已复制微信号');
  await expect(page.locator('.hero-copy [role="status"]')).toHaveText('已复制微信号');
  expect(await projects.boundingBox()).toEqual(before);
  expect((await contact.boundingBox())!.y).toEqual((await page.locator('.intro-trigger').boundingBox())!.y);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'DeepSeekv4flash0731',
  );
});

test('实验统计与日志一致，触觉项目附有演示和论文来源', async ({ page }) => {
  for (const [slug, results, log] of [
    ['fast-wam', ['97.4%', '99.8%', '96.6%', '94.8%'], 'tasks.csv'],
    ['lingbot-ur5', ['100%', '85%', '65%'], 'trials.csv'],
  ] as const) {
    await page.goto(new URL('projects/' + slug + '/', url).href);
    await expect(page.locator('.result-row strong')).toHaveText([...results]);
    await expect(page.locator('.detail-actions a[href$="' + log + '"]')).toHaveCount(1);
  }
  await page.goto(new URL('projects/tactile/', url).href);
  await expect(page.getByRole('link', { name: 'TacCoRL 项目与演示', exact: true })).toHaveAttribute(
    'href', 'https://tac-corl.github.io/',
  );
  await expect(page.getByRole('link', { name: '阅读论文' })).toHaveAttribute(
    'href', 'https://tac-corl.github.io/assets/TacCoRL_260911.pdf',
  );
});

test('Fast-WAM 两段对照录像保留双视角封面和原始录像链接', async ({ page }) => {
  await page.goto(new URL('projects/fast-wam/', url).href);
  const figures = page.locator('.media-gallery figure');
  await expect(figures).toHaveCount(2);
  for (const [i, file] of ['moka-pots.mp4', 'mug-pudding.mp4'].entries()) {
    const figure = figures.nth(i);
    const href = 'https://github.com/fengyixun666/Fast-WAM-LIBERO/blob/main/assets/media/' + file;
    await expect(figure.getByRole('link', { name: '查看对照录像' })).toHaveAttribute('href', href);
    await expect(figure.locator('a:has(img)')).toHaveAttribute('href', href);
    await figure.locator('img').evaluate((img: HTMLImageElement) => img.decode());
  }
});
