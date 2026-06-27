const { expect } = require("@playwright/test");
const { Utils } = require("./Utils");

class GoogleMaps extends Utils {
    constructor(page){
        super(page)
        this.page = page
        this.getDirection = page.getByText('Directions')
        this.sourcePointTextBox = page.getByRole('textbox', { name: 'Choose starting point, or click on the map...' })
        this.travelingByCar = page.getByLabel('Driving').first()
    }
    async findCarRoute(sourcePoint = 'Indore'){
        await this.getDirection.first().click()
        await this.sourcePointTextBox.fill(sourcePoint)
        await this.page.keyboard.press('Enter')
        await this.page.waitForLoadState('domcontentloaded')
        await this.travelingByCar.click()
        await expect(this.page.getByText('Send directions to your phone')).toBeVisible({timeout: 10000})
        await this.page.waitForTimeout(3000)
    }
}

module.exports = { GoogleMaps }