describe("Validating Overdue Payments", () => {
    it("Updating Buyer Details Flow", () => {
        cy.loginSession();
        cy.visit("/member/managedues");

        cy.get('#cy-update_payment-buyer_level').click();

        cy.get('input[formcontrolname="payment_amount"]').type('0');
        cy.get('#accordion tr:nth-child(2) button.record-button').click({ force: true });
        cy.get('.text-danger').should('have.text', ' Payment Amount should be 1 or above  Payment Date is required ');

        cy.get('input[formcontrolname="payment_amount"]').type('500');
        cy.get('input[formcontrolname="payment_date"]').click();
        cy.get('#owl-dt-picker-0 td[aria-label="1 December 2025"] span').click({ force: true });
        cy.get('#accordion tr:nth-child(2) button.record-button').click({ force: true });
    });
});