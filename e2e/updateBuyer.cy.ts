describe("Updating a Buyer's Details", () => {
    it("Updating Buyer Details Flow", () => {
        cy.loginSession();
        cy.visit("/member/managedues");

        cy.get('#accordion img').eq(0).click({ force: true });
        cy.get('h2.text-center > .text-center').should('be.visible');
        cy.get('.mar_top15 > :nth-child(1) > .form-control').should('be.visible');
        cy.get('.mar_top15 > :nth-child(1) > .form-control').clear();
        cy.get('.mar_top15 > :nth-child(2) > .mar_bot5').click();
        cy.get('.text-danger').should('have.text', ' GSTIN number is required ');

        cy.get('.mar_top15 > :nth-child(2) > .form-control').clear();
        cy.get('.mar_top15 > :nth-child(2) > .form-control').type('ab');
        cy.get(':nth-child(2) > .text-danger').should('have.text', ' Please Enter Minimum 3 characters ');

        cy.get(':nth-child(2) > :nth-child(2) > .form-control').clear();
        cy.get(':nth-child(2) > :nth-child(3) > .form-control').click();
        cy.get(':nth-child(2) > :nth-child(2) > .text-danger').should('have.text', ' Concerned person name is required ');

        cy.get(':nth-child(2) > :nth-child(4) > .form-control').clear();
        cy.get(':nth-child(2) > :nth-child(3) > .form-control').click();
        cy.get(':nth-child(4) > .text-danger').contains(" Concern person's Phone number is required ");
        cy.get(':nth-child(2) > :nth-child(4) > .form-control').type('111111');
        cy.get(':nth-child(4) > .text-danger').contains(' Please enter a valid Phone number ');
        cy.get(':nth-child(2) > :nth-child(4) > .form-control').clear();
        
        cy.get('.legalnoticeFormCls > .record-button').should('be.disabled');

        cy.get('.mar_top15 > :nth-child(1) > .form-control').type('AACCB1235K');
        cy.get('.mar_top15 > :nth-child(2) > .form-control').type('Chat GPT');
        cy.get(':nth-child(2) > :nth-child(2) > .form-control').type('G');
        cy.get(':nth-child(2) > :nth-child(4) > .form-control').type('9652171719');
        cy.get(':nth-child(3) > :nth-child(3) > .form-control').select('Telangana');
        cy.get(':nth-child(3) > :nth-child(2) > .form-control').select('Hyderabad');

        cy.get('.ng-tns-c91-4 > .ng-star-inserted > :nth-child(1)').should('be.visible').click();
    });
});