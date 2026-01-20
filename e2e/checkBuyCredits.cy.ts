describe("Buy Credits Validation", () => {
    it("Checking and Validating Buy Credits Page", () => {
        cy.loginSession();
        cy.visit("/member/managedues");

        cy.contains('button', 'Buy Credits').click({ force: true });
        cy.url().should('include', '/member/buycredits');

        cy.contains('a', 'Buy Credits').should('be.visible');
        cy.contains('h3', 'Payment Summary').should('be.visible');

        cy.get('app-seller-payments .lbl_txt_buy_cr_cls input').type('199', { force: true });
        cy.contains('app-seller-payments', 'Minimum purchase value is ₹200').should('be.visible');

        cy.get('.custom_container').contains('Check here to indicate that you have read and agree to the terms of the ');
        cy.get('#cy-add-credits').should('be.disabled');
    });
});