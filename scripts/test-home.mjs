import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: 'new',
  defaultViewport: { width: 1440, height: 1000 },
});
const page = await browser.newPage();

const errors = [];
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push('CONSOLE: ' + m.text());
});
page.on('requestfailed', (r) => errors.push('REQFAIL: ' + r.url()));

await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 500));

const count = () => page.evaluate(() => document.querySelectorAll('[data-kl-card]:not([hidden])').length);

console.log('initial visible:', await count());

await page.click('[data-kl-filter="suv"]');
console.log('after SUV tab:', await count(), '| pressed:', await page.$eval('[data-kl-filter="suv"]', (e) => e.getAttribute('aria-pressed')));

await page.click('[data-kl-filter="all"]');
console.log('after Tous:', await count());

await page.select('#kl-brand', 'toyota');
console.log('after brand toyota:', await count());

await page.select('#kl-brand', '');
await page.type('#kl-q', 'zotye');
console.log('after text zotye:', await count());

await page.evaluate(() => {
  document.querySelector('#kl-q').value = '';
  document.querySelector('#kl-q').dispatchEvent(new Event('input', { bubbles: true }));
});
console.log('after clear:', await count());

await page.type('#kl-q', 'zzzz');
console.log('empty state visible:', await page.evaluate(() => !document.querySelector('[data-kl-empty]').hidden));

await page.evaluate(() => {
  const f = document.querySelector('[data-kl-search]');
  f.reset();
  f.dispatchEvent(new Event('reset', { bubbles: true }));
});
await new Promise((r) => setTimeout(r, 100));
console.log('after reset:', await count());

// chips scroll + filter
await page.click('[data-kl-chip="citadine"]');
await new Promise((r) => setTimeout(r, 800));
console.log('after citadine chip:', await count(), '| scrollY', await page.evaluate(() => Math.round(window.scrollY)));

// quote dialog
await page.evaluate(() => document.querySelector('#nous-trouver').scrollIntoView());
await page.click('.kl-contact__actions [data-quote-open]');
await new Promise((r) => setTimeout(r, 400));
console.log('quote dialog open:', await page.evaluate(() => document.getElementById('quote-dialog').open));

console.log('--- errors ---');
console.log(errors.length ? errors.join('\n') : 'none');

await browser.close();
