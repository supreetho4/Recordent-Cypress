describe("Collection -> Manage Dues Page -> Rating a Buyer", () => {
    it("Rating a Buyer", () => {
        cy.loginSession();
        cy.visit("/member/managedues");

        cy.get('#cy-add-rating').click();
        cy.wait(1000);

        cy.get('select.form-control').select('Occasionally On Time ***');
        cy.wait(1000);
        cy.contains('button', 'Update').click();
        cy.waitForLoader();
    });
});