describe("Buying and Validating Credits Prepaid", () => {
    beforeEach(() => {
        cy.loginSession();
        cy.visit("/member/managedues");
    });
    describe("Buying Credits Prepaid Flow", () => {
        it("Buying Credits Prepaid with a Coupon Code", () => {
            cy.contains('button', 'Buy Credits').click();
            cy.url().should('include', '/member/buycredits')

            cy.get('app-seller-payments .lbl_txt_buy_cr_cls input').type('200', { force: true });
            cy.get('#cy-referral_code-field').type('WELCOME25');
            cy.contains('app-seller-payments button', 'Apply').click({ force: true });
            cy.contains('app-seller-payments', 'Code Applied').should('be.visible');

            let original = 0;
            let discount = 0;
            let gst = 0;
            let uiFinal = 0;
            cy.get('input.amount').invoke('val').then(val => {
                original = Number(val);
            });

            cy.get('li:nth-child(1) h1 span').invoke('text').then(text => {
                discount = Number(text.replace(/[^0-9.-]/g, ''));
            });

            cy.get('li:nth-child(3) h1 span').invoke('text').then(text => {
                gst = Number(text.replace(/[^0-9.-]/g, ''));
            });

            cy.get('.panel_title_cls span.float-right').invoke('text').then(text => {
                uiFinal = Number(text.replace(/[^0-9.-]/g, ''));
            });

            let Final = original + discount + gst;
            cy.then(() => {
                cy.log('Original: ' + original);
                cy.log('Discount: ' + discount);
                cy.log('GST: ' + gst);
                cy.log('Expected Final: ' + Final);
                expect(uiFinal).to.eq(Final);
            });

            cy.get('#cy-add-credits').click();
        });

        it("Buying Credits Prepaid without a Coupon Code", () => {
            cy.contains('button', 'Buy Credits').click();

            cy.get('app-seller-payments .lbl_txt_buy_cr_cls input').type('200', { force: true });
            cy.get('#cy-add-credits').click();
        });

        it("Buying Credits Prepaid with an Invalid Coupon Code", () => {
            cy.contains('button', 'Buy Credits').click();

            cy.get('app-seller-payments .lbl_txt_buy_cr_cls input').type('200', { force: true });
            cy.get('#cy-referral_code-field').type('COUPONCODE');
            cy.contains('app-seller-payments button', 'Apply').click({ force: true });
            cy.contains('app-seller-payments', 'Invalid Code').should('be.visible');
            cy.get('#cy-add-credits').should('be.disabled');
        });
    });
});