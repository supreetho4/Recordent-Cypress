describe("Issuing Legal Notices", () => {
  beforeEach(() => {
      cy.loginSession();
      cy.navigateDashboard('Recovery', 'Legal Notices');
  });
  describe("Issue Demand Notice", () => {
    it("Demand Notice Flow", () => {
      cy.get('tbody').eq(0).find('label.legal_notice input[type="radio"]').check({ force: true });
      cy.get('#cy-send-demand-notice-btn').click();

      cy.contains('.valid-button', 'Continue').click();

      cy.contains('.continueBtnCls', 'Continue').click();

      cy.scrollTo('bottom', { duration: 1000 });
      cy.get('#cy-add-credits').should('be.visible').click();
    });
  });

  describe("View Legal Notice History", () => {
    it("Legal Notice History Flow", () => {
      cy.contains('button', 'Legal Notice History').click();
      cy.get('app-legalnoticehistory h1 span').should('contain.text', 'Legal Notice History');
    });
  });

  describe("Downloading Legal Notice History", () => {
    it("Download Legal Notice History Flow", () => {
      cy.contains('button', 'Legal Notice History').click({ force : true });
      cy.waitForLoader();
      cy.contains('button', 'Download History').click({ force : true});
    });
  });
});