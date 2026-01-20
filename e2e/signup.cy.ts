import { validCrenditals } from "../fixtures/auth/signup";

describe("Signup", () => {
    beforeEach(() => {
        cy.intercept("GET", "**/isEmailAvailable*").as("verifyEmail");
        cy.intercept("GET", "**/isMobileNumberAvailable*").as("verifyMobile");
        cy.intercept("POST", "**/generateOtp*").as("generateOtp");
        cy.visit('/sign-up');
    });
    //Mobile Test Cases
    describe.only("Name & Mobile Validated for Signup", () => {
        validCrenditals.MobileNumber.forEach((mobile) => {
            validCrenditals.BusinessName.forEach((business) => {
                it(`Should pass with Business: ${business.value} | Mobile: ${mobile.value}`, () => {
                    cy.get('#cy-business_name-input_field').should('be.visible').type(business.value);
                    cy.get('#cy-mobile_number_inputfield').should('be.visible').type(mobile.value);
                    cy.get('#cy-continue-btn').click();
                    //OTP Input
                    cy.get('button.record-button').click();
                });
            });
        });
    });
});