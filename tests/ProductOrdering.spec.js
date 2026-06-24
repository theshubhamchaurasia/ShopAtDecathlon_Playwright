const {expect} = require('@playwright/test')
const {test} = require('../fixtures/PageFixtures')

test.describe('Product Ordering Validation', function(){
    test.describe.configure({mode: 'parallel'})
    test('Search Product By ProductId', async function({utils, productPage}){
        
    })
    test('Add Product To Cart', async function({utils, productPage}){
        
    })
    test('Check Product Deliverability To PinCode', async function({utils, productPage}){
        
    })
    
})