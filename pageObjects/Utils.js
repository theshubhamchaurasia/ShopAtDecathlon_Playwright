const {expect} = require('@playwright/test')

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
    this.errorMessageForInvalidPin = page.getByText('Unable to find location for this pincode', { exact: true })
    this.searchBox = page.getByRole('textbox')
    this.searchedProducts = page.locator('[data-test-id="product-card-link"]')
  }

  async goToProductURL(){
    await this.page.goto('https://www.decathlon.in/')
  }

  async selectDeliveryLocation(pincode = '226001') {
    await this.deliveryAddress.click();
    await expect(this.pinCodeTextBox).toBeVisible()
    await this.pinCodeTextBox.pressSequentially(pincode, {delay: 100});
    await this.submitPinButton.click();
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForTimeout(2000);
  }

  async navigateToMyStore(){
    await this.myStore.click()
    await this.page.waitForLoadState('networkidle')
  }

  async searchProductById(productId = 8934313){
    await this.searchBox.fill(productId)
    await this.searchedProducts.first().click()
  }

  async navigateToSignInPage(){
    await this.signIn.click()
  }
}

module.exports = { Utils };
