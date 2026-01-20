declare namespace Cypress {
  interface Chainable {
    loginSession(identifier?: string, password?: string): Chainable<void>;
    signupUser(user: {businessName: string;mobile: string;password?: string;}): Chainable<void>;
    waitForLoader(): Chainable<void>;
    verifyHomePage(): Chainable<void>;
    selectOwlDate(day: number): chainable<void>;
    navigateDashboard(mainMenu: string, subMenu: string): chainable<void>;
  }
}