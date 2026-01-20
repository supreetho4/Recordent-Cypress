describe("Updating a User's Payment Complete Flow", () => {
    it("Update Payment Flow", () => {
        cy.loginSession();
        cy.visit("/member/managedues");

        cy.get('#cy-update_payment-buyer_level').click();

        cy.get('input[formcontrolname="payment_amount"]').type('5000');

        cy.get('input[formcontrolname="payment_date"]').click();
        cy.get('owl-dt-picker-16').find('td.owl-dt-calendar-cell span').contains('7').click();

        cy.contains('button', 'Update').click();
    });
});