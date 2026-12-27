// Draws public/og.png, the 1200x630 card that link previews show, and public/apple-touch-icon.png: the ecosystem's marks, the name and
// the line. Run it when the name or the line change: node scripts/og.mjs
import { chromium } from '@playwright/test';
import fs from 'node:fs';

const font = fs.readFileSync(new URL('../public/fonts/InterVariable-latin.woff2', import.meta.url)).toString('base64');
const frame = (inner) => `<svg width="56" height="56" viewBox="230 230 1472 1472" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M645 362h763a162 162 0 0 1 162 162v762" stroke="#0f7a5f" stroke-width="161"/><path d="M362 645v763a162 162 0 0 0 162 162h762" stroke="#0f172a" stroke-width="161"/>${inner}</svg>`;
const mark = frame('<circle cx="966" cy="742" r="146" fill="#12b886"/><path d="M690 1268a276 244 0 0 1 552 0" stroke="#12b886" stroke-width="130"/>');
const otd = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11.5 4.5 13v4.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V13L18 11.5" stroke="#0f172a"/><path d="m8 8 4 4 7.5-7.5" stroke="#047857"/></svg>';
const html = `<!doctype html><html><head><style>
@font-face { font-family: I; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900; }
body { margin: 0; width: 1200px; height: 630px; font-family: I; background: #f8fafc; color: #0f172a; display: flex; flex-direction: column; justify-content: center; padding: 0 96px; box-sizing: border-box; }
.top { display: flex; align-items: center; gap: 12px; font-size: 26px; color: #475569; margin-bottom: 56px; }
.name { display: flex; align-items: center; gap: 22px; font-size: 40px; font-weight: 650; letter-spacing: -0.02em; }
.name b { color: #047857; font-weight: 650; }
h1 { font-size: 78px; line-height: 1.04; letter-spacing: -0.04em; margin: 28px 0 0; font-weight: 700; max-width: 15ch; }
.url { position: absolute; bottom: 56px; right: 96px; font-size: 26px; color: #475569; }
</style></head><body>
<div class="top">${otd}<span>An app of the <strong style="color:#0f172a">OpenTodo</strong> ecosystem</span></div>
<div class="name">${mark}<span>OpenTodo <b>People</b></span></div>
<h1>The people who matter, remembered.</h1>
<div class="url">people.open-todo.app</div>
</body></html>`;
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: 'public/og.png' });
// The icon of an iPhone's home screen, from the same mark.
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<!doctype html><body style="margin:0;width:180px;height:180px;display:grid;place-items:center;background:#fff">${mark.replace('width="56" height="56"', 'width="124" height="124"')}</body>`);
await page.screenshot({ path: 'public/apple-touch-icon.png' });
await browser.close();
