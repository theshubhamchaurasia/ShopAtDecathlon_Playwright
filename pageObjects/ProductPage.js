const { error } = require("node:console");
const { Utils } = require("./Utils");

class ProductPage extends Utils {
  constructor(page) {
    super(page)
    this.page = page;
    this.deliverDetails = page.locator("li.flex.gap-2").locator("div").nth(1);
    this.smallSize = page.getByRole("button", { name: "Select size S" });
    this.mediumSize = page.getByRole("button", { name: "Select size M" });
    this.largeSize = page.getByRole("button", { name: "Select size L" });
    this.addToCartButton = page.getByRole('button', {name:'Add to cart'})
    this.productAddedConfirmationMessage = page.getByText('Product(s) added to cart')
  }

  async checkProductDeliveryDetails(pinCode) {
    await this.selectDeliveryLocation(pinCode);
    await this.deliverDetails.scrollIntoViewIfNeeded();
    return await this.deliverDetails.textContent();
  }

  async selectProductSize(size) {
    switch (size) {
      case "small":
        await this.smallSize.click();
        break;
      case "medium":
        await this.mediumSize.click();
        break;
      case "large":
        await this.largeSize.click();
        break;
      default:
        await this.smallSize.click();
        break;
    }
  }

  async addProductToCart() {
    await this.addToCartButton.scrollIntoViewIfNeeded()
    await this.addToCartButton.click()
  }
}

module.exports = {ProductPage}
