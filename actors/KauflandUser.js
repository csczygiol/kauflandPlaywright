class KauflandUser {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async goToHomepage() {
    await this.page.goto("https://www.kaufland.pl/");
  }

  async cookieClose() {
    //added the if here because the cookie banner might not always appear
    try {
      const cookieButton = await this.page.waitForSelector(
        "//button[@id='onetrust-reject-all-handler']",
        { timeout: 5000 }
      );

      if (cookieButton) {
        await cookieButton.click();
      }
    } catch (e) {
      console.log("Cookie banner did not appear, continuing");
    }
  }

  async navigateToMobilesPage() {
    const menuContent = this.page.locator('//div[@class="rh-menu__content"]');
    const menuToggle = this.page.locator(
      "//button[contains(@class,'menu-toggle btn')]"
    );
    const electronicsButton = this.page.locator(
      "//button[contains(., 'Elektronika')]"
    );
    const telecomButton = this.page.locator(
      "//button[contains(., 'Telekomunikacja')]"
    );
    const mobileLink = this.page.locator(
      "(//a[contains(., 'Smartfony i telefony komórkowe')])[1]"
    );

    await menuToggle.click();
    await this.page.waitForTimeout(1000); // allow menu to expand

    await menuContent.waitFor({ state: "visible", timeout: 5000 });
    await menuContent.hover();
    await this.page.waitForTimeout(1000); // let submenu appear

    await electronicsButton.waitFor({ state: "visible", timeout: 20000 });
    await electronicsButton.scrollIntoViewIfNeeded();
    await electronicsButton.hover(); // optional, may trigger rendering
    await electronicsButton.click();

    await telecomButton.waitFor({ state: "visible", timeout: 10000 });
    await telecomButton.click();

    await mobileLink.waitFor({ state: "visible", timeout: 10000 });
    await mobileLink.click();

    // Click mobile link and wait for navigation
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: "domcontentloaded" }),
      mobileLink.click(),
    ]);
  }

  async getMobileLinks() {
    const tiles = this.page.locator(
      '//a[contains(@class,"base-product-tile")]'
    );
    let links = [];

    const maxScrolls = 20; // try scrolling multiple times
    for (let i = 0; i < maxScrolls; i++) {
      // get all currently rendered links
      links = await tiles.evaluateAll((els) => els.map((el) => el.href));

      if (links.length > 0) break; // stop if we found any

      // scroll down to trigger lazy loading
      await this.page.evaluate(() => window.scrollBy(0, window.innerHeight));

      // small pause to let new tiles render
      await this.page.waitForTimeout(500);
    }

    // optional: deduplicate links
    links = [...new Set(links)];

    return links;
  }
}

module.exports = { KauflandUser };
