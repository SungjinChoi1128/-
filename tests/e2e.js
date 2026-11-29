const { chromium } = require('playwright');
const assert = require('assert');

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, acceptDownloads: true });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', e => errors.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  p.on('dialog', d => d.accept());
  await p.goto('http://localhost:8765/');
  await p.waitForSelector('.hero');
  assert.match(await p.textContent('.hero'), /0\s*\/ 2,500 kcal/);

  // Plan: starter
  await p.click('.tabs [data-tab="plan"]');
  await p.click('[data-kind="ppl"]');
  assert.equal(await p.locator('select[data-day="0"] option:checked').textContent(), 'Push');
  assert.equal(await p.locator('select[data-day="1"] option:checked').textContent(), 'Rest');

  // edit routine: add an exercise, create custom
  await p.click('[data-action="routine-edit"] >> nth=0');
  await p.click('[data-action="rt-add"]');
  await p.fill('#pickQ', 'Cable lateral raise');
  await p.click('[data-action="pick-create"]');
  await p.waitForSelector('#rtName');
  assert.match(await p.textContent('#sheetBody'), /Cable lateral raise/);
  await p.click('#sheetBody [data-action="close-sheet"] >> nth=0');

  // Workout 1
  await p.click('.tabs [data-tab="workout"]');
  await p.click('text=Push');
  await p.waitForSelector('#elapsed');
  const w = (ei, si, f) => p.locator(`input[data-ei="${ei}"][data-si="${si}"][data-f="${f}"]`);
  for (let si = 0; si < 3; si++) {
    await w(0, si, 'w').fill('80');
    await w(0, si, 'r').fill(String(8 - si));
    await p.click(`.tick[data-ei="0"][data-si="${si}"]`);
  }
  assert.equal(await p.locator('#restbar').isVisible(), true);
  // second exercise: tick with target placeholders only (weight empty)
  await w(1, 0, 'w').fill('50');
  await p.click('.tick[data-ei="1"][data-si="0"]');
  assert.equal(await w(1, 0, 'r').inputValue(), '8');
  await p.click('[data-action="rest-skip"]');
  await p.click('[data-action="wk-finish"]');
  await p.waitForSelector('text=Workout saved');
  await p.click('#sheetBody .btn[data-action="close-sheet"]');

  // Workout 2: placeholders from last time, beat the weight -> PR
  await p.click('text=Push');
  await p.waitForSelector('#elapsed');
  assert.equal(await w(0, 0, 'w').getAttribute('placeholder'), '80');
  assert.equal(await w(0, 1, 'r').getAttribute('placeholder'), '7');
  assert.match(await p.textContent('.last'), /Last: 80 × 8, 80 × 7, 80 × 6/);
  await w(0, 0, 'w').fill('82,5');
  await w(0, 0, 'r').fill('8');
  await p.click('.tick[data-ei="0"][data-si="0"]');
  await p.click('.tick[data-ei="0"][data-si="1"]'); // accepts placeholders 80 x 7
  assert.equal(await w(0, 1, 'w').inputValue(), '80');
  await p.click('[data-action="wk-add-set"][data-ei="0"]');
  assert.equal(await p.locator('input[data-ei="0"][data-f="w"]').count(), 4);
  await p.click('[data-action="wk-finish"]');
  await p.waitForSelector('text=New records');
  assert.match(await p.textContent('#sheetBody'), /Best weight: 82.5 kg \(was 80\)/);
  await p.click('#sheetBody .btn[data-action="close-sheet"]');
  assert.equal(await p.locator('[data-action="wk-view"]').count(), 2);

  // Food: quick add, then add again from my foods with 2 servings
  await p.click('.tabs [data-tab="food"]');
  await p.click('[data-action="food-add"]');
  await p.click('[data-action="food-quick"]');
  await p.fill('#qaName', 'Chicken & rice <b>');
  await p.fill('#qaKcal', '650'); await p.fill('#qaP', '45'); await p.fill('#qaC', '70'); await p.fill('#qaF', '15');
  await p.click('[data-action="food-quick-save"]');
  await p.click('[data-action="food-add"]');
  await p.fill('#foodQ', 'chick');
  await p.click('[data-action="food-pick"]');
  await p.fill('#qty', '2');
  assert.match(await p.textContent('#qtyKcal'), /1,300/);
  await p.click('[data-action="food-log"]');
  assert.equal(await p.locator('[data-action="food-del"]').count(), 2);
  assert.match(await p.textContent('#view'), /1,950/);
  assert.match(await p.textContent('#view'), /Chicken & rice <b>/); // escaped, shown as text

  // Today reflects totals; bodyweight
  await p.click('.tabs [data-tab="today"]');
  assert.match(await p.textContent('.hero'), /1,950/);
  await p.fill('#bwInput', '81.4');
  await p.click('[data-action="bw-save"]');
  assert.match(await p.textContent('#view'), /81.4 kg/);

  // persistence across reload
  await p.reload();
  await p.waitForSelector('.hero');
  assert.match(await p.textContent('.hero'), /1,950/);

  // settings + export
  await p.click('[data-action="open-settings"]');
  await p.fill('input[data-k="kcal"]', '2200');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-action="export"]')]);
  const path = await dl.path();
  const backup = JSON.parse(require('fs').readFileSync(path, 'utf8'));
  assert.equal(backup.workouts.length, 2);
  assert.equal(backup.settings.kcal, 2200);
  assert.equal(backup.workouts[1].entries[0].sets[0].w, 82.5);
  await p.click('#sheetBody [data-action="close-sheet"]');
  assert.match(await p.textContent('.hero'), /2,200 kcal/);

  // horizontal overflow check on each tab
  for (const t of ['today', 'food', 'workout', 'plan', 'records']) {
    await p.click(`.tabs [data-tab="${t}"]`);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(over <= 0, `horizontal overflow on ${t}: ${over}`);
  }

  // service worker + offline
  await p.waitForFunction(() => navigator.serviceWorker.controller || navigator.serviceWorker.ready.then(() => true));
  await p.reload(); await p.waitForSelector('.hero');
  await ctx.setOffline(true);
  await p.reload();
  await p.waitForSelector('.hero');
  assert.match(await p.textContent('.hero'), /1,950/);
  await ctx.setOffline(false);

  console.log('ERRORS:', JSON.stringify(errors));
  assert.equal(errors.length, 0);
  console.log('E2E PASS');
  await b.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
