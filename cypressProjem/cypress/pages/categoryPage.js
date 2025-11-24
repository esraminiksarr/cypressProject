const category = require("../locators/category");
const price = require("../utils/price");

class CategoryPage {
  clickSortingDropdown() {
    cy.get(category.sortingDropdownBtn).click();
  }
  selectAscendingPrice() {
    cy.get(category.sortingOptionAsc)
      .should("be.visible")
      .click({ force: true });
  }
  verifyPricesSortedAscending(selector) {
    cy.get(selector, { timeout: 20000 })
      .should(($els) => {
        const prices = price.parsePrices($els);
        price.verifyPricesAscending(prices);
      })
      .then(($els) => {
        const prices = price.parsePrices($els);
        cy.log("Prices in ascending order:", prices.join(", "));
      });
  }
  verifySelectedAscending() {
    cy.get(category.sortingDropdownBtn, { timeout: 20000 })
      .should(($el) => {
        const text = $el.text().trim();

        if (!text.includes("Fiyat artan")) {
          throw new Error(`Dropdown text not yet correct: "${text}"`);
        }
      });
  }
     verifySelectedAndSortedAscending(selector) {
      this.verifySelectedAscending();
      this.verifyPricesSortedAscending(selector);
  }
}
module.exports = new CategoryPage();