// Browser test: recipe steps show scaled amounts. Run: npm run build; npx vite preview --port 4173 & node tests/steps.test.mjs
import { createRequire } from 'module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const URL = 'http://localhost:4173/';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let fails = 0; const check = (n, ok, info = '') => { if (!ok) fails++; console.log(ok ? 'PASS' : 'FAIL', n, info); };
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
const text = () => page.evaluate(() => document.body.innerText);
const setState = (patch) => page.evaluate(p => { const d = JSON.parse(localStorage.getItem('meal-planner-v3')); Object.assign(d, p); localStorage.setItem('meal-planner-v3', JSON.stringify(d)); }, patch);
await page.goto(URL); await page.waitForTimeout(800);
await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForTimeout(800);

// Browse detail at 6 servings
await page.locator('button[title="Browse all meals"]').click(); await page.waitForTimeout(300);
await page.getByPlaceholder('Search meals...').fill('chicken fried rice'); await page.waitForTimeout(300);
await page.getByText('Chicken Fried Rice').last().click(); await page.waitForTimeout(400);
let t = await text();
check('browse: soy sauce amount in step', t.includes('Pour soy sauce (1/4 cup) and remaining 2 1/4 tsp sesame oil'));
check('browse: first sesame oil step scaled', t.includes('Heat 2 1/4 tsp sesame oil'));
check('browse: amounts are bold', await page.locator('b', { hasText: '(1/4 cup)' }).count() > 0);
await page.getByText('Pour soy sauce').scrollIntoViewIfNeeded();
await page.screenshot({ path: process.env.SHOT || '/dev/null' }).catch(() => {});

// Recipes view + Cook Mode at 12 servings
await setState({ week: [16, 2, 6, 24, 29, 157, 190, 241, 280, 279], selected: [16], locked: true, step: 4, viewMode: 'recipes', openRecipe: 16, browseOpen: false, browseDetail: null, defaultPortion: 12, portions: {} });
await page.reload(); await page.waitForTimeout(1200);
t = await text();
check('recipes view: scaled to 12 servings', t.includes('Pour soy sauce (1/2 cup) and remaining 1 1/2 tbsp sesame oil'), (t.match(/Pour soy sauce[^\n]*/) || [''])[0]);
await page.getByText('Start Cook Mode').first().click(); await page.waitForTimeout(300);
for (let i = 0; i < 7; i++) { await page.getByRole('button', { name: /Next/ }).first().click(); await page.waitForTimeout(150); }
t = await text();
check('cook mode: step 8 text has amounts', t.includes('Pour soy sauce (1/2 cup)'));
const panel = t.split('AMOUNTS FOR THIS STEP')[1] || '';
check('cook mode panel: soy sauce 1/2 cup', /soy sauce\s+1\/2 cup/.test(panel), panel.slice(0, 120).replace(/\n/g, ' | '));
check('cook mode panel: sesame oil is this step\'s share (1 1/2 tbsp), not the 3 tbsp total', /sesame oil\s+1 1\/2 tbsp/.test(panel));
check('no page errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
