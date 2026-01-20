describe("Checking Disputes Page Complete Flow", () => {
    it("Disputes Page Flow", () => {
        cy.loginSession();
        cy.visit("/member/disputes");
        cy.get('input[placeholder="Search"]').filter(':visible').type('Supreeth');
        cy.wait(1000);
        cy.contains('Customer Name:Supreeth', { timeout: 6000 }).should('be.visible').click();
        cy.contains('button', 'Search').click();

        cy.contains('button', 'Download Disputes').click();
        cy.wait(2000);
        cy.get('#cy-confirm-dialog-cancel-btn').click();
    });
});