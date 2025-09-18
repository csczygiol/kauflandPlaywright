const { test, expect } = require('@playwright/test');
const { KauflandUser } = require('../actors/KauflandUser');

test('extract mobile links from Kaufland', async ({ page }) => {
  const user = new KauflandUser(page);

  await user.goToHomepage();
  await user.cookieClose();
  await user.navigateToMobilesPage();

  const links = await user.getMobileLinks();
  console.log('Found mobile links:', links);

  expect(links.length).toBeGreaterThan(0);
});
