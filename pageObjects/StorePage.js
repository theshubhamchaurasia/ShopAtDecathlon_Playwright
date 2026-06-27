const { expect } = require("@playwright/test");
const { GoogleMaps } = require('./GoogleMaps');
const { Utils } = require("./Utils");

class StorePage extends Utils {
  constructor(page) {
    super(page)
    this.page = page;
    this.googleMaps = new GoogleMaps(this.page)
    this.locationTextBox = page.getByPlaceholder("Enter City or State");
    this.matichingLocations = page.locator(
      "//div[contains(@class, 'overflow-auto')]/div[contains(@class, 'items-center')]",
    );
    this.searchedStoreCart = page.locator(".card-store-info");
    this.getStoreDirectionButton = this.searchedStoreCart.getByText("Get the Direction");
    this.storeIsOpenOrClose = page
      .locator("span")
      .filter({
        hasText: /Open|Close/,
      })
      .first();
  }
  async searchDecathlonStoreLocation(city = "Lucknow") {
    await this.locationTextBox.pressSequentially(city, { delay: 100 });
    await this.matichingLocations.first().click();
  }
  async storeOpenOrClosed(city) {
    await this.searchDecathlonStoreLocation(city);
    await this.page.waitForLoadState("domcontentloaded");
    return await this.storeIsOpenOrClose.textContent();
  }
  async getStoreRoute(sourcePoint){
    await this.getStoreDirectionButton.click()
    await this.googleMaps.findCarRoute(sourcePoint)
  }
}

module.exports = { StorePage };
