import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const OUT = path.resolve('apercus/home');
fs.mkdirSync(OUT, { recursive: true });

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: 'new',
  args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
  defaultViewport: { width: 1440, height: 1000 },
});

const page = await browser.newPage();
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle0', timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 600));

const shots = [
  ['03-listings', '#arrivees'],
  ['04-runway', '.kl-runway'],
  ['05-steps', '#comment-ca-marche'],
  ['06-why', '#pourquoi-klass'],
  ['07-quote', '#mot-du-president'],
  ['08-contact', '#nous-trouver'],
  ['09-brands', '#marques-et-collections'],
  ['10-cta', '.kl-cta'],
  ['11-footer', '.sy-footer'],
];

for (const [name, sel] of shots) {
  const y = await page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) return -1;
    return el.getBoundingClientRect().top + window.scrollY;
  }, sel);
  if (y < 0) {
    console.log('MISSING', sel);
    continue;
  }
  await page.evaluate((yy) => window.scrollTo(0, yy), Math.max(0, y - 2));
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  console.log('shot', name, y);
}

// mobile
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await page.reload({ waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 800));
await page.evaluate(() => window.scrollTo(0, 0));
await page.screenshot({ path: path.join(OUT, 'm01-hero.png') });
for (const [name, sel] of [['m02-cats', '#categories'], ['m03-listings', '#arrivees'], ['m04-steps', '#comment-ca-marche']]) {
  const y = await page.evaluate((s) => {
    const el = document.querySelector(s);
    return el ? el.getBoundingClientRect().top + window.scrollY : -1;
  }, sel);
  if (y < 0) continue;
  await page.evaluate((yy) => window.scrollTo(0, yy - 2), y);
  await new Promise((r) => setTimeout(r, 700));
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
}

// full page desktop
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
await page.reload({ waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 800));
const h = await page.evaluate(() => document.body.scrollHeight);
console.log('page height', h);

await browser.close();
