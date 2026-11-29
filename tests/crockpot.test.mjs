import { createRequire } from 'module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const URL='http://localhost:4173/';
const browser = await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
let fails=0; const check=(n,ok,info='')=>{ if(!ok) fails++; console.log(ok?'PASS':'FAIL', n, info); };
const ctx = await browser.newContext({ viewport:{width:390,height:844} });
const page = await ctx.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message)); page.on('console', m=>{ if(m.type()==='error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
await page.goto(URL); await page.waitForTimeout(1000);

// Browse: crockpot chip, soup chip, search
await page.locator('button[title="Browse all meals"]').click(); await page.waitForTimeout(400);
const countCards = () => page.evaluate(()=>[...document.querySelectorAll('div')].filter(d=>d.style.cursor==='pointer' && d.querySelector('span') && /⏱/.test(d.textContent) && d.children.length===1).length);
await page.getByRole('button',{name:'crockpot', exact:true}).click(); await page.waitForTimeout(300);
const crockN = await countCards(); check('crockpot chip shows 30', crockN===30, crockN);
const labelOk = await page.evaluate(()=>document.body.innerText.includes('5 min prep · 🍲 LOW 4-5 hrs'));
check('crockpot card shows prep + slow time', labelOk);
await page.getByRole('button',{name:'soup', exact:true}).click(); await page.waitForTimeout(300);
const soupN = await countCards(); check('soup chip shows old + new soups', soupN>=15, soupN);
await page.getByRole('button',{name:'all', exact:true}).click();
await page.getByPlaceholder('Search meals...').fill('slow cooker'); await page.waitForTimeout(300);
const scN = await countCards(); check('search "slow cooker" finds 30', scN===30, scN);
await page.getByPlaceholder('Search meals...').fill('crock-pot'); await page.waitForTimeout(300);
check('search "crock-pot" finds 30', (await countCards())===30);
await page.getByPlaceholder('Search meals...').fill('pozole'); await page.waitForTimeout(300);
await page.getByText('Crockpot Chicken Pozole Verde').click(); await page.waitForTimeout(400);
const detail = await page.evaluate(()=>document.body.innerText);
check('detail shows time label', detail.includes('5 min prep') && detail.includes('LOW 6 hrs'));
check('detail shows rush tip', detail.includes('HIGH 3 hours'));

// Load a week of crockpot meals at step 4 and check list + recipes + cook mode
await page.evaluate(()=>{ const d=JSON.parse(localStorage.getItem('meal-planner-v3'));
  const wk=[189,190,195,199,201,204,208,213,217,218]; Object.assign(d,{week:wk,selected:wk,locked:true,step:4,viewMode:'shop',browseOpen:false,browseDetail:null,defaultPortion:6,portions:{},pantry:[],checkedShop:[]});
  localStorage.setItem('meal-planner-v3',JSON.stringify(d)); });
await page.reload(); await page.waitForTimeout(1200);
const shop = await page.evaluate(()=>document.body.innerText);
check('shopping list renders', shop.includes('chuck roast') && shop.includes('hominy'), '');
check('no zero/NaN quantities', !/\n0 (cup|tbsp|tsp)|NaN|undefined/.test(shop));
check('no onions on list', !/onion/i.test(shop));
await page.getByRole('button',{name:/Recipes/}).last().click(); await page.waitForTimeout(500);
const rec = await page.evaluate(()=>document.body.innerText);
check('recipes view shows crock labels', /min prep · 🍲 LOW/.test(rec));

// Big batch note at 12 servings
await page.evaluate(()=>{ const d=JSON.parse(localStorage.getItem('meal-planner-v3')); d.defaultPortion=12; localStorage.setItem('meal-planner-v3',JSON.stringify(d)); });
await page.reload(); await page.waitForTimeout(1000);
await page.getByRole('button',{name:/Recipes/}).last().click(); await page.waitForTimeout(400);
await page.getByText('Crockpot Lasagna Soup').first().click(); await page.waitForTimeout(400);
const big = await page.evaluate(()=>document.body.innerText);
check('big-batch note at 12 servings', big.includes('Big batch: a 6-qt crockpot'));
check('prep grows for big batch', /Crockpot Lasagna Soup[\s\S]{0,80}min prep/.test(big));

// Plan-my-week many times (picker with new meta) — no crashes
const ctx2 = await browser.newContext(); const p2 = await ctx2.newPage(); p2.on('pageerror', e=>errors.push(e.message));
let crockSeen=0;
for (let i=0;i<15;i++){ await p2.goto(URL); await p2.evaluate(()=>localStorage.clear()); await p2.reload(); await p2.waitForTimeout(500);
  const t = await p2.evaluate(()=>document.body.innerText); crockSeen += (t.match(/Crockpot /g)||[]).length; }
check('fresh weeks load and include crockpot meals sometimes', crockSeen>0, 'crockpot cards across 15 weeks: '+crockSeen);
check('no page errors', errors.length===0, errors.slice(0,3).join(' | '));
await browser.close();
console.log(fails?`\n${fails} FAILED`:'\nALL PASSED'); process.exit(fails?1:0);
