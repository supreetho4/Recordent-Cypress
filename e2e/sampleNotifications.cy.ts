describe("Sample Notifications Validation Testing", () => {
    beforeEach(() => {
        cy.loginSession();
        cy.visit("/member/samplenotifications");
    });
    describe("Sample Notifications Validation", () => {
        it("Sample Notifications Validation - Sample SMS", () => {
            cy.get('#cy-sample-sms').click();
            cy.url().should('include', '/member/smsnotification');
            cy.get('input[type="radio"][value="EnglishBureau"]').parent().click({ force: true });

            cy.contains('button', '1 to 30').click();
            cy.contains('p.list-text', 'Hi <Buyer Name>, your payment of ₹ 1,00,000 to <Seller Name> is now overdue. Details are uploaded on Recordent. Check details here').should('be.visible');
            
            cy.contains('button', '31 to 60').click();
            cy.contains('p.list-text', 'You can check your outstanding dues details to <Seller Name> on your Recordent Dashboard. Click here ').should('be.visible');
        });

        it("Sample Notifications Validation - Sample Whatsapp", () => {
            cy.contains('#sampleWhatsapp', 'Sample Whatsapp').should('be.visible').click();
            cy.url().should('include', '/member/whatsappnotification');

            cy.contains('button', '1 to 30').click();
            cy.contains('p.list-text', 'is now overdue').should('be.visible');
        });

        it("Sample Notifications Validation - Sample Email", () => {
            cy.contains('#sampleEmail', 'Sample Email').should('be.visible').click();
            cy.url().should('include', '/member/emailnotification');

            cy.get('p.list-text').should('contain.text', 'This is with reference to your overdue payment details')
            .and('contain.text', 'shows as overdue on Recordent').and('contain.text', 'Please ignore if already paid')
            .and('contain.text', 'Best Regards');
        });

        it("Sample Notifications Validation - Sample IVR", () => {
            cy.contains('#sampleIVR', 'Sample IVR').should('be.visible').click();
            cy.url().should('include', '/member/ivrnotification');

            cy.contains('a','Sample IVR').should('be.visible');
        });
    });
});