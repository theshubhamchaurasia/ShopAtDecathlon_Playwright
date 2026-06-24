const { expect } = require("@playwright/test");
const { pageObjectManager } = require("../pageObjects/pageObjectManager");
const {test} = require('../fixtures/PageFixtures')


test.describe("Validating Pin Code Functionality", function () {
  test('Validate Address Using Valid Pin Code', async function({utils}){
    await utils.goToProductURL()
    await utils.selectDeliveryLocation()
    await expect(await utils.deliveryAddress.textContent()).toContain('Lucknow, Lucknow, 226001, UTTAR PRADESH')
  })
  test('Validate Address Using Invalid Pin Code', async function({utils}){
    await utils.goToProductURL()
    await utils.selectDeliveryLocation('226565')
    await expect(await utils.errorMessageForInvalidPin.textContent()).toContain("Unable to find location for this pincode")
  })
  test('Validate Pin Code Text Box Should Accept Only Numeric Value', async function({utils}){})
  test('Validate Pin Code Text Box Should Not Accept More Then Six Digit Pin Code', async function({utils}){
    await utils.goToProductURL()
    await utils.selectDeliveryLocation('22656526')
    await expect(await utils.pinCodeTextBox.inputValue()).toBe('226565')
    await expect(await utils.errorMessageForInvalidPin.textContent()).toContain("Unable to find location for this pincode")
  })
});
