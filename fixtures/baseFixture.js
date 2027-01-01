const {test:base, expect} = require('@playwright/test');

const {LoginPage} = require('../pages/LoginPage')
const {ProductPage} = require('../pages/ProductPage')
const {CartPage} = require('../pages/CartPage')
const {CheckoutPage} = require('../pages/CheckoutPage')

const users = require('../test-data/users.json');

const test = base.extend({
    loginPage: async({page},use) =>{
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    productsPage: async({page},use) =>{
        const productsPage = new ProductPage(page);
        await use(productsPage);
    },
    cartPage: async({page},use) =>{
        //sigleton approch 
        const cartPage = new CartPage(page);
        await use(cartPage);
    },
    checkoutPage: async({page},use) => {
        const CheckPage = new CheckoutPage(page);
        await use(CheckPage);
    },
    authenticationPage: async({page,loginPage,productsPage},use) =>{
        await loginPage.navigate();
        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        )
        await expect(productsPage.title).toHaveText('Products');

        await use(productsPage);

    }
});

module.exports = {test,expect};



