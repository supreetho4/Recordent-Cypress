describe("Changing the User's Password Flow.", () => {
    beforeEach(() => {
        cy.loginSession();
        cy.visit("/member/dashboard");
        cy.navigateDashboard('Settings', 'Change Password');
    });
    describe("Visiting Change Password Page and Changing the Password.", () => {
        it("Error Inducing Test Cases for Unsuccessful Password Change.", () => {
            cy.get('#cy-entercurrentpassword-inputfield').type('S').clear();
            cy.contains('Current Password is required').should('be.visible');

            cy.get('#cy-enter-new-password-inputfield').type('Swkjn').blur();
            cy.get('#cy-error_msg-invalid-password').should('contain.text', 'Password must contain a minimum of 8 characters');

            cy.get('#cy-enter-new-password-inputfield').clear();
            cy.contains('Current & New Password should not match, please re-enter your new password').should('be.visible');

            cy.get('#cy-enter-new-password-inputfield').type('Abcdefg3#');
            cy.get('#cy-re-enter-password-input').type('Abcdddd3#');
            cy.wait(1000);
            cy.contains('Password does not match, please re-enter your new password').should('be.visible');
            cy.get('#cy-confirm-cta').should('be.disabled');
        });

        it("Successful Password Change Flow", () => {
            cy.get('#cy-entercurrentpassword-inputfield').type('Supreeth03#@');
            cy.get('#cy-enter-new-password-inputfield').type('Abcdefg3#');
            cy.get('#cy-re-enter-password-input').type('Abcdefg3#');
            cy.get('#cy-confirm-cta').should('not.be.disabled');
        });
    });
});