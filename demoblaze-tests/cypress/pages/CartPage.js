class CartPage {
    visit() {
        cy.contains('Cart').click()
    }

    getTotal() {
        return cy.get('#totalp')
    }

    verifyProduct(productName) {
        cy.get('.success td').should('contain', productName)
    }

    verifyTotal(expectedTotal) {
        cy.verifyCartTotal(expectedTotal)
    }

    deleteProduct(productName) {
        cy.contains('td', productName)
            .parent('tr')
            .find('a')
            .click()
    }

    placeOrder() {
        cy.contains('Place Order').click()
    }

    getAllProducts() {
        return cy.get('.success')
    }

    getProductPrice(productName) {
        return cy.contains('td', productName)
            .parent('tr')
            .find('td')
            .eq(2)
            .invoke('text')
            .then(parseFloat)
    }
}

export default new CartPage()
