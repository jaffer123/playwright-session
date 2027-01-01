const {test, expect} = require('../fixtures/baseFixture');

const users = require('../test-data/users.json');
const {completeCheckout} = require('../utils/testUtils');


test('T07 - Complete successful checkout', async ({authenticationPage,cartPage,checkoutPage})=>{
    await authenticationPage.addProduct('Sauce Labs Backpack');
    await authenticationPage.openCart();
    await cartPage.checkout();
    await completeCheckout(checkoutPage,users.checkoutUser);


    
    await expect(checkoutPage.successMessage).toHaveText('Thank you for your order!');
})