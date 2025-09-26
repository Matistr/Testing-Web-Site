import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'

describe('Login Data-Driven en Demoblaze', () => {
  let testData;

  before(function() {
    cy.fixture('users').then((data) => {
      testData = data;
    })
  })

  beforeEach(() => {
    HomePage.visit()
  })

  const testCases = {
    validUser: {
      type: 'success',
      errorMessage: null
    },
    invalidUser: {
      type: 'fail',
      errorMessage: 'Wrong password.'
    },
    emptyUser: {
      type: 'fail',
      errorMessage: 'Please fill out Username and Password'
    }
  };

  Object.entries(testCases).forEach(([key, config]) => {
    it(`Login test para ${key}`, function () {
      const user = testData[key];
      
      if (config.type === 'success') {
        // First register the user
        cy.contains('#signin2', 'Sign up').click();
        cy.get('#sign-username').type(user.username);
        cy.get('#sign-password').type(user.password);
        cy.get('#signInModal .btn-primary').click();
        cy.wait(2000); // Wait for registration to complete
        
        // Close the signup modal if it's still open
        cy.get('body').then(($body) => {
          if ($body.find('#signInModal.show').length > 0) {
            cy.get('#signInModal .close').click();
          }
        });
        
        // Then login
        LoginPage.login(user.username, user.password);
        LoginPage.verifySuccessfulLogin(user.username);
        LoginPage.logout();
      } else {
        LoginPage.verifyFailedLogin(config.errorMessage);
        LoginPage.login(user.username, user.password);
        // Wait for alert to appear and be handled
        cy.get('@windowAlert').should('have.been.called');
      }
    })
  })
})
