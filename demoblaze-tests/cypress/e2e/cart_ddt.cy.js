import HomePage from '../pages/HomePage'
import CartPage from '../pages/CartPage'
import ProductPage from '../pages/ProductPage'

describe('Carrito de compras Demoblaze', () => {
  let testData;

  before(function() {
    cy.fixture('products').then((data) => {
      testData = data;
    })
  })

  beforeEach(() => {
    HomePage.visit()
  })

  it('Agregar múltiples productos al carrito', function () {
    // Add first phone from the phones category
    HomePage.navigateToCategory(testData.categories.phones.name)
    const firstPhone = testData.categories.phones.items[0]
    HomePage.clickOnProduct(firstPhone.name)
    ProductPage.addToCart()
    ProductPage.goBack()

    // Add first laptop - navigate to laptops using different approach
    cy.contains('a', 'Laptops').click()
    cy.wait(2000)
    const firstLaptop = testData.categories.laptops.items[0]
    HomePage.clickOnProduct(firstLaptop.name)
    ProductPage.addToCart()
    ProductPage.goBack()

    // Verify products in cart
    CartPage.visit()
    CartPage.verifyProduct(firstPhone.name)
    CartPage.verifyProduct(firstLaptop.name)
  })

  it('Validar total del carrito', function () {
    // First add products to cart
    HomePage.navigateToCategory(testData.categories.phones.name)
    const firstPhone = testData.categories.phones.items[0]
    HomePage.clickOnProduct(firstPhone.name)
    ProductPage.addToCart()
    ProductPage.goBack()

    // Add laptop using direct selector
    cy.contains('a', 'Laptops').click()
    cy.wait(2000)
    const firstLaptop = testData.categories.laptops.items[0]
    HomePage.clickOnProduct(firstLaptop.name)
    ProductPage.addToCart()
    ProductPage.goBack()

    // Then verify total
    const expectedTotal = firstPhone.price + firstLaptop.price
    CartPage.visit()
    CartPage.verifyTotal(expectedTotal)
  })
})
