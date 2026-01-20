describe("Adding a Buyer Complete Flow", () => {
    it("Adding an Individual Buyer Flow", () => {
        cy.loginSession();
         cy.visit("/member/managedues");
        cy.get('#cy-add_new_buyer-btn', { timeout: 20000 }).should('be.visible').click();

        cy.get('#cy-individual-buyer').click();

        cy.get('#cy-individual-mobile-input-field').type('7989425825');
        cy.get('#cy-verify-mobile').click();

        cy.get('#indCustomerDetails div div:nth-child(1) input').type('Sam Banks');
        cy.get('input[formcontrolname="custEmail"]:visible').type('sambanks@gmail.com');
        cy.get('select[formcontrolname="state"]').select('Telangana');
        cy.get('#cy-individual-save-cta').click();

        cy.get('#customerDetails').contains('span', 'Skip').click();

        cy.get('#cy-invoice-date-input-field').click();
        cy.get('.owl-dt-calendar-cell-content').contains(/^1$/).click();
        cy.get('.cdk-overlay-backdrop').click({ force: true });
        cy.get('#cy-invoice-date-input-field').should('not.have.value', '');

        cy.get('[data-cy="cy-due-amount-input-field"]').type('5000');

        cy.get('#cy-due-date-input-field').click({ force : true });
        cy.get('.owl-dt-calendar-cell-content').contains(/^25$/).click();
        cy.get('.cdk-overlay-backdrop').click({ force: true });
        cy.scrollTo('bottom');

        cy.get('#cy-due-details-save-btn').click();
        cy.get('app-individual form button').click();
    });
});