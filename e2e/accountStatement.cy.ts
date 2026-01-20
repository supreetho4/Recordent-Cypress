describe("Downloading Account Statement Complete Flow", () => {
    it("Account Statement Download Flow", () => {
        cy.loginSession();
        cy.visit("/member/managedues/accountstatement");
        cy.contains("p.icons_txt", "Accounts Statement").click();
        cy.wait(2000);

        cy.contains("a", "Statement of Account").should("exist");

        cy.get('#cy-download-soa').click();
    });
});