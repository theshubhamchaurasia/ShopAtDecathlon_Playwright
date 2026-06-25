const {expect} = require('@playwright/test')
const {test} = require('../fixtures/PageFixtures')

test.describe('Product Ordering Validation', function(){
    test.describe.configure({mode: 'parallel'})
    test('Search Product By ProductId', async function({utils, productPage}, testInfo){
        await utils.goToProductURL()
        await utils.searchProductById()
        await utils.takePageScreenShot(testInfo)
    })
    test('Add Product To Cart', async function({utils, productPage}, testInfo){
        
    })
    test('Check Product Deliverability To PinCode', async function({utils, productPage}, testInfo){
        
    })
})