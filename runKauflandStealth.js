const { chromium } = require('playwright-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
chromium.use(StealthPlugin());

const { KauflandUser } = require('./actors/KauflandUser');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 }, //never change it to 800 because weirdly it starts blocking
  });

  const page = await context.newPage();
  const user = new KauflandUser(page);

  await user.goToHomepage();
  await user.cookieClose();
  await user.navigateToMobilesPage();
  const links = await user.getMobileLinks();
  console.log('Found mobile links:', links);

  await browser.close();
})();
