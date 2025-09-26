class LoginPage {
    openLoginModal() {
        cy.contains('#login2', 'Log in').click()
        cy.get('#logInModal').should('be.visible')
    }

    login(username, password) {
        this.openLoginModal()
        if (username) {
            cy.get('#loginusername').type(username)
        }
        if (password) {
            cy.get('#loginpassword').type(password)
        }
        cy.get('#logInModal .btn-primary').click()
        // Wait for modal animation to complete
        cy.wait(1000)
    }

    verifySuccessfulLogin(username) {
        // Wait for modal to disappear and welcome message to appear
        cy.get('#logInModal', { timeout: 15000 }).should('not.be.visible')
        cy.get('#nameofuser', { timeout: 15000 }).should('be.visible').and('contain', username)
        // Also verify logout button is visible
        cy.get('#logout2').should('be.visible')
    }

    verifyFailedLogin(expectedMessage) {
        // Set up alert handler before the action that triggers it
        cy.window().then((win) => {
            cy.stub(win, 'alert').callsFake((message) => {
                expect(message).to.include(expectedMessage)
            }).as('windowAlert')
        })
    }

    logout() {
        cy.contains('#logout2', 'Log out').click()
    }
}

export default new LoginPage()
