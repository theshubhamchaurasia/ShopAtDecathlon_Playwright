const { test } = require("../fixtures/PageFixtures");
const { expect } = require("@playwright/test");

test.describe("Testing My Store", { tag: ["@myStore"] }, function () {
  test.describe.configure({ mode: "parallel" });
  test.beforeEach(async function ({ utils }) {
    await utils.goToProductURL();
  });
  test("Close or Open ?", {tag: ["@regression"]}, async function ({ utils, storePage }) {
    await utils.navigateToMyStore();
    let storeStatus = await storePage.storeOpenOrClosed();
    console.log(storeStatus);
  });
  test("Get store direction", async function ({ utils, storePage }, testInfo) {
    await utils.navigateToMyStore();
    await storePage.searchDecathlonStoreLocation();
    await storePage.getStoreRoute();
    await storePage.page.waitForLoadState("domcontentloaded");
    await utils.takePageScreenShot(testInfo);
  });
});
