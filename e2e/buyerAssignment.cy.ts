describe("Viewing and Validating the Buyer Assignment Page.", () => {
    beforeEach(() => {
      cy.loginSession();
      cy.visit("/member/dashbaord");
      cy.navigateDashboard('Collections', 'Buyer Assignment');
    });
    describe("Viewing and Validating the Buyer Assignment Page.", () => {
        it("Buyer Assignment -> Buyer View Page Viewing and Validating.", () => {
            cy.contains('label', 'All').find('input[type="radio"]').check({ force: true });
            cy.get('tbody tr').first().find('td').first().find('input[type="checkbox"]').check({ force: true });
            cy.get('input[formcontrolname="item"]').type('Supreeth Ltd');
            cy.get('#cy-search-btn').click();
            cy.contains('label', 'Unassigned').find('input[type="radio"]').check({ force: true });
        });

        it("Buyer Assignment -> Buyer View Page Viewing and Validating.", () => {
            cy.get('app-switchtoggle input[type="checkbox"]').check({ force: true });
            cy.contains('label', 'All').find('input[type="radio"]').check({ force: true });
            cy.get('tbody tr').first().find('td').first().find('input[type="checkbox"]').check({ force: true });
            cy.get('input[formcontrolname="item"]').type('Supreeth Ltd');
            cy.get('#cy-search-btn').click();
            cy.contains('label', 'Unassigned').find('input[type="radio"]').check({ force: true });
        });
    });
});