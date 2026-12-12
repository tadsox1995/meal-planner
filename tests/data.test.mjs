// Node-only data checks (no browser): node tests/data.test.mjs
import fs from 'fs';
const src = fs.readFileSync(new URL('../src/MealPlanner.jsx', import.meta.url), 'utf8');
const cut = src.indexOf('// ============ MAIN COMPONENT');
const run = new Function(src.slice(0, cut).replace(/^import .*$/mg, '').replace(/^export .*$/mg, '') + `
let fails = 0; const check = (n, ok, info = '') => { if (!ok) fails++; console.log(ok ? 'PASS' : 'FAIL', n, info); };
// Family rules
const blob = JSON.stringify(MEALS);
check('no onions', !/onion/i.test(blob));
check('no worcestershire (anchovies)', !/worcestershire/i.test(blob));
check('no pork/seafood items', !MEALS.some(m => m.ingredients.some(i => !/^chicken sausage$|^chorizo seasoning$/i.test(i.item) && /pork|\\bham\\b|sausage|chorizo|shrimp|fish|anchov|oyster|crab|salmon|tuna|caesar/i.test(i.item))));
check('every meal has meta + baby note', MEALS.every(m => MEAL_META[m.id] && m.baby));
// Step amounts: steps add up to the ingredient list, at several serving sizes, with no zero/NaN
let mismatch = [], bad = [], shown = 0, used = 0;
for (const m of MEALS) {
  for (const f of [0.75, 1, 1.5]) {
    const st = buildStepAmounts(m, f);
    st.forEach(s => { if (/NaN|undefined|\\(0 |\\b0 (tsp|tbsp|cup)/.test(s.text)) bad.push(m.id + '@' + f); });
    if (f !== 1) continue;
    const sums = {};
    st.forEach(s => s.amounts.forEach(a => { if (a.layer) return; const mm = a.qty.match(/^\\s*(\\d+\\s+\\d+\\/\\d+|\\d+\\/\\d+|\\d*\\.\\d+|\\d+)\\s*(tsp|tbsp|cups?|oz|lbs?|cans?|jars?|packets?|boxes?|bags?)/i); if (mm) (sums[a.item] = sums[a.item] || []).push(baseAmount(numOf(mm[1]), mm[2])); }));
    for (const ing of m.ingredients) {
      if (ing.optional) continue; const t = MEASURED_QTY_RE.exec(ing.qty); if (!t) continue;
      if (m.steps.some(s => new RegExp('\\\\b' + escRe(stepHeadOf(ing.item)), 'i').test(s))) { used++; if (st.some(s => s.amounts.some(a => a.item === ing.item))) shown++; }
      if (!sums[ing.item]) continue;
      const tot = baseAmount(numOf(t[1]), t[2]); const same = sums[ing.item].filter(b => b.dim === tot.dim); if (!same.length) continue;
      const r = same.reduce((a, b) => a + b.v, 0) / tot.v; if (r > 1.1 || r < 0.75) mismatch.push('#' + m.id + ' ' + ing.item);
    }
  }
}
check('step amounts match ingredient list', mismatch.length === 0, mismatch.slice(0, 8).join(', '));
check('no zero/NaN amounts in steps', bad.length === 0, bad.slice(0, 8).join(', '));
check('90%+ of measured ingredients show a step amount', shown / used >= 0.9, Math.round(100 * shown / used) + '%');
// The reported recipe
const fr = buildStepAmounts(MEALS.find(m => m.id === 16), 0.75);
check('fried rice: soy sauce amount shown', fr[7].text.includes('soy sauce (1/4 cup)'), fr[7].text);
check('fried rice: sesame oil split scales', fr[3].text.includes('2 1/4 tsp sesame oil') && fr[7].text.includes('remaining 2 1/4 tsp sesame oil'));
return fails;`);
const fails = run();
console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
