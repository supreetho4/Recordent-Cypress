import { PositiveLoginTestCases } from "../fixtures/auth/login";

describe("Login Page", () => {
    beforeEach(() => {
      cy.intercept("GET", "**/isEmailAvailable*").as("verifyEmail");
      cy.intercept("GET", "**/isMobileNumberAvailable*").as("verifyMobile");
      cy.intercept("POST", "**/auth/login").as("login");
      cy.intercept("POST", "**/generateOTP").as("generateOtp");
      cy.visit('/login');
      cy.closeVideoPopup();
    });
    describe.only("Member Login using Email", () => {
        Object.entries(PositiveLoginTestCases).forEach(([category, cases]) => {
            describe(`${category} Validation`, () => {
                cases.forEach((testElement) => {
                    it(`${testElement.type} - ${testElement.value}`, () =>{
                        cy.get('#cy-email-mobile-input').type(testElement.value);
                        cy.get('#cy-enter-password-btn').click();
                        cy.get('#cy-password-input').should('be.visible').type("Supreeth03#@");
                        cy.get('#cy-sign-in-btn').click();
                        cy.waitForLoader();
                        cy.url().should('include', '/dashboard');
                        cy.get('h6.sign-out').click();
                        cy.url().should('include', '/login');
                    });
                });
            });
        });
    });
});