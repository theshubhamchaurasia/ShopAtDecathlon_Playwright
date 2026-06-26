const {expect} = require('@playwright/test')
const {test} = require('../fixtures/PageFixtures')

test.describe('Product Ordering Validation', {tag: ['@productOrder']}, function(){
    test.describe.configure({mode: 'parallel'})
    test('Search Product By ProductId', async function({utils, productPage}, testInfo){
        await utils.goToProductURL()
        await utils.searchProductById()
        await utils.takePageScreenShot(testInfo)
    })
    test('Add Product To Cart', {tag: ["@regression"]}, async function({utils, productPage}, testInfo){
        await utils.goToProductURL()
        await utils.searchProductById()
        await productPage.selectProductSize('large')
        await expect(await productPage.productAddedConfirmationMessage).toBeHidden()
        await productPage.addProductToCart()
        await expect(await productPage.productAddedConfirmationMessage).toBeVisible()
    })
    test('Check Product Deliverability To PinCode', async function({utils, productPage}, testInfo){
        await utils.goToProductURL()
        await utils.searchProductById()
        let deliveryAddress = await productPage.checkProductDeliveryDetails()
        console.log(deliveryAddress)
    })
})