describe("Credit Risk API Backend Automation.", () => {
    before(() => {
        cy.emailLogin("supreeth.sanigarapu@recordent.com", "Supreeth03#@");
        cy.window().then(win => {
            const token = win.sessionStorage.getItem('ACCESS_TOKEN');
            expect(token, 'Auth token should exist').to.be.a('string').and.not.be.empty;
            Cypress.env('RECORDENT_TOKEN', token);
        });
    });
    it("should return filtered credit risk reports for a valid request.", () => {
        cy.request({
            method: 'POST',
            url: `${Cypress.env('apiBaseUrl')}/users/reports/getAllReportRequestsWithFilters`,
            headers: {
                'x-recordent-token': Cypress.env('RECORDENT_TOKEN'),
                'content-type': 'application/json'
            },
            body: {
                reqData: Cypress.env('CREDIT_RISK_REQDATA')
            },
            failOnStatusCode: false
        }).then(res => {
            expect(res.status).to.eq(200);
            expect(res.body).to.exist;
            expect(res.body).to.have.any.keys('data', 'message', 'success');
        });
    });

    it("should reject the request when an invalid auth token is provided.", () => {
        cy.clearCookies();
        cy.clearLocalStorage();

        cy.request({
            method: "POST",
            url: `${Cypress.env('apiBaseUrl')}/users/reports/getAllReportRequestsWithFilters`,
            headers: {
            "x-recordent-token": "invalid_token",
            "content-type": "application/json"
            },
            body: {
            reqData: {}
            },
            failOnStatusCode: false
        }).then(res => {
            expect(res.status).to.eq(401);
            expect(res.body).to.be.an("object");
        });
    });
});