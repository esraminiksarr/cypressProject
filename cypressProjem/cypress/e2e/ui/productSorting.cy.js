import HomePage from "../../pages/homePage";
import CategoryPage from "../../pages/categoryPage";
import category from "../../locators/category";

describe("Ascending Price Sorting Test", () => {
  it("Ascending price sorting should work correctly and persist after refresh", () => {
    cy.visit("/");

    HomePage.clickCategoriesBtn();
    HomePage.clickBookCategory();

    CategoryPage.clickSortingDropdown();
    CategoryPage.selectAscendingPrice();

    CategoryPage.verifySelectedAndSortedAscending(category.productPrices);
    
    cy.reload();

    CategoryPage.verifySelectedAndSortedAscending(category.productPrices);
  });
});