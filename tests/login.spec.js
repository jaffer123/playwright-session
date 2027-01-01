
const {test, expect} = require('../fixtures/baseFixture');

const users = require('../test-data/users.json');
//destructing 

test('TC01- valid login', async ({loginPage, page, productsPage}) =>{
    await loginPage.navigate();
    await loginPage.login(users.validUser.username,users.validUser.password);

    await expect(productsPage.title).toHaveText('Products');
})

test('TC02 - Invalid login', async ({loginPage}) =>{
    await loginPage.navigate();
    await loginPage.login(users.invalidUser.username,users.invalidUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
});