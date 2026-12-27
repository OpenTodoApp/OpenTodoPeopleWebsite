// The pictures of the app for the site: starts a real OpenTodo People with the demo's invented people and one that belongs to
// somebody, and photographs their screens at 2x, in light and dark, into src/assets/shots/<name>-<light|dark>.png, and
// <name>-it-<light|dark>.png in Italian. The demo's line at the top of the page is hidden; nothing else is changed.
//
// phone-* and wide-* are for Home and Features, learn-* and wide-* for Learn.
//
//   OTPE_BIN=/path/to/opentodopeople node scripts/app-shots.mjs [name ...]
//
// Build the app first, in OpenTodoPeople: (cd web && npm ci && npm run build) && go build -o /tmp/opentodopeople ./cmd/opentodopeople
// SHOT_LANG=it takes the Italian ones; without it, the English ones. SCHEME=light takes only the light ones, to try a scene out.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium } from '@playwright/test';

const bin = process.env.OTPE_BIN;
if (!bin) throw new Error('OTPE_BIN: the path of the app to photograph (see the top of this file)');
const lang = process.env.SHOT_LANG === 'it' ? 'it' : 'en';
const only = process.argv.slice(2);
const out = path.resolve('src/assets/shots');
fs.mkdirSync(out, { recursive: true });
const PORT = Number(process.env.PORT ?? 4411); // two runs at once need ports of their own, two each
const DEMO = `http://127.0.0.1:${PORT}`;
const OWN = `http://127.0.0.1:${PORT + 1}`;
const OWNER = { code: 'sample-setup-code', name: 'Robin', email: 'robin@example.com', password: 'a long sample password' };

/** What the scenes look for and write, in each language. */
const W = {
  en: {
    dinner: 'Dinner with Nina yesterday, I’ll send her the recipe by Friday. Next time ask about the exam',
    did: 'I did',
    plan: 'Plan to meet',
    life: 'Their life',
    years: 'In other years',
  },
  it: {
    dinner: 'Cena con Nina ieri, le mando la ricetta entro venerdì. La prossima volta chiedi dell’esame',
    did: 'Fatto',
    plan: 'Organizza un incontro',
    life: 'La sua vita',
    years: 'In altri anni',
  },
}[lang];
const PHONE = { width: 390, height: 780 };
const WIDE = { width: 1280, height: 800 };
const field = (page) => page.locator('main textarea').first();
const down = (y) => (page) => page.evaluate((to) => window.scrollTo(0, to), y);
/** The same on a computer, where the page scrolls inside the window. */
const along = (y) => (page) => page.locator('main').evaluate((m, to) => { (m.closest('[class*=overflow]') ?? m).scrollTop = to; m.scrollTop = to; }, y);
/** A part of the page by its title, with a little of what is over it. */
const to = (page, title) => page.locator('main').getByRole('heading', { name: title, exact: true }).evaluate((h) => { h.style.scrollMarginTop = '90px'; h.scrollIntoView(); });
const plan = async (page) => { await page.locator('main button[aria-haspopup=menu]').last().click(); await page.getByRole('menuitem', { name: W.plan }).click(); await page.waitForTimeout(500); };
/** [name, size, address, what to do there, the server]. */
const SCENES = [
  ['wide-today', WIDE, '/'],
  ['phone-today', PHONE, '/'],
  ['wide-person', WIDE, '/people/1'],
  ['phone-person', PHONE, '/people/1'],
  ['wide-talk', WIDE, 'Yusuf Demir/talk'],
  ['phone-talk', PHONE, 'Yusuf Demir/talk'],
  ['phone-plan', PHONE, 'Yusuf Demir', plan],
  ['wide-orbit', WIDE, '/orbit'],
  ['phone-orbit', PHONE, '/orbit'],
  ['wide-people', WIDE, '/people'],
  ['wide-places', WIDE, '/places'],
  ['phone-places', PHONE, '/places'],
  ['phone-promises', PHONE, '/promises'],
  ['phone-circles', PHONE, '/circles'],
  ['wide-search', WIDE, '/search?q=lisbon'],
  ['phone-search', PHONE, lang === 'it' ? '/search?q=circle%3Aamici' : '/search?q=circle%3Afriends'],
  ['phone-tidy', PHONE, '/tidy'],
  ['wide-tidy', WIDE, '/tidy'],
  ['phone-capture', PHONE, '/', async (page) => { await field(page).fill(W.dinner); await page.waitForTimeout(1200); }],
  ['wide-capture', WIDE, '/', async (page) => { await field(page).fill(W.dinner); await page.waitForTimeout(1200); }],
  ['phone-coming', PHONE, '/', down(720)],
  ['phone-story', PHONE, '/people/1', down(760)],
  ['wide-story', WIDE, '/people/1', along(460)],
  ['wide-diary', WIDE, '/diary'],
  ['wide-album', WIDE, '/diary?only=photos'],
  ['phone-life', PHONE, '/people/1', (page) => to(page, W.life)],
  ['phone-memories', PHONE, '/', (page) => to(page, W.years)],
  ['wide-memories', WIDE, '/', (page) => to(page, W.years)],
  ['phone-close', PHONE, '/close'],
  ['phone-data', PHONE, '/settings/data'],
  ['phone-themes', PHONE, '/settings/appearance'],
  ['phone-page', PHONE, '/settings/page', undefined, 'own'],
  ['phone-contacts', PHONE, '/settings/contacts', undefined, 'own'],
  ['phone-calendars', PHONE, '/settings/calendars', undefined, 'own'],
  ['wide-opentodo', WIDE, '/settings/opentodo', undefined, 'own'],
  ['phone-opentodo', PHONE, '/settings/opentodo', undefined, 'own'],
  ['phone-notifications', PHONE, '/settings/notifications', undefined, 'own'],
  ['wide-apps', WIDE, '/settings/tokens', undefined, 'own'],
  ['learn-plan', WIDE, 'Yusuf Demir', plan],
  ['learn-coming', WIDE, '/', along(620)],
  ['learn-circles', WIDE, '/circles'],
  ['learn-promises', WIDE, '/promises'],
  ['learn-sax', WIDE, '/search?q=sax'],
  ['learn-gifts', WIDE, '/people/1', along(330)],
  ['learn-data', WIDE, '/settings/data'],
  ['learn-contacts', WIDE, '/settings/contacts', undefined, 'own'],
  ['learn-page', WIDE, '/settings/page', undefined, 'own'],
  // Last: it changes the sandbox the others share.
  ['phone-hello', PHONE, '/', async (page) => { await page.getByRole('button', { name: W.did }).first().click(); await page.waitForTimeout(700); }],
  ['learn-hello', WIDE, '/', async (page) => { await page.getByRole('button', { name: W.did }).first().click(); await page.waitForTimeout(700); }],
  ['learn-history', WIDE, '/tidy'],
].filter(([name]) => (only.length ? only.includes(name) : lang === 'en' || !name.startsWith('learn-'))); // Learn is in English

