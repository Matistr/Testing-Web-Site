import HomePage from '../pages/HomePage'
import ProductPage from '../pages/ProductPage'

describe('Productos Data-Driven en Demoblaze', () => {
  let testData;

  before(function() {
    cy.fixture('products').then((data) => {
      testData = data;
    })
  })

  beforeEach(() => {
    HomePage.visit()
  })

  it('Navegar y validar categoría Phones', function () {
    const category = testData.categories.phones;
    HomePage.navigateToCategory(category.name)
    const firstProduct = category.items[0];
    HomePage.getProductList().should('contain', firstProduct.name)
  })

  it('Ver detalle de un producto de Phones', function () {
    const category = testData.categories.phones;
    HomePage.navigateToCategory(category.name)
    const product = category.items[0];
    HomePage.clickOnProduct(product.name)
    ProductPage.verifyProductDetails({
      name: product.name,
      price: product.price,
      description: product.description
    })
  })

  it('Navegar y validar categoría Laptops', function () {
    const category = testData.categories.laptops;
    HomePage.navigateToCategory(category.name)
    const firstProduct = category.items[0];
    HomePage.getProductList().should('contain', firstProduct.name)
  })

  it('Ver detalle de un producto de Laptops', function () {
    const category = testData.categories.laptops;
    HomePage.navigateToCategory(category.name)
    const product = category.items[0];
    HomePage.clickOnProduct(product.name)
    ProductPage.verifyProductDetails({
      name: product.name,
      price: product.price,
      description: product.description
    })
  })
})
