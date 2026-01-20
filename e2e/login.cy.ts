import { emailMobileTestCases, passwordTestCases, PositiveLoginTestCases } from "../fixtures/auth/login";

describe("Login Page", () => {
    beforeEach(() => {
        cy.visit('/login');
        cy.closeVideoPopup();
    });
    
    describe("Email & Mobile Validations (Failing Test Cases)", () => {
        Object.entries(emailMobileTestCases).forEach(([category, groups]) => {
            describe(`${category} validation`, () => {
                Object.entries(groups).forEach(([subCategory, cases]) => {
                    describe(`Failed ${subCategory} Validations Test Cases`, () => {
                        cases.forEach((testElement) => {
                            it(`${testElement.type} - ${testElement.value}`, () => {
                                cy.get('#cy-email-mobile-input').type(testElement.value);
                                cy.get('#cy-enter-password-btn').click();
                                cy.get(`#${testElement.errorFieldId}`, { timeout: 5000 }).should("be.visible")
                                .and("contain.text", testElement.error);
                            });
                        });
                    });
                });
            });
        });
    });

    describe("Password Validation (Failing Test Cases)", () => {
        Object.entries(passwordTestCases).forEach(([category, cases]) => {
            describe(`Failed ${category} validation Test Cases`, () => {
                cases.forEach((testElement) => {
                    it(`${testElement.type} - ${testElement.value}`, () => {
                        cy.get('#cy-email-mobile-input').type('7989425824');
                        cy.get('#cy-enter-password-btn').click();
                        cy.get('#cy-password-input').type(testElement.value);
                        cy.get('#cy-sign-in-btn').click();
                        cy.get(`#${testElement.errorFieldId}`, { timeout: 5000 }).should("be.visible")
                        .and("contain.text", testElement.error);
                    });
                });
            });
        });
    });

    describe("Member Login using Email & Mobile Number (PASS)", () => {
        Object.entries(PositiveLoginTestCases).forEach(([category, cases]) => {
            describe(`${category} Validation`, () => {
                cases.forEach((testElement) => {
                    it(`${testElement.type} - ${testElement.value}`, () =>{
                        cy.get('#cy-email-mobile-input').type(testElement.value);
                        cy.get('#cy-enter-password-btn').click();
                        cy.get('#cy-password-input').should('be.visible').type("Supreeth03#@");
                        cy.get('#cy-sign-in-btn').click();
                        cy.url().should('include', '/dashboard');
                    });
                });
            });
        });
    });
});