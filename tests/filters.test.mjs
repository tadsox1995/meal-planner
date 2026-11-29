// Browser test for Step 1 meal filters. Run: npm run build; npx vite preview --port 4173 & node tests/filters.test.mjs
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const URL = 'http://localhost:4173/';
// Build the allowed ID sets straight from the source so the test tracks the data
const src = fs.readFileSync(new globalThis.URL('../src/MealPlanner.jsx', import.meta.url), 'utf8');
const meals = [...src.matchAll(/\{ id: (\d+), name: "([^"]*)"[^\n]*?tags: \[([^\]]*)\]/g)].map(m => ({ id: +m[1], name: m[2], tags: m[3].replace(/"/g,'').split(',') }));
const meta = Object.fromEntries([...src.matchAll(/(\d+):\{cat:"(\w+)",type:"[^"]*",protein:"(\w+)",carb:"(\w+)"\}/g)].map(m => [+m[1], { cat: m[2], protein: m[3], carb: m[4] }]));
const crockChicken = new Set(meals.filter(m => m.tags.includes('crockpot') && (meta[m.id].protein === 'chicken' || m.tags.includes('chicken'))).map(m => m.id));
const crockEggs = meals.filter(m => m.tags.includes('crockpot') && meta[m.id].protein === 'eggs').map(m => m.id);

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let fails = 0; const check = (n, ok, info = '') => { if (!ok) fails++; console.log(ok ? 'PASS' : 'FAIL', n, info); };
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('meal-planner-v3')));
await page.goto(URL); await page.waitForTimeout(800);
await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForTimeout(800);

// Turn on Crockpot + Chicken and shuffle
await page.getByRole('button', { name: /Filters/ }).click(); await page.waitForTimeout(200);
await page.getByRole('button', { name: /Crockpot/ }).click();
await page.getByRole('button', { name: 'Chicken', exact: true }).click();
const countTxt = await page.evaluate(() => document.body.innerText.match(/(\d+) meals match/)?.[1]);
check('live count matches crockpot chicken meals', +countTxt === crockChicken.size, `${countTxt} vs ${crockChicken.size}`);
await page.getByRole('button', { name: 'Shuffle with these filters' }).click(); await page.waitForTimeout(400);
let st = await state();
check('shuffle: 10 meals, all crockpot chicken', st.week.length === 10 && st.week.every(id => crockChicken.has(id)), st.week.join(','));
check('active bar shows', (await page.evaluate(() => document.body.innerText)).includes('Showing only:'));

// Shuffle again from the bottom bar, then swap one card
await page.getByRole('button', { name: /Shuffle/ }).last().click(); await page.waitForTimeout(300);
st = await state(); check('second shuffle still filtered', st.week.every(id => crockChicken.has(id)));
const before = st.week[0];
await page.getByRole('button', { name: /Swap/ }).first().click(); await page.waitForTimeout(300);
st = await state(); check('swap keeps filter and changes meal', crockChicken.has(st.week[0]) && st.week[0] !== before, `${before} -> ${st.week[0]}`);

// Reload: filters persist
await page.reload(); await page.waitForTimeout(800);
st = await state();
check('filters saved after reload', st.mealFilters && st.mealFilters.on && st.mealFilters.picks.length === 2);
check('button shows count', (await page.evaluate(() => document.body.innerText)).includes('Filters (2 on)'));

// Plan my week honors filters
await page.getByRole('button', { name: /Plan my week for me/ }).click(); await page.waitForTimeout(200);
await page.getByRole('button', { name: /^7 meals/ }).click(); await page.waitForTimeout(400);
st = await state(); check('plan my week: 7 chosen, all crockpot chicken', st.selected.length === 7 && st.selected.every(id => crockChicken.has(id)));

// New week keeps filters
await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('meal-planner-v3')); d.step = 1; d.locked = false; d.selected = []; localStorage.setItem('meal-planner-v3', JSON.stringify(d)); });
await page.reload(); await page.waitForTimeout(800);

// Narrow filter (Crockpot + Eggs = only a couple meals): no crash, short week + toast
await page.getByRole('button', { name: /Filters/ }).first().click(); await page.waitForTimeout(200);
await page.getByRole('button', { name: 'Chicken', exact: true }).click();
await page.getByRole('button', { name: 'Eggs', exact: true }).click();
const warn = (await page.evaluate(() => document.body.innerText)).includes('fewer than 10');
check('panel warns when fewer than 10 match', warn);
await page.getByRole('button', { name: 'Shuffle with these filters' }).click(); await page.waitForTimeout(300);
st = await state();
check('narrow filter: week is only the matching meals', st.week.length === crockEggs.length && st.week.every(id => crockEggs.includes(id)), st.week.join(','));
check('toast explains short week', (await page.evaluate(() => document.body.innerText)).includes('meals match your filters'));

// Turn off from the bar: shuffle returns a normal 10-meal mix
await page.getByRole('button', { name: 'Turn off' }).click(); await page.waitForTimeout(200);
await page.getByRole('button', { name: /Shuffle/ }).last().click(); await page.waitForTimeout(300);
st = await state();
check('filters off: full 10-meal week', st.week.length === 10 && st.mealFilters.on === false && st.mealFilters.picks.length === 2);
check('filters off: button says (off)', (await page.evaluate(() => document.body.innerText)).includes('Filters (off)'));
check('no page errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
