describe("E Arbitration Page Viewing and Validation.", () => {
    it("E Arbitration Validation Flow", () => {
        cy.loginSession();
        cy.visit("/member/recovery/e-arbitration")
        
        cy.contains('span.linkCls', 'E-Arbitration').should('be.visible');
        cy.get('#cy-e-arbitration-buyer-name').contains('Buyer Name');
        cy.get('#cy-e-arbitration-buyer-person_name').contains('Concerned Person Name');
        cy.get('#cy-e-arbitration-buyer-phone').contains('Contact Phone');
        cy.get('#cy-e-arbitration-buyer-name-gstin').contains('GSTIN / Business PAN');
        cy.get('#cy-e-arbitration-buyer-closing_balance').contains('Closing Balance');
        cy.get('#cy-e-arbitration-buyer-email_id').contains('Buyer Email ID');

        cy.contains('button', 'E-Arbitration History').click();
        cy.waitForLoader();
        cy.contains('a.linkCls', 'E-Arbitration History').should('be.visible');
    });
});