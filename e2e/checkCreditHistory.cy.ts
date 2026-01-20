describe("Checking the Credit History Complete Flow", () => {
    it("Checking Credit History Flow", () => {
        cy.loginSession();
        cy.visit("/member/managedues/credithistory");

        cy.contains('a', 'Credit History').should('have.text', 'Credit History');

        cy.get('input[placeholder="Search by amount /  credits added"]').filter(':visible').type('200');
        cy.contains('Amount:200', { timeout: 6000 }).should('be.visible').click();
        cy.contains('button', 'Search').click();

        cy.get('#accordion tbody tr').first().find('td').eq(1).should('contain.text', '200');
    });
});