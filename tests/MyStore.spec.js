const { test } = require("../fixtures/PageFixtures");
const { expect } = require("@playwright/test");
const myStoreTestData = require("../testData/myStoreTestData.json");
// const {myStoreTestData} = JSON.parse(JSON.stringify(require('../testData/myStoreTestData.json')))

test.describe("Testing My Store", { tag: ["@myStore"] }, function () {
  test.describe.configure({ mode: "parallel", retries: 1 });
  test.beforeEach(async function ({ utils }) {
    await utils.goToProductURL();
  });

  myStoreTestData.CloseOrOpen.forEach((city) => {
    test(
      `Close or Open ? - ${city}`,
      { tag: ["@regression"] },
      async function ({ utils, storePage }) {
        await utils.navigateToMyStore();
        let storeStatus = await storePage.storeOpenOrClosed(city);
        console.log(`${city} : ${storeStatus}`);
      },
    );
  });
  myStoreTestData.GetStoreDirection.forEach((city) => {
    test.only(`Get ${city} store direction`, async function ({
      utils,
      storePage,
    }, testInfo) {
      await utils.navigateToMyStore();
      await storePage.searchDecathlonStoreLocation(city);
      await storePage.getStoreRoute();
      await storePage.page.waitForLoadState("domcontentloaded");
      await utils.takePageScreenShot(testInfo);
    });
  });
});
