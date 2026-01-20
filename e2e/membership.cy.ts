describe("New and Existing User Membership Automation Flow.", () => {
    beforeEach(() => {
        cy.visit('/home');
        cy.closeVideoPopup();
    });
    describe("User Membership - Pre and Post login", () => {
        it('New User Gold Subscription Flow', () => {
            cy.scrollTo('bottom');
            cy.contains('a', 'Gold Subscription').should('be.visible').click();
            cy.waitForLoader();

            cy.get('h2.title_cls').filter(':visible').should('contain.text', 'Gold');
            cy.contains('a', 'View Plan Details').should('exist');
            cy.wait(2000);
            cy.contains('h2', 'Gold Subscription Offers').should('be.visible');
            cy.contains('button', 'Sign up').click();
            cy.waitForLoader();
        });

        it("New User Diamond Subscription Flow", () => {
            cy.scrollTo('bottom');
            cy.contains('a', 'Diamond Subscription').should('be.visible').click();
            cy.waitForLoader();

            cy.get('h2.title_cls').should('be.visible').invoke('text').then(text => {
                expect(text.replace(/\s+/g, ' ').trim()).to.contain('Improve your collections');
                expect(text).to.contain('₹4,834/month');
                expect(text).to.contain('under Diamond Subscription');
            });
            cy.contains('button', 'Sign up').click();
            cy.waitForLoader();

            cy.get('#cy-business_name-input_field').type('UltraHumans');
            cy.get('#cy-mobile_number_inputfield').type('9652965219');
            cy.get('#cy-continue-btn').should('not.be.disabled').click();
            cy.waitForLoader();
            cy.contains('span', 'Sign in').should('exist').click();
            cy.waitForLoader();
            cy.get('body').type('{esc}');
            cy.get('mat-dialog-container').should('not.exist');

            cy.contains('.card', 'Diamond').contains('button', 'Subscribe').click();
            cy.waitForLoader();
            cy.get('input[formcontrolname="gstin"]').type('36AAACB2894G1ZQ');
            cy.contains('button', 'Continue').should('be.disabled');
            //Then proceed to payment to attain the diamond membership.
        });

        it("New user Platinum Membership Flow", () => {
            cy.scrollTo('bottom');
            cy.contains('a', 'Platinum Subscription').should('be.visible').click();
            cy.waitForLoader();

            cy.contains('h2', 'Platinum Plan Automates Collections for Serious SMEs').should('be.visible');
            cy.contains('button', 'Sign up').click();
            cy.waitForLoader();

            cy.get('#cy-business_name-input_field').type('UltraHumanes');
            cy.get('#cy-mobile_number_inputfield').type('9652965218');
            cy.get('#cy-continue-btn').should('not.be.disabled').click();
            cy.waitForLoader();
            cy.contains('span', 'Sign in').should('be.visible').click();
            cy.waitForLoader();
            cy.get('body').type('{esc}');
            cy.get('mat-dialog-container').should('not.exist');

            cy.contains('.card', 'Platinum').contains('button', 'Subscribe').should('be.visible').click();
            cy.waitForLoader();
            cy.get('input[formcontrolname="gstin"]').type('36AAACB2894G1ZQ');
            cy.contains('button', 'Continue').should('be.disabled');
            //Then proceed to payment to attain the platinum membership.
        });

        it("Existing User Upgrading Membership After Login to Diamond Membership.", () => {
            cy.emailLogin('supreeth.sanigarapu@recordent.com', 'Supreeth03#@');
            cy.navigateDashboard('Accounts', 'Subscription');

            cy.contains('button', 'Upgrade').should('be.visible').click();
            cy.waitForLoader();
            cy.contains('button', 'Pay Now').should('be.visible').click();
        });

        it("Existing User Upgrading Membership After Login to Platinum Membership.", () => {
            cy.emailLogin('supreeth.sanigarapu@recordent.com', 'Supreeth03#@');
            cy.navigateDashboard('Accounts', 'Subscription');

            cy.contains('label', 'Platinum').find('input[type="radio"]').check({ force: true });
            cy.contains('button', 'Upgrade').should('be.visible').click();
            cy.waitForLoader();
            cy.contains('button', 'Pay Now').should('be.visible').click();
        });
    });
});