const {test, expect} = require('../fixtures/baseFixture');

test('T05 - Verifyss cart products', async ({authenticationPage,cartPage})=>{

    await authenticationPage.addProduct('Sauce Labs Backpack');
    await authenticationPage.openCart();
    const count = await cartPage.getCartItemCount();

    expect(count).toBe(1);

})

test('T06 - Remove product from cart', async ({authenticationPage,cartPage}) =>{
    await authenticationPage.addProduct('Sauce Labs Backpack');
    await authenticationPage.openCart();
 
    await cartPage.removeProduct('Sauce Labs Backpack')

    const count = await cartPage.getCartItemCount();
    expect(count).toBe(0);
})