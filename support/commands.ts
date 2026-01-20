Cypress.Commands.add('waitForLoader', () => {
  cy.get('.page-overlay-wrapper', { timeout: 10000 }).should('not.exist');
});

Cypress.Commands.add("loginSession",(identifier?: string, password?: string) => 
  {const loginId = identifier || Cypress.env("USER_IDENTIFIER");const loginPassword = password || Cypress.env("USER_PASSWORD");

    cy.session(
      ["recordent-login", loginId],
      () => {
        cy.visit("/login", { failOnStatusCode : false, timeout : 120000});

        cy.get("#cy-email-mobile-input", { timeout: 20000 }).should("be.visible").clear().type(loginId);
        cy.get("#cy-enter-password-btn").click();
        cy.get("#cy-password-input").should("be.visible").clear().type(loginPassword, { log: false });
        cy.get("#cy-sign-in-btn").click();
        cy.window().its("sessionStorage.ACCESS_TOKEN").should("exist");
      },
      {
        validate() {cy.window().its("sessionStorage.ACCESS_TOKEN").should("exist");}
      });
  });

Cypress.Commands.add("signupUser", (user) => {
  cy.visit("/sign-up");

  cy.get('#cy-business_name-input_field').should('be.visible').type(user.businessName);
  cy.get('#cy-mobile_number_inputfield').should('be.visible').type(user.mobile);
  cy.get('#cy-continue-btn').click();
  cy.get('button.record-button').click();
});

Cypress.Commands.add('selectOwlDate', (day: number) => {
  cy.get('.cdk-overlay-pane:visible')
    .within(() => {
      cy.contains('td span', new RegExp(`^${day}$`))
        .click();
    });

  cy.get('body').click(0, 0);

  cy.get('.cdk-overlay-backdrop').should('not.exist');
});

Cypress.Commands.add('navigateDashboard', (mainMenu, subMenu) => {
  cy.contains('.menu-item-content', mainMenu).filter(':visible').click();
  cy.get('ul.submenuCls').should('be.visible').contains('li.submenu-item', subMenu).click();
});