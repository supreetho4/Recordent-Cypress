describe("Checking Manage Accounts", () => {
    it("Manage Accounts Validation Flow", () => {
        cy.loginSession();
        cy.visit("/member/billing/info");
        cy.contains('button.invoice-receipt-tab-btn.invoice', 'Invoice').should('be.visible');
        cy.get('table thead th:nth-child(1)').should('contain.text', 'Invoice Number');

        cy.contains('button.invoice-receipt-tab-btn.receipt', 'Receipt').click();
        cy.waitForLoader();
        cy.get('table thead th:nth-child(1)').should('contain.text', 'Receipt Number');
    });
});