// Verifie la section Showroom de l'accueil : voitures visibles, pas de panneau
// « Dans cette configuration », pas de reperes, aucune erreur JS.
const { chromium } = require('C:/Users/Lenovo/AppData/Local/npm-cache/_npx/2334a3ea0ef73d73/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Users/Lenovo/AppData/Local/ms-playwright/chromium-1243/chrome-win64/chrome.exe',
  });
  const errors = [];
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));

  await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);

  const runway = await page.$('.kl-runway');
  if (!runway) { console.log('FAIL: section .kl-runway absente'); process.exit(1); }

  await runway.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'apercus/home/16-runway-noconfig.png' });

  const info = await page.evaluate(() => {
    const panel = document.querySelector('.kl-runway .rw__panel');
    const hero = document.querySelector('.kl-runway [data-rw-hero].is-on img');
    return {
      panelDisplay: panel ? getComputedStyle(panel).display : 'absent',
      pins: document.querySelectorAll('.kl-runway [data-rw-pin]').length,
      heroes: document.querySelectorAll('.kl-runway [data-rw-hero]').length,
      cards: document.querySelectorAll('[data-kl-card]').length,
      title: document.querySelector('.kl-runway .rw__title')?.textContent?.trim(),
      sub: document.querySelector('.kl-runway .rw__sub')?.textContent?.trim(),
      heroImgLoaded: hero ? (hero.complete && hero.naturalWidth > 0) : false,
      mentionsConfig: (document.querySelector('.kl-runway')?.textContent || '').includes('configuration'),
    };
  });
  console.log(JSON.stringify(info, null, 1));

  // Changement de modele via les ticks (les voitures doivent defiler)
  const ticks = await page.$$('.kl-runway [data-rw-tick]');
  if (ticks.length >= 3) {
    await ticks[2].click();
    await page.waitForTimeout(1400);
    const active = await page.evaluate(() => document.querySelector('.kl-runway [data-rw-hero].is-on')?.getAttribute('data-name'));
    console.log('apres clic tick 3, modele actif:', active);
    await page.screenshot({ path: 'apercus/home/17-runway-model3.png' });
  }

  console.log('errors:', errors.length ? errors.join(' | ') : 'none');
  await browser.close();
})();
