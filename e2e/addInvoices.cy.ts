describe("Adding an Invoice Complete Flow", () => {
    it("Adding an Invoice Flow", () => {
        cy.loginSession();
        cy.visit("/member/managedues");

        cy.get('#cy-add_more-invoice').click();

        cy.get('input[formcontrolname="invoiceDate"]').click();
        cy.selectOwlDate(1);

        cy.get('input[formcontrolname="dueAmount"]').type('80000');

        cy.get('input[formcontrolname="invoiceNumber"]').type('34967');
        
        cy.get('input[type="radio"][formcontrolname="date_or_period"][value="option2"]').check({ force: true });
        cy.get('input[formcontrolname="creditPeriod"]').type('20');

        cy.contains('button', 'Add').click();
    });
});