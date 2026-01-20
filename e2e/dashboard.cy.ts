describe("Dashboard Component Viewing and Validation Flow", () => {
    it("Logging in, entering dashboard and checking all the components.", () => {
        cy.loginSession();
        cy.visit("/member/dashboard");
        cy.contains('span.linkCls', 'Dashboard').should('be.visible');
        cy.contains('h5', 'Collections Overview').should('be.visible');
        cy.contains('h5', 'Overdue Rate').should('be.visible');
        cy.contains('h5', 'Payment Status').should('be.visible');
        cy.contains('h5', 'Credit Assessment Overview').should('be.visible');
    });
});