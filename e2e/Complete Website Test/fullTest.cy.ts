describe("Full E2E Recordent Website Test.", () => {
    beforeEach(() => {
        cy.loginSession();
        cy.visit('/member/dashboard');
    });

    it("Lands on dashboard", () => {
        cy.contains('span.linkCls', 'Dashboard').should('be.visible');
        cy.contains('h5', 'Collections Overview').should('be.visible');
        cy.contains('h5', 'Overdue Rate').should('be.visible');
        cy.contains('h5', 'Payment Status').should('be.visible');
        cy.contains('h5', 'Credit Assessment Overview').should('be.visible');
    });

    // it("Adding an individual buyer flow", () => {
    //     cy.visit("/member/managedues");
    //     cy.get('#cy-add_new_buyer-btn', { timeout: 20000 }).should('be.visible').click();

    //     cy.get('#cy-individual-buyer').click();

    //     cy.get('#cy-individual-mobile-input-field').type('7989425825');
    //     cy.get('#cy-verify-mobile').click();

    //     cy.get('#indCustomerDetails div div:nth-child(1) input').type('Sam Banks');
    //     cy.get('input[formcontrolname="custEmail"]:visible').type('sambanks@gmail.com');
    //     cy.get('select[formcontrolname="state"]').select('Telangana');
    //     cy.get('#cy-individual-save-cta').click();

    //     cy.get('#customerDetails').contains('span', 'Skip').click();

    //     cy.get('#cy-invoice-date-input-field').click();
    //     cy.get('.owl-dt-calendar-cell-content').contains(/^1$/).click();
    //     cy.get('.cdk-overlay-backdrop').click({ force: true });
    //     cy.get('#cy-invoice-date-input-field').should('not.have.value', '');

    //     cy.get('[data-cy="cy-due-amount-input-field"]').type('5000');

    //     cy.get('#cy-due-date-input-field').click({ force : true });
    //     cy.get('.owl-dt-calendar-cell-content').contains(/^25$/).click();
    //     cy.get('.cdk-overlay-backdrop').click({ force: true });
    //     cy.get('#cy-due-date-input-field').should('not.have.value', '');
    //     cy.scrollTo('bottom');

    //     cy.get('#cy-due-details-save-btn').click();
    //     cy.get('app-individual form button').click();
    // });

    it("Updating the existing buyer flow", () => {
        cy.visit("/member/managedues");

        cy.get('#accordion').find('img[src*="profile_edit_icon"]').first().should('be.visible').click();
        cy.get('img[src*="profile_edit_icon_active"]').should('be.visible').click();
        cy.get('input[formcontrolname="GSTIN"]').clear();
        cy.contains('span.text-danger', 'GSTIN number is required').should('be.visible');
        cy.get('input[formcontrolname="GSTIN"]').type('AACCB1235K');

        cy.get('input[formcontrolname="businessName"]').clear().type('ab');
        cy.contains('span.text-danger', 'Please Enter Minimum 3 characters').should('be.visible');
        cy.get('input[formcontrolname="businessName"]').type('Chat GPT');

        cy.get('input[formcontrolname="concernPersonName"]').clear();
        cy.get('input[formcontrolname="concernPersonName"]').click();
        cy.contains('span.text-danger', 'Concerned person name is required').should('be.visible');
        cy.get('input[formcontrolname="concernPersonName"]').clear().type('Chat');

        cy.get('input[formcontrolname="concernPersonPhoneNo"]').clear();
        cy.get('input[formcontrolname="concernPersonPhoneNo"]').click();
        cy.contains("span.text-danger", "Concern person's Phone number is required").should('be.visible');
        cy.get('input[formcontrolname="concernPersonPhoneNo"]').type('111111');
        cy.contains('span.text-danger', 'Please enter a valid Phone number').should('be.visible');
        cy.get('input[formcontrolname="concernPersonPhoneNo"]').clear();
        cy.get('input[formcontrolname="concernPersonPhoneNo"]').type('9652171719');
        
        cy.get('select[formcontrolname="city"]').select('Hyderabad');
        cy.get('select[formcontrolname="state"]').select('Telangana');

        cy.contains('button', 'Update').should('not.be.disabled');
        cy.contains('button', 'Cancel').click();
    });

    it("Rating a buyer", () => {
        cy.visit("/member/managedues");

        cy.get('#cy-add_rating-btn').click();

        cy.get('#cy-rating-options').select('5');
        cy.get('#cy-rating_submit-btn').click();
    });

    it("Updating an existing buyer's rating", () => {
        cy.visit("/member/managedues");

        cy.get('#cy-add-rating').click();

        cy.get('select.form-control').select('Occasionally On Time ***');
        cy.contains('button', 'Update').click();
        cy.waitForLoader();
    });

    it("Adding an Invoice Flow", () => {
        cy.visit("/member/managedues");

        cy.get('#cy-add_more-invoice').click();

        cy.get('input[formcontrolname="invoiceDate"]').click();
        cy.get('.owl-dt-calendar-cell-content').contains(/^1$/).click();
        cy.get('.cdk-overlay-backdrop').click({ force: true });
        cy.get('.cdk-overlay-backdrop').should('not.exist');
        cy.get('.cdk-overlay-pane').should('not.exist');
        cy.get('input[formcontrolname="invoiceDate"]').should('not.have.value', '');

        cy.get('input[formcontrolname="dueAmount"]').type('80000');

        cy.get('input[formcontrolname="invoiceNumber"]').type('34967');
        
        cy.get('input[type="radio"][formcontrolname="date_or_period"][value="option2"]').check({ force: true });
        cy.get('input[formcontrolname="creditPeriod"]').type('20');

        cy.contains('button', 'Add').click();
    });

    it("Update Payment Flow", () => {
        cy.visit("/member/managedues");

        cy.get('#cy-update_payment-buyer_level').click();

        cy.get('input[formcontrolname="payment_amount"]').type('5000');

        cy.get('input[formcontrolname="payment_date"]').click();
        cy.get('.owl-dt-calendar-cell-content').contains(/^7$/).click();
        cy.get('.cdk-overlay-backdrop').click({ force: true });
        cy.get('input[formcontrolname="payment_date"]').should('not.have.value', '');

        cy.contains('button', 'Update').click();
    });

    it("Checking and Validating Buy Credits Page", () => {
        cy.visit("/member/managedues");
        cy.contains('button', 'Buy Credits').click({ force: true });

        cy.contains('a', 'Buy Credits').should('be.visible');
        cy.contains('h3', 'Payment Summary').should('be.visible');

        cy.get('app-seller-payments .lbl_txt_buy_cr_cls input').type('199', { force: true });
        cy.contains('app-seller-payments', 'Minimum purchase value is ₹200').should('be.visible');

        cy.get('.custom_container').contains('Check here to indicate that you have read and agree to the terms of the ');
        cy.get('#cy-add-credits').should('be.disabled');
    });

    it("Checking Credit History Flow", () => {
        cy.visit("/member/managedues");

        cy.contains('a', 'Credit History').should('be.visible').click();

        cy.get('input[placeholder="Search by amount /  credits added"]').filter(':visible').type('200');
        cy.contains('Amount:200', { timeout: 6000 }).should('be.visible').click();
        cy.contains('button', 'Search').click();

        cy.get('#accordion tbody tr').first().find('td').eq(1).should('contain.text', '200');
    });

    describe("Buying Credits Prepaid Flow", () => {
        beforeEach(() => {
            cy.visit("/member/managedues");
        });
        it("Buying Credits Prepaid with a Coupon Code", () => {
            cy.contains('button', 'Buy Credits').click();

            cy.get('app-seller-payments .lbl_txt_buy_cr_cls input').type('200', { force: true });
            cy.get('#cy-referral_code-field').type('WELCOME25');
            cy.contains('app-seller-payments button', 'Apply').click({ force: true });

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

    it("Updating buyer's payment Details Flow", () => {
        cy.loginSession();
        cy.visit("/member/managedues");

        cy.get('#cy-update_payment-buyer_level').click();

        cy.get('input[formcontrolname="payment_amount"]').type('0');

        cy.get('input[formcontrolname="payment_date"]').click({ force : true });
        cy.get('.owl-dt-calendar-cell-content').contains(/^1$/).click();
        cy.get('.cdk-overlay-backdrop').click({ force: true });
        cy.get('input[formcontrolname="payment_date"]').should('not.have.value', '');

        cy.get('.text-danger').should('have.text', ' Payment Amount should be 1 or above  Payment Date is required ');
        cy.get('input[formcontrolname="payment_amount"]').clear().type('500');

        cy.contains('button', 'Update').should('not.be.disabled');
        cy.contains('button', 'Cancel').click();
    });

    describe("Sample Notifications Validation", () => {
        it("Sample Notifications Validation - Sample SMS", () => {
            cy.visit("/member/smsnotification");
            cy.get('input[type="radio"][value="EnglishBureau"]').parent().click({ force: true });

            cy.contains('button', '1 to 30').click();
            cy.contains('p.list-text', 'Hi <Buyer Name>, your payment of ₹ 1,00,000 to <Seller Name> is now overdue. Details are uploaded on Recordent. Check details here').should('be.visible');
            
            cy.contains('button', '31 to 60').click();
            cy.contains('p.list-text', 'You can check your outstanding dues details to <Seller Name> on your Recordent Dashboard. Click here ').should('be.visible');
        });

        it("Sample Notifications Validation - Sample Whatsapp", () => {
            cy.visit("/member/whatsappnotification");

            cy.contains('button', '1 to 30').click();
            cy.contains('p.list-text', 'is now overdue').should('be.visible');
        });

        it("Sample Notifications Validation - Sample Email", () => {
            cy.visit("/member/emailnotification");

            cy.get('p.list-text').should('contain.text', 'This is with reference to your overdue payment details')
            .and('contain.text', 'shows as overdue on Recordent').and('contain.text', 'Please ignore if already paid')
            .and('contain.text', 'Best Regards');
        });

        it("Sample Notifications Validation - Sample IVR", () => {
            cy.visit("/member/ivrnotification");
            cy.contains('a','Sample IVR').should('be.visible');
        });
    });
});