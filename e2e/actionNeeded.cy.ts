describe("Action Needed Section Viewing", () => {
    it("Action Needed Viewing Flow", () => {
        cy.loginSession();
        cy.visit("/member/notificationhistory");
        cy.contains('button', 'Notification History').click();
        cy.contains('Notification History').should('be.visible');
        cy.get('#cy-action-needed').click();
        cy.get('#cy-no_records-found').should('be.visible');
    });
});