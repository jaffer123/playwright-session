const {test, expect} = require('../fixtures/baseFixture');

test('TC03 - verify product count', async ({ authenticationPage}) =>{
    const count = await authenticationPage.getProductCount();

    expect(count).toBe(6);
})

test('TC04- Verify product count', async ({authenticationPage}) =>{
    await authenticationPage.addProduct('Sauce Labs Backpack');
    await expect(authenticationPage.cartBadge).toHaveText('1')
})