const servers = [];
process.on('exit', () => servers.forEach((s) => s.app.kill()));
const start = async (url, env) => {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'people-shots-'));
  const app = spawn(bin, { stdio: 'ignore', env: { PATH: process.env.PATH, HOME: data, OTPE_DATA_DIR: data, OTPE_ADDR: url.slice(7), OTPE_BACKUPS: '0', ...env } });
  servers.push({ app, data });
  for (let i = 0; i < 100; i++) {
    if (await fetch(`${url}/readyz`).then((r) => r.ok, () => false)) return;
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`waited 10 s for ${url}`);
};
await Promise.all([start(DEMO, { OTPE_DEMO: 'true' }), start(OWN, { OTPE_SETUP_CODE: OWNER.code })]);
const made = await fetch(`${OWN}/api/v1/setup`, { method: 'POST', headers: { Origin: OWN, 'Content-Type': 'application/json' }, body: JSON.stringify(OWNER) });
if (!made.ok) throw new Error(`the account: ${made.status}`);
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const failed = [];
/** An address, or the page of someone by their name. */
const place = async (ctx, address) => {
  if (address.startsWith('/')) return address;
  const [name, more] = address.split('/');
  const { people } = await (await ctx.request.get('/api/v1/people')).json();
  return `/people/${people.find((p) => p.name === name).id}${more ? `/${more}` : ''}`;
};
try {
  for (const colorScheme of process.env.SCHEME ? [process.env.SCHEME] : ['light', 'dark']) {
    // One sandbox and one sign-in for all the scenes: the app limits how many of each a minute.
    const inside = {};
    for (const url of [DEMO, OWN]) {
      const ctx = await browser.newContext({ baseURL: url, extraHTTPHeaders: { Origin: url } });
      const r = await (url === OWN ? ctx.request.post('/api/v1/signin', { data: { email: OWNER.email, password: OWNER.password } }) : ctx.request.post(`/api/v1/demo?lang=${lang}`));
      if (!r.ok()) throw new Error(`${url}: ${r.status()}`);
      inside[url] = await ctx.storageState();
      await ctx.close();
    }
    for (const [name, viewport, address, act, on] of SCENES) {
      const url = on ? OWN : DEMO;
      const phone = viewport === PHONE;
      const ctx = await browser.newContext({ baseURL: url, viewport, deviceScaleFactor: 2, colorScheme, isMobile: phone, hasTouch: phone, locale: lang === 'it' ? 'it-IT' : 'en-GB', storageState: inside[url], serviceWorkers: 'block', reducedMotion: 'reduce', extraHTTPHeaders: { Origin: url } });
      try {
        const page = await ctx.newPage();
        page.setDefaultTimeout(5000);
        await page.goto(await place(ctx, address));
        await page.waitForTimeout(600);
        await page.evaluate(() => document.querySelectorAll('p[role=status].bg-info-soft').forEach((p) => { p.style.display = 'none'; }));
        await act?.(page);
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(out, `${name}${lang === 'it' ? '-it' : ''}-${colorScheme}.png`) });
      } catch (e) {
        failed.push(`${name} ${colorScheme}: ${String(e.message).split('\n')[0]}`);
      } finally {
        await ctx.close();
      }
    }
  }
} finally {
  await browser.close();
  for (const s of servers) { s.app.kill(); fs.rmSync(s.data, { recursive: true, force: true }); }
}
if (failed.length) { console.error(failed.join('\n')); process.exit(1); }
console.log(`${SCENES.length} screens, ${lang}`);
