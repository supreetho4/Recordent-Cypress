// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

//Use the waitForLoader into the click() function directly.

// Cypress.Commands.overwrite('type', (originalFn, subject, text, options) => {
//   return originalFn(subject, text, options).then(() => {
//     return cy.waitForLoader();
//   });
// });

// Cypress.Commands.overwrite('click', (originalFn, subject, options) => {
//   return originalFn(subject, options).then(() => {
//     return cy.waitForLoader();
//   });
// });