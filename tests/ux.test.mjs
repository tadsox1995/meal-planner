// Browser test: keep screen awake + checked items sink to the bottom. Run: npm run build; npx vite preview --port 4173 & node tests/ux.test.mjs
import { createRequire } from 'module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const URL = 'http://localhost:4173/';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let fails = 0; const check = (n, ok, info = '') => { if (!ok) fails++; console.log(ok ? 'PASS' : 'FAIL', n, info); };
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
// Stand-in for the phone's Screen Wake Lock so we can count requests/releases
await ctx.addInitScript(() => {
  window.__wl = { requests: 0, active: null };
  Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => {
    window.__wl.requests++; const listeners = [];
    const lock = { released: false, addEventListener: (t, f) => listeners.push(f),
      release: async () => { lock.released = true; window.__wl.active = null; listeners.forEach(f => f()); } };
    window.__wl.active = lock; return lock; } } });
});
const page = await ctx.newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
const wl = () => page.evaluate(() => ({ requests: window.__wl.requests, active: !!window.__wl.active }));
await page.goto(URL); await page.waitForTimeout(800);
await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForTimeout(800);

let w = await wl();
check('screen kept awake when the app opens', w.active && w.requests >= 1, JSON.stringify(w));
// Phone drops the lock when you leave; coming back must ask again
await page.evaluate(() => window.__wl.active.release());
await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
await page.waitForTimeout(200);
w = await wl(); check('asks again when you come back to the app', w.active && w.requests >= 2, JSON.stringify(w));
// Turn it off in Sync
await page.getByRole('button', { name: /Sync/ }).first().click(); await page.waitForTimeout(200);
check('Sync shows the Keep screen awake switch', (await page.evaluate(() => document.body.innerText)).includes('Keep screen awake'));
await page.getByRole('button', { name: 'Keep screen awake' }).click(); await page.waitForTimeout(200);
w = await wl(); check('OFF releases the lock', !w.active);
const before = w.requests;
await page.mouse.click(5, 5); await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await page.waitForTimeout(200);
w = await wl(); check('OFF stays off (no new requests)', w.requests === before && !w.active);
await page.reload(); await page.waitForTimeout(800);
w = await wl();
check('OFF is remembered after reload', !w.active && (await page.evaluate(() => JSON.parse(localStorage.getItem('meal-planner-v3')).keepAwake)) === false);

// Checked items sink to the bottom of their aisle
await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('meal-planner-v3'));
  Object.assign(d, { keepAwake: true, week: [16, 2, 6], selected: [16, 2, 6], locked: true, step: 4, viewMode: 'shop', pantry: [],
    checkedShop: ['bell peppers', 'broccoli', 'custom:9'], customItems: [{ text: 'bananas', id: 9, aisle: 'Produce' }, { text: 'apples', id: 8, aisle: 'Produce' }] });
  localStorage.setItem('meal-planner-v3', JSON.stringify(d)); });
await page.reload(); await page.waitForTimeout(1000);
const produce = await page.evaluate(() => {
  const heads = [...document.querySelectorAll('div')].filter(d => d.textContent.trim().endsWith('Produce') && d.children.length === 1 && d.textContent.length < 20);
  const head = heads[0]; const rows = []; let el = head.nextElementSibling;
  while (el) { const name = el.querySelector('div > div')?.textContent; const done = el.textContent.startsWith('✓'); rows.push({ t: el.innerText.split('\n').filter(Boolean)[1] || el.innerText, done }); el = el.nextElementSibling; }
  return rows;
});
const firstDone = produce.findIndex(r => r.done), lastOpen = produce.map(r => r.done).lastIndexOf(false);
check('Produce: every checked item is below every unchecked one', firstDone > lastOpen && firstDone !== -1, produce.map(r => (r.done ? '[x] ' : '[ ] ') + r.t).join(' | '));
check('screen awake back on after switching ON', (await wl()).active);
await page.getByText('bell peppers').first().click(); await page.waitForTimeout(200);
const after = await page.evaluate(() => document.body.innerText);
check('unchecking moves it back up', after.indexOf('bell peppers') < after.indexOf('broccoli'));
check('no page errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
