// ***********************************************
// Custom commands for Demoblaze testing
// ***********************************************

// Login command
Cypress.Commands.add('login', (username, password) => {
  cy.contains('Log in').click()
  cy.get('#loginusername').type(username)
  cy.get('#loginpassword').type(password)
  cy.contains('button', 'Log in').click()
})

// Add to cart command
Cypress.Commands.add('addToCart', (productName) => {
  cy.contains(productName).click()
  cy.contains('Add to cart').click()
  cy.on('window:alert', () => true)
  cy.go('back')
})

// Verify product in cart
Cypress.Commands.add('verifyProductInCart', (productName) => {
  cy.contains('Cart').click()
  cy.get('.success td').should('contain', productName)
})

// Navigate to category
Cypress.Commands.add('selectCategory', (category) => {
  cy.contains('a', category).click()
  cy.get('#tbodyid').should('be.visible')
})

// Get product price
Cypress.Commands.add('getProductPrice', (productName) => {
  cy.contains(productName)
    .parents('.card')
    .find('h5')
    .invoke('text')
    .then((text) => parseFloat(text.replace('$', '')))
})

// Verify cart total
Cypress.Commands.add('verifyCartTotal', (expectedTotal) => {
  // Wait for cart to load and total to be calculated
  cy.get('#totalp', { timeout: 10000 })
    .should('exist')
    .and('not.be.empty')
    .invoke('text')
    .then((text) => {
      const total = parseInt(text)
      expect(total).to.equal(expectedTotal)
    })
})
