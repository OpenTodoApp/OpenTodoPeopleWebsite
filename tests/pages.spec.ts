import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// The analytics script is answered here: a check is not a visit, and needs no network.
test.beforeEach(({ context }) => context.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' })));

// Every page, at 360 and 1280 px, in light and dark: no serious or critical axe violation (WCAG 2.2 AA),
// no horizontal scroll, no error in the console (which includes anything the CSP refuses).
const pages = ['/', '/run/', '/run/install/', '/agents/', '/features/', '/learn/', '/learn/keep-in-touch/', '/learn/dinner-tonight/', '/learn/before-you-talk/', '/learn/a-present-in-time/', '/learn/from-your-contacts/', '/learn/a-few-days-in-lisbon/', '/learn/the-one-who-plays-the-sax/', '/learn/tell-your-assistant/', '/docs/', '/docs/agents-without-a-key/', '/docs/claude/', '/docs/guide/', '/docs/guide/orbit/', '/docs/guide/integrations/', '/docs/api/', '/docs/api/people/', '/support/', '/contact/', '/privacy/', '/impressum/', '/404.html', '/it/', '/it/features/', '/it/run/', '/it/support/', '/it/contact/', '/it/privacy/', '/it/impressum/', '/it/docs/guide/', '/it/docs/guide/capture/'];
for (const scheme of ['light', 'dark'] as const) {
  for (const width of [360, 1280]) {
    test.describe(`${scheme} ${width}px`, () => {
      test.use({ colorScheme: scheme, viewport: { width, height: 800 } });
      for (const path of pages) {
        test(path, async ({ page }) => {
          const errors: string[] = [];
          page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
          page.on('pageerror', (e) => errors.push(e.message));
          await page.goto(path);
          await page.emulateMedia({ reducedMotion: 'reduce' });
          const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
          const bad = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
          expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
          const scroll = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
          expect(scroll, 'horizontal scroll').toBeLessThanOrEqual(0);
          expect(errors).toEqual([]);
        });
      }
    });
  }
}

test('the menu opens without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.locator('.nav-menu summary').click();
  await expect(page.locator('.menu-panel a', { hasText: 'Run it' })).toBeVisible();
  await ctx.close();
});

test('the contact page is in the footer, and shows its address without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await ctx.newPage();
  for (const [from, name, to] of [['/docs/guide/', 'Contact', '/contact/'], ['/it/docs/guide/', 'Contatti', '/it/contact/']] as const) {
    await page.goto(from);
    await expect(page.locator('footer')).toContainText('info@open-todo.app');
    await page.locator('footer').getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL((url) => url.pathname === to);
    await expect(page.locator('main').getByRole('link', { name: 'info@open-todo.app' })).toHaveAttribute('href', 'mailto:info@open-todo.app');
  }
  await ctx.close();
});

test('the Impressum is in the footer, and shows its address without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await ctx.newPage();
  await page.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  for (const [from, to] of [['/docs/', '/impressum/'], ['/it/', '/it/impressum/']]) {
    await page.goto(from);
    await page.locator('footer').getByRole('link', { name: 'Impressum', exact: true }).click();
    await expect(page).toHaveURL((url) => url.pathname === to);
    await expect(page.locator('main')).toContainText('53757 Sankt Augustin');
    await expect(page.locator('main').getByRole('link', { name: 'info@open-todo.app' })).toHaveAttribute('href', 'mailto:info@open-todo.app');
  }
  await ctx.close();
});

test('from a page to its Italian version and back, and pages in English only say so', async ({ page }) => {
  await page.goto('/docs/guide/orbit/');
  await expect(page.locator('link[hreflang="it"]')).toHaveAttribute('href', 'https://people.open-todo.app/it/docs/guide/orbit/');
  await page.getByRole('link', { name: 'Italiano' }).click();
  await expect(page).toHaveURL(/\/it\/docs\/guide\/orbit\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(page.locator('.nav-desktop a[href="/it/docs/guide/"]')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('.nav-desktop a[href="/learn/"]')).toHaveAttribute('hreflang', 'en');
  await expect(page.locator('.nav-desktop a[href="https://open-todo.app/blog/"]')).toHaveAttribute('hreflang', 'en');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/docs\/guide\/orbit\/$/);
  await page.goto('/learn/');
  await expect(page.getByRole('link', { name: 'Italiano' })).toHaveAttribute('href', '/it/');
});

test('nothing is loaded from elsewhere but the script that counts, and no cookie is set', async ({ page, context }) => {
  const elsewhere: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1:')) elsewhere.push(r.url()); });
  for (const path of ['/', '/features/', '/learn/keep-in-touch/', '/support/']) await page.goto(path, { waitUntil: 'networkidle' });
  expect([...new Set(elsewhere.filter((u) => !u.startsWith('data:')))]).toEqual(['https://analytics.pixari.dev/script.js']);
  expect(await context.cookies()).toEqual([]);
});

test('the common events are counted, never what is copied', async ({ page }) => {
  // Links are not followed: a demo or another website is not opened by a check.
  await page.addInitScript(() => {
    const w = window as unknown as { sent: unknown[]; umami: unknown };
    w.sent = [];
    w.umami = { track: (...event: unknown[]) => w.sent.push(event) };
    document.addEventListener('click', (e) => e.preventDefault());
  });
  await page.goto('/run/');
  for (const href of ['https://demo-people.open-todo.app', 'https://open-todo.app/', 'https://buymeacoffee.com/pixari', 'https://github.com/OpenTodoApp/OpenTodo', '/privacy/']) {
    await page.evaluate((to) => {
      const a = Object.assign(document.createElement('a'), { href: to });
      document.body.append(a);
      a.click();
    }, href);
  }
  await page.evaluate(() => {
    getSelection()!.selectAllChildren(document.querySelector('pre')!);
    document.dispatchEvent(new ClipboardEvent('copy'));
  });
  expect(await page.evaluate(() => (window as unknown as { sent: unknown[] }).sent)).toEqual([
    ['cta-demo', { app: 'people' }],
    ['app-switch', { to: 'opentodo' }],
    ['cta-coffee', {}],
    ['cta-github', { path: '/OpenTodoApp/OpenTodo' }],
    ['install-copy', {}],
  ]);
});
