describe("Collection -> Manage Dues Page -> Rating a Buyer", () => {
    it("Rating a Buyer", () => {
        cy.loginSession();
        cy.visit("/member/managedues");
        cy.get('#cy-add_rating-btn').click();
        cy.wait(1000);

        cy.get('#cy-rating-options').select('5');
        cy.get('#cy-rating_submit-btn').click();
        cy.wait(1000);
    });
});