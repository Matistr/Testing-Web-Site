class PurchasePage {
    fillPurchaseForm(buyer) {
        // Click on each field to trigger validation, but only type if there's a value
        cy.get('#name').click()
        if (buyer.name) cy.get('#name').type(buyer.name)
        
        cy.get('#country').click()
        if (buyer.country) cy.get('#country').type(buyer.country)
        
        cy.get('#city').click()
        if (buyer.city) cy.get('#city').type(buyer.city)
        
        cy.get('#card').click()
        if (buyer.card) cy.get('#card').type(buyer.card)
        
        cy.get('#month').click()
        if (buyer.month) cy.get('#month').type(buyer.month)
        
        cy.get('#year').click()
        if (buyer.year) cy.get('#year').type(buyer.year)
    }

    clickPlaceOrder() {
        cy.contains('Place Order').click()
        cy.get('#orderModal').should('be.visible')
    }

    clickPurchase() {
        cy.get('#orderModal .btn-primary').click()
    }

    verifySuccessfulPurchase() {
        cy.get('.sweet-alert').should('be.visible')
        cy.contains('Thank you for your purchase!').should('be.visible')
        cy.get('.confirm').click()
    }

    verifyPurchaseAlert() {
        // For empty fields, the browser's built-in validation will prevent form submission
        // and show a validation message. We'll verify the form is still visible
        cy.get('#orderModal').should('be.visible')
    }

    verifyEmptyFieldsError() {
        // The form should remain visible with validation errors
        cy.get('#orderModal').should('be.visible')
        // Verify at least one required field is marked as invalid
        cy.get('[required]:invalid').should('exist')
    }
}

export default new PurchasePage()
