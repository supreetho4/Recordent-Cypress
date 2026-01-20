describe("Notification History Tests", () => {
    it("Notification History Flow", () => {
        cy.loginSession();
        cy.visit("/member/notificationhistory");

        cy.contains('a', 'Notification History').should('exist');
        cy.get('#cy-sms-sent').should('have.text', ' SMS Notifications ');
        cy.get('#cy-whatsapp-sent').should('have.text', ' WhatsApp Notifications ');
        cy.get('#cy-email-sent').should('have.text',  ' Email Notifications ');
        cy.get('#cy-ivr-sent').should('have.text', ' IVR Notifications ');
    });
});