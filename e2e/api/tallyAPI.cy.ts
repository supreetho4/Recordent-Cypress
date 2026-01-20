describe("Automation of Backend Tally APIs.", () => {
    let token: string;
    const userId = Cypress.env("USER_ID"); 
    before(() => {
        cy.emailLogin("supreeth.sanigarapu@recordent.com", "Supreeth03#@");

        cy.window().then(win => {
            token = win.sessionStorage.getItem("ACCESS_TOKEN") as string;
            expect(token, "Auth token should exist").to.be.a("string").and.not.be.empty;

            Cypress.env("RECORDENT_TOKEN", token);

            const payload = JSON.parse(atob(token.split(".")[1]));
            Cypress.env("USER_ID", payload.id);
        });
    });
    it("Should accept tally data upload and schedule processing", () => {
        cy.request({
        method: "POST",
        url: `${Cypress.env("apiBaseUrl")}/users/${userId}/syncTallyData`,
        headers: {
            "x-recordent-token": token,
            "content-type": "application/json"
        },
        body: {
            data: {
            companyid: "TEST_COMPANY_001",
            vouchers: [
                {
                voucherId: "V-001",
                amount: 1000
                }
            ]
            }
        },
        failOnStatusCode: false
        }).then(res => {
        expect(res.status).to.eq(200);
        if (res.body.status === true) {
            expect(res.body.message.toLowerCase()).to.include("uploaded");
        } else {
            expect(res.body).to.have.property("errCode");
            expect(res.body.message).to.be.a("string");
        }
        });
    });

    it("Should handle missing companyId safely", () => {
        cy.request({
        method: "POST",
        url: `${Cypress.env("apiBaseUrl")}/users/${userId}/syncTallyData`,
        headers: {
            "x-recordent-token": token,
            "content-type": "application/json"
        },
        body: {
            data: {
            vouchers: []
            }
        },
        failOnStatusCode: false
        }).then(res => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.property("status");
        });
    });

    it("Should reject request when auth token is missing", () => {
        cy.request({
        method: "POST",
        url: `${Cypress.env("apiBaseUrl")}/users/${userId}/syncTallyData`,
        body: {},
        failOnStatusCode: false
        }).then(res => {
        expect(res.status).to.eq(200);
        expect(res.body.status).to.eq(false);
        expect(res.body).to.have.property("errCode");
        expect(res.body.message.toLowerCase()).to.include("token");
        });
    });

    it("Should reject request with invalid userid", () => {
        cy.request({
        method: "POST",
        url: `${Cypress.env("apiBaseUrl")}/users/invalid/syncTallyData`,
        headers: {
            "x-recordent-token": token,
            "content-type": "application/json"
        },
        body: {},
        failOnStatusCode: false
        }).then(res => {
        expect(res.status).to.eq(200);
        expect(res.body.status).to.eq(false);
        expect(res.body).to.have.property("errCode");
        expect(res.body.message).to.be.a("string");
        });
    });
});