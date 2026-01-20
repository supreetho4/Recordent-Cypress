describe("Checking Manage Accounts", () => {
    beforeEach(() => {
        cy.loginSession();
        cy.navigateDashboard('Accounts', 'Manage Accounts');
    });

    describe("Checking and Validating Manage Accounts Page", () => {
        it("Manage Accounts Validation Flow", () => {
            cy.get('#cy-account-details').should('have.text', 'Member Account Details');

            cy.get('#cy-business-details-header').should('have.text', 'Business Details');

            cy.scrollTo('bottom', { duration: 1000 });

            cy.get('#cy-business-addresss').should('have.text', 'Business Address');

            cy.get('#cy-bank-accounts_details').should('have.text', 'Bank Account Details');

            cy.get('#cy-relation_manager-details').should('have.text', 'Relationship Manager Details');
        });

        it('Link an Account', () => {
            cy.get('#cy-link_acc-Btn').click();
            cy.wait(1000);

            cy.get('#cy-popup-heading').should('have.text', 'Multi-GSTIN Multi-User Management');
        });
    });
});