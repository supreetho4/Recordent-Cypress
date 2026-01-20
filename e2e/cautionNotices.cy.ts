describe("Issuing Caution Notices and checking page functionality.", () => {
  beforeEach(() => {
      cy.loginSession();
      cy.navigateDashboard('Recovery', 'Caution Notices');
  });
  describe("Checking the functionality of Caution Notices page.", () => {
    it("Caution Notices Flow", () => {
        cy.contains('span', 'Caution Notice').should('exist');

        cy.get('input[placeholder="Search"]').filter(':visible').type('Supreeth');
        cy.wait(1000);
        cy.contains('Buyer Name:Supreeth', { timeout: 6000 }).should('be.visible').click();
        cy.contains('button', 'Search').click();
        cy.waitForLoader();

        cy.contains('button', 'Caution Notice History').click();
        cy.waitForLoader();

        cy.contains('span', 'Caution Notice History').should('exist');
        cy.get('input[placeholder="Search"]').filter(':visible').type('Supreeth');
        cy.wait(1000);
        cy.contains('Buyer Name:Supreeth', { timeout: 6000 }).should('be.visible').click();
        cy.contains('button', 'Search').click();
        cy.waitForLoader();
    });
  });
});