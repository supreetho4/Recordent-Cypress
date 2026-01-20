describe("Testing the Deep Linking Use Cases.", () => {
    it("Visiting the Homepage Components", () => {
        cy.visit('/home');
        cy.closeVideoPopup();

        cy.visit('/login');
        cy.contains('span', 'Sign in').should('exist');

        cy.visit('/sign-up');
        cy.get('#cy-business_name-input_field').should('be.visible');

        cy.visit('/credit-registry');
        cy.contains('h1', 'Credit Registry for Businesses').should('exist');

        cy.visit('/pricing');
        cy.get('li.plat_dimond_adj_cls').contains('button', 'Subscribe').should('exist');
    });

    it("Post-Login Dashboard Deep Linking Use Cases.", () => {
        cy.loginSession();
        cy.visit('/member/managedues');
        cy.contains('a', 'Manage Dues').should('exist');

        cy.visit('/member/disputes');
        cy.contains('button', 'Download Disputes').should('exist');

        cy.visit('/member/buyerassignment');
        cy.contains('a', 'Buyer Assignment').should('exist');

        cy.visit('/member/recovery/e-arbitration');
        cy.contains('button', 'E-Arbitration History').should('exist');

        cy.visit('/member/creditreports');
        cy.contains('button', 'View Report History').should('exist');

        cy.visit('/member/tradeinsurance');
        cy.contains('span', 'Trade Credit Insurance').should('exist');

        cy.visit('/member/analytics/landing');
        cy.contains('h1', 'Analytics').should('exist');

        cy.visit('/member/users');
        cy.get('#cy-add-user-btn').should('exist');

        cy.visit('/member/userroles');
        cy.contains('span', 'Roles & Permissions').should('exist');

        cy.visit('/member/billing/info');
        cy.contains('button' ,'Invoice');

        cy.visit('/member/membership/info');
        cy.contains('span', 'Subscription').should('exist');

        cy.visit('/member/configuration');
        cy.contains('a', 'Configuration').should('exist');

        cy.visit('/member/changepassword');
        cy.get('#cy-entercurrentpassword-inputfield').should('exist');
    });
});