describe("Viewing and Validation of Trade Credit Insurance Page", () => {
    beforeEach(() => {
        cy.emailLogin('supreeth.sanigarapu@recordent.com', 'Supreeth03#@');
        cy.navigateDashboard('Credit Risk', 'Trade Credit Insurance');
    });
    describe("Trade Credit Insurance Page Viewing and Validation", () => {
        it("Viewing the Trade Credit Insurance Main Page", () => {
            cy.get('#cy-tci-tab1').click();
            cy.get('#cy-tci-tab1-heading').should('have.text', 'TCI insures Non-Payment as well as Delayed Payments of your Accounts Receivable under the following eventualities! ');

            cy.get('#cy-tci-tab2').click();
            cy.get('#cy-tci-tab2-sub_heading').should('have.text', 'TCI transfers the Risk of Non-Payment and Delayed Payments to the Insurer, thereby offering the followingbenefits!');

            cy.get('#cy-tci-tab3').click();
            cy.get('#cy-tci-tab3-sub_heading').should('have.text', "Claims are usually settled within 30 Days unless there are any associated Legal Disputes. Here's how it works. ");
        });

        it("Avail Trade Credit Insurance Page Viewing & Validation", () => {
            cy.get('#cy-tci-avail-now-btn').click();

            cy.contains('a', 'Avail Trade Credit Insurance').should('be.visible');
            cy.get('input[formcontrolname="Sales1"]').check({ force: true });
            cy.get('input[formcontrolname="Sales2"]').check({ force: true });
            cy.get('input[formcontrolname="insuranceTurnOver"]').type('50000');
            cy.get('input[formcontrolname="averageAgeing"]').type('20000');
            cy.get('input[formcontrolname="lastYearDebt"]').type('10000')
            cy.get('select[formcontrolname="noOfCustomers"]').select('1 to 50');
        });
    });
});