import { agodaPage } from "../../support/pages/AgodaPage";

describe('Agoda search test', function () {
  beforeEach(function () {
    cy.fixture('testData').as('data');
  });

  it('should search city using POM + fixtures', function () {
    cy.visit("https://www.agoda.com/");

    agodaPage.enterCity(this.data.city);
    agodaPage.clickSearchBox();
    agodaPage.selectCity(this.data.city);
  });
});
