describe("Checking User Management Complete Flow", () => {
    beforeEach(() => {
      cy.emailLogin('supreeth.sanigarapu@recordent.com', 'Supreeth03#@');
      cy.navigateDashboard('Accounts', 'User Management');
    });

    describe("User Management", () => {
        it("User Management Flow", () => {
            cy.contains('span', 'User Management').should('be.visible');
            cy.contains('th', 'User Name').should('be.visible');
            cy.contains('th', 'Contact Details').should('be.visible');
            cy.contains('th', '# Buyers assigned').should('be.visible');

            cy.get('#cy-info-btn').click();

            cy.get('#cy-basic-information-heading').should('be.visible');
            cy.contains('h2', 'Accounts & Role Information').should('have.visible');
        });
    });
});