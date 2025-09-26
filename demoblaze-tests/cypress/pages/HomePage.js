class HomePage {
    visit() {
        cy.visit('/')
    }

    navigateToCategory(category) {
        // Wait for page to load first
        cy.get('#tbodyid').should('be.visible')
        // Use a simpler selector for category links
        cy.contains('a', category).click()
        // Wait for products to load after category change
        cy.get('#tbodyid').should('be.visible')
        cy.wait(2000) // Allow time for products to load
    }

    clickOnProduct(productName) {
        // Wait for products to be visible and then click
        cy.get('#tbodyid').should('be.visible')
        cy.contains('.card-title', productName).click()
    }

    openCart() {
        cy.contains('#cartur', 'Cart').click()
    }

    openLogin() {
        cy.contains('#login2', 'Log in').click()
    }

    getProductPrice(productName) {
        return cy.getProductPrice(productName)
    }

    getProductList() {
        return cy.get('#tbodyid .card')
    }

    waitForProductLoad() {
        cy.get('#tbodyid').should('be.visible')
    }
}

export default new HomePage()
