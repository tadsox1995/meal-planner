// Browser test for Sheet Pan / Grill / Freezer meals. Run: npm run build; npx vite preview --port 4173 & node tests/styles.test.mjs
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const URL = 'http://localhost:4173/';
const src = fs.readFileSync(new globalThis.URL('../src/MealPlanner.jsx', import.meta.url), 'utf8');
const meals = [...src.matchAll(/\{ id: (\d+), name: "([^"]*)"[^\n]*?tags: \[([^\]]*)\]/g)].map(m => ({ id: +m[1], name: m[2], tags: m[3].replace(/"/g,'').split(',') }));
const withTag = t => new Set(meals.filter(m => m.tags.includes(t)).map(m => m.id));
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let fails = 0; const check = (n, ok, info = '') => { if (!ok) fails++; console.log(ok ? 'PASS' : 'FAIL', n, info); };
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('meal-planner-v3')));
const text = () => page.evaluate(() => document.body.innerText);
await page.goto(URL); await page.waitForTimeout(800);
await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForTimeout(800);

// Filters: each new style chip shows and filters correctly
for (const [label, tag] of [['Sheet Pan','sheetpan'], ['Grill','grill'], ['Freezer','freezer']]) {
  await page.getByRole('button', { name: /Filters/ }).first().click(); await page.waitForTimeout(200);
  await page.getByRole('button', { name: 'Clear all' }).click();
  await page.getByRole('button', { name: new RegExp(label) }).click();
  const n = +(await text()).match(/(\d+) meals match/)?.[1];
  check(`${label} filter count = 20`, n === 20, n);
  await page.getByRole('button', { name: 'Shuffle with these filters' }).click(); await page.waitForTimeout(300);
  const st = await state(); const ok = withTag(tag);
  check(`${label} shuffle: 10 meals all ${tag}`, st.week.length === 10 && st.week.every(id => ok.has(id)));
}
// Grill + Steak combo (different rows = both)
await page.getByRole('button', { name: /Filters/ }).first().click(); await page.waitForTimeout(200);
await page.getByRole('button', { name: 'Clear all' }).click();
await page.getByRole('button', { name: /Grill/ }).click(); await page.getByRole('button', { name: 'Steak', exact: true }).click();
const steakGrill = meals.filter(m => m.tags.includes('grill') && m.tags.includes('steak')).length;
check('Grill + Steak count', +(await text()).match(/(\d+) meals match/)?.[1] === steakGrill, steakGrill);
await page.getByRole('button', { name: 'Close' }).click();
await page.getByRole('button', { name: 'Turn off' }).click();

// Browse chips + freezer callout
await page.locator('button[title="Browse all meals"]').click(); await page.waitForTimeout(300);
for (const chip of ['sheet pan', 'grill', 'freezer']) check(`browse chip "${chip}" shows`, await page.getByRole('button', { name: chip, exact: true }).count() === 1);
await page.getByPlaceholder('Search meals...').fill('stromboli'); await page.waitForTimeout(300);
await page.getByText('Freezer Philly Cheesesteak Stromboli').last().click(); await page.waitForTimeout(300);
const det = await text();
check('freezer callout shows on recipe', det.includes('Freezer:') && det.includes('Reheat'));

// A week of new meals: shopping list + recipes render cleanly
await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('meal-planner-v3'));
  const wk = [241, 249, 254, 257, 262, 271, 274, 279, 284, 292]; Object.assign(d, { week: wk, selected: wk, locked: true, step: 4, viewMode: 'shop', browseOpen: false, browseDetail: null, defaultPortion: 6, portions: {}, pantry: [], checkedShop: [] });
  localStorage.setItem('meal-planner-v3', JSON.stringify(d)); });
await page.reload(); await page.waitForTimeout(1200);
const shop = await text();
check('shopping list renders new items', shop.includes('all-beef hot dogs') && shop.includes('texas toast') && shop.includes('ribeye steak'));
check('no zero/NaN quantities', !/\n0 (cup|tbsp|tsp)|NaN|undefined/.test(shop));
check('no onions on list', !/onion/i.test(shop));
await page.getByRole('button', { name: /Recipes/ }).last().click(); await page.waitForTimeout(400);
await page.getByText('Freezer Beef & Bean Burritos').first().click(); await page.waitForTimeout(300);
check('freezer note in recipes view', (await text()).includes('Double it: set servings to 12'));
check('no page errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
