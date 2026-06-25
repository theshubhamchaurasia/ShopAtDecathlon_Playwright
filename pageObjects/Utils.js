const { expect } = require("@playwright/test");
const path = require("node:path");

class Utils {
  constructor(page) {
    this.page = page;
    this.signIn = page.getByText("Sign In", { exact: true });
    this.myStore = page.getByText("My Store", { exact: true });
    this.cart = page.getByText("Cart", { exact: true });
    this.deliveryAddress = page.locator(
      '[data-test-id="header-desktop:delivery-address"]',
    );
    this.pinCodeTextBox = page.getByPlaceholder("Eg: 678908", { exact: true });
    this.submitPinButton = page.getByRole("button", { name: "Submit pincode" });
    this.errorMessageForInvalidPin = page.getByText(
      "Unable to find location for this pincode",
      { exact: true },
    );
    this.searchBox = page.locator("//input[@enterkeyhint='search']");
    this.searchedProducts = page.locator(
      '[data-test-id="product-hits-desktop:product-card:image"]',
    );
  }

  async goToProductURL() {
    await this.page.goto("https://www.decathlon.in/");
  }

  async selectDeliveryLocation(pincode = "226001") {
    await this.deliveryAddress.click();
    await expect(this.pinCodeTextBox).toBeVisible();
    await this.pinCodeTextBox.pressSequentially(pincode, { delay: 100 });
    await this.submitPinButton.click();
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForTimeout(2000);
  }

  async navigateToMyStore() {
    await this.myStore.click();
    await this.page.waitForLoadState("networkidle");
  }

  async searchProductById(productId = "8934313") {
    await this.searchBox.click();
    await this.searchBox.pressSequentially(productId, { delay: 200 });
    await this.searchedProducts.first().click();
  }

  async navigateToSignInPage() {
    await this.signIn.click();
  }

  async takePageScreenShot(fileName) {
    await this.page.screenshot({
      path: `./Screenshot/${fileName.title.replace(/\s+/g, "_")}.jpg`,
    });
  }

  async takeElementScreenShot(locator, fileName) {
    await expect(locator).toBeVisible();
    await locator.screenshot({
      path: `./Screenshot/${fileName}.jpg`,
    });
  }

  async takeHighlightedElementScreenshot(locator, fileName) {
    await locator.evaluate((element) => {
      element.style.border = "3px solid red";
      element.style.backgroundColor = "yellow";
    });
    await this.takeElementScreenShot(locator, fileName);
  }

  async highlightElement(locator) {
    await locator.evaluate((element) => {
      element.style.border = "3px solid red";
      element.style.backgroundColor = "yellow";
    });
  }
}

module.exports = { Utils };
