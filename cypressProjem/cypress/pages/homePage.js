const home = require("../locators/home");

class HomePage {
  clickCategoriesBtn() {
     cy.get(home.categoryButton).click();
  }
  clickBookCategory() {
    cy.get(home.categoryBook).click();
  }
}

module.exports = new HomePage();