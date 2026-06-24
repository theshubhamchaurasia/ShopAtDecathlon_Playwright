const { utilPOM } = require("./Utils");

class PageObjectManager {
  constructor(page) {
    this.page = page;
    this.util = new utilPOM(this.page);
  }

  getUtil() {
    return this.util;
  }
}

module.exports = { PageObjectManager };
