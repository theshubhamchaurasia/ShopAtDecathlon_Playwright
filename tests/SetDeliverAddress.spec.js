const { test } = require('../fixtures/PageFixtures')
const { expect } = require("@playwright/test");
const { pageObjectManager } = require("../pageObjects/pageObjectManager");


test.describe("Validating Pin Code Functionality", {tag: ["@deliverAddress"]}, function () {
  test.beforeEach(async function({utils}){
    await utils.goToProductURL()
  })
  test('Validate Address Using Valid Pin Code', {tag: ["@regression"]}, async function({utils}){
    await utils.selectDeliveryLocation()
    await expect(await utils.deliveryAddress.textContent()).toContain('Lucknow, Lucknow, 226001, UTTAR PRADESH')
  })
  test('Validate Address Using Invalid Pin Code', {tag: ["@regression"]}, async function({utils}){
    await utils.selectDeliveryLocation('226565')
    await expect(await utils.errorMessageForInvalidPin.textContent()).toContain("Unable to find location for this pincode")
  })
  test('Validate Pin Code Text Box Should Accept Only Numeric Value', async function({utils}){
    await utils.deliveryAddress.click();
    await expect(utils.pinCodeTextBox).toBeVisible();
    await utils.pinCodeTextBox.pressSequentially('StingPinCode', { delay: 100 });
    await expect(await utils.pinCodeTextBox.textContent()).toBe("")

  })
  test('Validate Pin Code Text Box Should Not Accept More Then Six Digit Pin Code', async function({utils}){
    await utils.selectDeliveryLocation('22656526')
    await expect(await utils.pinCodeTextBox.inputValue()).toBe('226565')
    await expect(await utils.errorMessageForInvalidPin.textContent()).toContain("Unable to find location for this pincode")
  })
});
