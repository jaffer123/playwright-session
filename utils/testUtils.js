
async function addProductAndOpenCart(productsPage,productName){

    await productsPage.addProduct(productName);
    await productsPage.openCart();
}

async function completeCheckout(checkPage,customer){
    await checkPage.enterCustomerDetails(
        customer.firstName,
        customer.lastName,
        customer.postalCode
    );

    await checkPage.continueCheckout();
    await checkPage.finishCheckout();
}

module.exports = {
    addProductAndOpenCart,completeCheckout
}