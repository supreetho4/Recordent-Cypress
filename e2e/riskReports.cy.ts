describe("Risk Reports Page Viewing and Validation", () => {
    beforeEach(() => {
        cy.loginSession();
        cy.navigateDashboard('Credit Risk', 'Risk Reports');
    });
    describe("Viewing and Validating all the functions of Risk Reports Module", () => {
        it("Viewing Risk Reports Main Page", () => {
            cy.contains('a', 'Risk Reports').should('be.visible');
            cy.contains('h2', ' Individual Equifax Bureau Report ').should('be.visible');
        });

        it("Individual Equifax Bureau Report Page Viewing and Validations", () => {
            cy.contains('button', 'Check Now').eq(0).click({force : true});

            cy.contains('a', 'Individual Equifax Bureau Report').should('be.visible');
            cy.get('input[formcontrolname="customerName"]').type('su');
            cy.wait(1000);
            cy.contains('span', 'Please Enter Minimum 3 characters').should('be.visible');
            cy.get('input[formcontrolname="customerName"]').clear();
            cy.contains("span", "Enter Buyer's Name").should('be.visible');

            cy.get('input[formcontrolname="contactNumber"]').type('798942582');
            cy.wait(1000);
            cy.contains('span', 'Mobile Number invalid').should('be.visible');

            cy.get('input[formcontrolname="contactNumber"]').clear().type('1234567890');
            cy.wait(1000);
            cy.contains('span', 'Mobile Number invalid').should('be.visible');
            cy.get('input[formcontrolname="contactNumber"]').clear();
            cy.wait(1000);  

            cy.contains("span", "Buyer").should('be.visible');
            cy.contains('button', 'continue').should('be.disabled');

            cy.get('input[formcontrolname="customerName"]').type('supreeth');
            cy.get('input[formcontrolname="contactNumber"]').type('7989425824');
            cy.get('input[formcontrolname="checkBox"]').check({ force: true });
            cy.contains('button', 'continue').should('not.be.disabled');
        });
            //Business Equifax Bureau Report section not present in dev
            //Even after inputting the correct values, the continue button is disabled *bug*
        
        it("Viewing & checking the fucntion of Risk Report History", () => {
            cy.contains('button', 'View Report History').click();
            cy.contains('a.d-none.d-lg-block', 'Individual Equifax Bureau Report ').should('be.visible');
            cy.get('app-reporthistorymain li.col-lg-2 label span').eq(0).click({ force: true });
            cy.get('app-reporthistorymain li.col-lg-2 label span').eq(1).click({ force: true });
            cy.get('app-reporthistorymain li.col-lg-2 label span').eq(2).click({ force: true });
        });
    });
});