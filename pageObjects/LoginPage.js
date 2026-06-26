const { expect } = require("@playwright/test");
const { Utils } = require("./Utils");

class LoginPage extends Utils {
  constructor(page) {
    this.page = page
    this.emailTextBox = page.getByPlaceholder("Email");
    this.phoneNumberTextBox = page.getByPlaceholder("Mobile phone number");
    this.loginViaEmailToggler = page.getByLabel("E-mail");
    this.loginViaPhoneNumber = page.getByLabel("Phone number");
    this.codeSendConfirmationText = page.getByLabel("The code has been sent");
    this.sendNewCode = page.getByRole("button", { name: "Send a new code" });
    this.next =  page.getByRole('button', { name: 'Next' })
    this.OTPBoxEnabler = page.locator('div.otp-code__code__digits input').first()
  }

  async loginViaMobileNumber(mobileNumber) {
    await this.loginViaPhoneNumber.click();
    await expect(this.phoneNumberTextBox).toBeVisible();
    await this.phoneNumberTextBox.fill(mobileNumber);
    await this.next.click()
    await this.page.waitForLoadState('networkidle')
  }

  async enterOTP(OTP = '258369'){
    await this.OTPBoxEnabler.click()
    await this.page.keyboard.type(OTP, {delay: 200})
  }
}

module.exports = {LoginPage}
