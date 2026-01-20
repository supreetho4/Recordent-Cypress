describe("Backend API Automation -> Health Check.", () => {

    it("Health check Backend API Automation -> Credit Risk API is reachable", () => {
        cy.request({
            method: "POST",
            url: `${Cypress.env('apiBaseUrl')}/users/reports/getAllReportRequestsWithFilters`,
            headers: {
            "x-recordent-token": Cypress.env("RECORDENT_TOKEN"),
            "content-type": "application/json"
            },
            body: {
            reqData: {
                page: 1,
                limit: 1
            }
            },
            failOnStatusCode: false
        }).then(res => {
            expect(res.status).to.be.oneOf([200, 401]);
        });
    });

    it("Health check Backend API Automation - Notifications API is reachable", () => {
        cy.request({
            method: "POST",
            url: `${Cypress.env("apiBaseUrl")}/getAdminNotifications`,
            headers: {
            "content-type": "application/json"
            },
            body: {},
            failOnStatusCode: false
        }).then(res => {
            expect(res.status).to.be.oneOf([200, 401]);
        });
    });
});