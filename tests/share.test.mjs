// Browser test: "Share this week" link between two phones. Run: npm run build; npx vite preview --port 4173 & node tests/share.test.mjs
import { createRequire } from 'module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const URL = 'http://localhost:4173/';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let fails = 0; const check = (n, ok, info = '') => { if (!ok) fails++; console.log(ok ? 'PASS' : 'FAIL', n, info); };
const errors = [];
async function phone() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { navigator.share = (d) => { window.__shared = d; return Promise.resolve(); }; });
  const p = await ctx.newPage(); p.on('pageerror', e => errors.push(e.message)); return p;
}
const state = p => p.evaluate(() => JSON.parse(localStorage.getItem('meal-planner-v3')));
const text = p => p.evaluate(() => document.body.innerText);

// Phone A: a planned week at step 4 with servings, checkmarks and an extra
const A = await phone();
await A.goto(URL); await A.waitForTimeout(800);
await A.evaluate(() => { const d = JSON.parse(localStorage.getItem('meal-planner-v3'));
  Object.assign(d, { week: [16, 201, 241, 262, 279, 189, 74, 113, 56, 3], selected: [16, 201, 241, 262, 279], locked: true, step: 4, viewMode: 'shop',
    defaultPortion: 10, portions: { 201: 8 }, checkedShop: ['soy sauce', 'salsa'], pantry: ['olive oil'], customItems: [{ text: 'diapers', id: 1, aisle: 'Other' }] });
  localStorage.setItem('meal-planner-v3', JSON.stringify(d)); });
await A.reload(); await A.waitForTimeout(1000);
await A.getByRole('button', { name: /Share this week/ }).click(); await A.waitForTimeout(300);
const shared = await A.evaluate(() => window.__shared);
check('share sheet gets a link', shared && /#share=/.test(shared.url), shared && shared.url.length + ' chars');
check('share text mentions meal count', shared && shared.text.includes('5 meals'));
const a = await state(A);

// Phone B: its own different week + its own avoid list; open the link
const B = await phone();
await B.goto(URL); await B.waitForTimeout(800);
await B.evaluate(() => { const d = JSON.parse(localStorage.getItem('meal-planner-v3')); d.excludeFoods = ['mushrooms']; d.mealFilters = { on: true, picks: ['style:grill'] }; localStorage.setItem('meal-planner-v3', JSON.stringify(d)); });
await B.reload(); await B.waitForTimeout(800);
const bBefore = await state(B);
await B.goto(shared.url); await B.waitForTimeout(1000);
let t = await text(B);
check('B sees "Load shared week?"', t.includes('Load shared week?'));
check('B prompt lists the meals', t.includes('Chicken Fried Rice') && t.includes('Crockpot Salsa Chicken Tacos') && t.includes('5 meals'));
check('nothing replaced before confirming', JSON.stringify((await state(B)).week) === JSON.stringify(bBefore.week));
await B.getByRole('button', { name: 'Load this week' }).click(); await B.waitForTimeout(500);
let b = await state(B);
for (const k of ['week', 'selected', 'locked', 'step', 'defaultPortion', 'portions', 'checkedShop', 'pantry', 'customItems'])
  check(`B ${k} matches A`, JSON.stringify(b[k]) === JSON.stringify(a[k]), JSON.stringify(b[k]).slice(0, 60));
check("B keeps its own avoid list and filters", JSON.stringify(b.excludeFoods) === '["mushrooms"]' && b.mealFilters.picks[0] === 'style:grill');
check('link cleared from address bar', !(await B.evaluate(() => location.hash)));
t = await text(B);
check('B shows the shared shopping list', t.includes('diapers') && /10 servings|for 10/.test(t) || t.includes('diapers'));
await B.reload(); await B.waitForTimeout(800);
check('no prompt again after reload', !(await text(B)).includes('Load shared week?'));

// Undo restores B's old week
const C = await phone();
await C.goto(URL); await C.waitForTimeout(800);
const cBefore = await state(C);
await C.goto(shared.url); await C.waitForTimeout(800);
await C.getByRole('button', { name: 'Load this week' }).click(); await C.waitForTimeout(300);
await C.getByRole('button', { name: /Undo/i }).click(); await C.waitForTimeout(300);
check('Undo puts the old week back', JSON.stringify((await state(C)).week) === JSON.stringify(cBefore.week));
// Cancel keeps the old week
await C.goto(shared.url); await C.waitForTimeout(800);
await C.getByRole('button', { name: 'Cancel' }).click(); await C.waitForTimeout(300);
check('Cancel keeps the old week', JSON.stringify((await state(C)).week) === JSON.stringify(cBefore.week));
// Paste link into Sync (Home Screen app path)
const D = await phone();
await D.goto(URL); await D.waitForTimeout(800);
await D.getByRole('button', { name: /Sync/ }).first().click(); await D.waitForTimeout(300);
const ta = D.locator('textarea').last(); await ta.fill('Our meal plan: ' + shared.url);
await D.getByRole('button', { name: 'Restore' }).click(); await D.waitForTimeout(300);
check('pasting the link into Sync shows the prompt', (await text(D)).includes('Load shared week?'));
await D.getByRole('button', { name: 'Load this week' }).click(); await D.waitForTimeout(300);
check('pasted link loads the week', JSON.stringify((await state(D)).selected) === JSON.stringify(a.selected));
// Broken link
await C.goto(URL + '#share=not-a-real-link'); await C.waitForTimeout(1200);
check('broken link shows a friendly message', (await text(C)).includes("share link didn't work"));
check('no page errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
