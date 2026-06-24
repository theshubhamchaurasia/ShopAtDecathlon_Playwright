const { expect } = require("@playwright/test");
const { Utils } = require("./Utils");

class StorePage {
  constructor(page) {
    this.page = page;
    this.locationTextBox = page.getByPlaceholder("Enter City or State");
    this.matichingLocations = page.locator(
      "//div[contains(@class, 'overflow-auto')]/div[contains(@class, 'items-center')]",
    );
    this.searchedStoreCart = page.locator(".card-store-info");
    this.getStoreDirectionButton =
      this.searchedStoreCart.getByText("Get the Direction");
    this.storeIsOpenOrClose = page
      .locator("span")
      .filter({
        hasText: /Open|Close/,
      })
      .first();
  }

  async searchDecathlonStoreLocation(){
    await this.locationTextBox.pressSequentially('Lucknow', {delay: 100})
    await this.matichingLocations.first().click()
  }
  async storeOpenOrClosed(){
    await searchDecathlonStoreLocation()
    await this.page.waitForLoadState('networkidle')
    return await this.storeIsOpenOrClose.textContent()
  }
  
}

module.exports = {StorePage}
