import { agodaPage } from "../../support/pages/AgodaPage";

describe('Agoda search test', function () {

  beforeEach(function () {
    // prevent uncaught exceptions from failing test
    Cypress.on('uncaught:exception', (err, runnable) => {
      return false
    })

    cy.fixture('testData').as('data');
  });

  it('should search city using POM + fixtures', function () {
    cy.visit("https://www.agoda.com/");

    agodaPage.enterCity(this.data.city);
    agodaPage.clickSearchBox();
    agodaPage.selectCity(this.data.city);
   // agodaPage.verifyLocation(this.data.city);

  });
});
