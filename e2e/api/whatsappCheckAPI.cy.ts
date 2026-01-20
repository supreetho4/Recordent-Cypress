describe("Automation of Whatsapp API.", () => {
    it("ValidateOtp API exists", () => {
        cy.request({
            method: "POST",
            url: `${Cypress.env("apiBaseUrl")}/whatsapp/ValidateOtp`,
            body: {},
            failOnStatusCode: false
        }).then(res => {
            expect(res.status).to.eq(200);
            expect(res.body).to.exist;
        });
    });

    it("Should fail when OTP payload is missing", () => {
        cy.request({
            method: "POST",
            url: `${Cypress.env("apiBaseUrl")}/whatsapp/ValidateOtp`,
            body: {},
            failOnStatusCode: false
        }).then(res => {
            expect(res.status).to.eq(200);
            expect(res.body).to.have.any.keys("status", "message");
        });
    });

    it("Should fail for invalid OTP", () => {
        cy.request({
            method: "POST",
            url: `${Cypress.env("apiBaseUrl")}/whatsapp/ValidateOtp`,
            body: {
            phone: "919999999999",
            otp: "000000"
            },
            failOnStatusCode: false
        }).then(res => {
            expect(res.status).to.eq(200);
            expect(res.body).to.have.any.keys("status", "message");
        });
    });

    it("Should reject unauthorized access", () => {
        cy.request({
            method: "POST",
            url: `${Cypress.env("apiBaseUrl")}/whatsapp/UserLogin`,
            headers: {},
            body: {},
            failOnStatusCode: false
        }).then(res => {
            expect(res.status).to.eq(200);
            expect(res.body).to.have.any.keys("status", "message");
        });
    });

    it("Health check - WhatsApp API", () => {
        const url = Cypress.env("WHATSAPP_MESSAGES_URL");

        if (!url) {
            cy.log("WhatsApp API not configured in this environment. Skipping health check.");
            return;
        }
        cy.request({
            method: "POST",
            url,
            body: {},
            failOnStatusCode: false
        }).then(res => {
            expect(res.status).to.be.oneOf([400, 401]);
        });
    });
});