describe("Home Page Viewing ; Pre Login Module Checking", () => {
    beforeEach(() => {
        cy.visit('/home');
        cy.closeVideoPopup();
    });
    describe("Checking All the Modules Present on Homepage", () => {
        it("Visiting the home page of the website.", () => {
            cy.get('.col-lg-12.text-center')
            .contains('1,000s of SMEs are Improving Collections using Recordent').should('be.visible');

            cy.scrollTo('bottom');
            cy.contains('p', 'Our Motto is to Add Transparency and Trust between Buyers and Sellers').should('exist');
            cy.contains('button', 'Join Us').should('exist');
            cy.get('#solutionsSection').should('exist');
            cy.get('#sectorSection').should('exist');
            cy.get('#companySection').should('exist');
        });

        it("Navigating to Credit Registry Page from Home page.", () => {
            cy.contains('a', 'Credit Registry').should('be.visible').click();
            cy.waitForLoader();
            cy.contains('h2', 'Credit Registry for Businesses').should('be.visible');
            cy.contains('h2', 'Non-Banking Payments Reporting Platform for').should('be.visible');
            cy.contains('h3', 'Traders, Manufacturers & Service Providers').should('be.visible');
            cy.contains('button', 'Submit Dues Now!').should('exist');
            cy.contains('button', 'Book an Expert Call').should('exist');
        });

        it("Navigating to Pricing Page from Home page.", () => {
            cy.contains('a', 'Pricing').should('be.visible').click();
            cy.waitForLoader();
            cy.contains('h2', 'Plans That Help You Grow,').should('be.visible');
            cy.contains('span', 'More For Less').should('be.visible');
            cy.contains('button', 'Book a demo').should('be.visible');
            cy.contains('h2', 'Platinum').should('exist');
            cy.contains('h2', 'Diamond').should('exist');
        });

        it("Navigating to Sign in Page from Home page.", () => {
            cy.contains('button', 'Sign in').should('exist').click();
            cy.get('#cy-email-mobile-input').should('exist');
            cy.get('#continueOtp').should('exist');
            cy.get("#cy-enter-password-btn").should('exist');
        });

        it("Navigating to Sign up Page from Home page.", () => {
            cy.contains('button', 'Sign up').should('exist').click();
            cy.waitForLoader();
            cy.contains('h2', 'Sign Up').should('exist');
            cy.get('#cy-business_name-input_field').should('exist');
            cy.get('#cy-mobile_number_inputfield').should('exist');
        });
        it("Navigating back to the Home Page from a different page by clicking the logo.", () => {
            cy.contains('button', 'Sign in').click();
            cy.get('#cy-recordent-logo').click();
            cy.contains('button', 'Sign up').click();
            cy.closeVideoPopup();
        });
    });
});