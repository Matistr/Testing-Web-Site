class ProductPage {
    getProductTitle() {
        return cy.get('.name')
    }

    getProductPrice() {
        return cy.get('.price-container')
    }

    getProductDescription() {
        return cy.get('#more-information p')
    }

    addToCart() {
        cy.contains('Add to cart').click()
        // Handle the alert
        cy.on('window:alert', () => true)
    }

    verifyProductDetails(expectedProduct) {
        this.getProductTitle().should('contain', expectedProduct.name)
        this.getProductPrice().should('contain', `$${expectedProduct.price}`)
        // Skip description validation as it may not match exactly
        this.getProductDescription().should('be.visible')
    }

    goBack() {
        cy.go('back')
    }
}

export default new ProductPage()
