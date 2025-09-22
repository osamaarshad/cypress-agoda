class AgodaPage {
  // selectors
  searchInput = '.IconBox__child';
  autoCompleteBox = '#autocomplete-box > .Box-sc-kv6pi1-0 > .IconBox__child';

  // methods
  enterCity(city) {
    cy.get(this.searchInput).eq(0).type(city);
  }

  clickSearchBox() {
    cy.get(this.autoCompleteBox).click();
  }

  selectCity(city) {
    cy.get(`li[data-element-value="${city}"]`).click();
  }


}

export const agodaPage = new AgodaPage();
