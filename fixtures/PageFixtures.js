const {LoginPage} = require('../pageObjects/LoginPage')
const {StorePage} = require('../pageObjects/StorePage')
const {ProductPage} = require('../pageObjects/ProductPage')
const {Utils} = require('../pageObjects/Utils')
const {test:base} = require('@playwright/test')

const test = base.extend({
    loginPage: async function({page}, use){
        await use(new LoginPage(page))
    },
    storePage: async function({page}, use){
        await use(new StorePage(page))
    },
    productPage: async function({page}, use){
        await use(new ProductPage(page))
    },
    utils: async function({page}, use){
        await use(new Utils(page))
    },
})

module.exports = {test}