import HomePage from '../pages/HomePage'
import ProductPage from '../pages/ProductPage'
import CartPage from '../pages/CartPage'
import PurchasePage from '../pages/PurchasePage'

describe('Compra Data-Driven en Demoblaze', () => {
  let productData;
  let purchaseData;

  before(function () {
    cy.fixture('products').then((data) => {
      productData = data;
    });
    cy.fixture('purchase').then((data) => {
      purchaseData = data;
    });
  })

  beforeEach(() => {
    HomePage.visit();
    const firstPhone = productData.categories.phones.items[0];
    HomePage.clickOnProduct(firstPhone.name);
    ProductPage.addToCart();
    CartPage.visit();
  })

  it('Compra con datos válidos', function () {
    PurchasePage.clickPlaceOrder();
    PurchasePage.fillPurchaseForm(purchaseData.buyer);
    PurchasePage.clickPurchase();
    PurchasePage.verifySuccessfulPurchase();
  })

  it('Intentar compra con campos vacíos', function () {
    PurchasePage.clickPlaceOrder();
    PurchasePage.fillPurchaseForm(purchaseData.emptyBuyer);
    PurchasePage.clickPurchase();
    PurchasePage.verifyPurchaseAlert();
  })
})
