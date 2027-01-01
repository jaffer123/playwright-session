class CartPage {

    constructor(page){
        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
    }

    async getCartItemCount(){
        return await this.cartItems.count();
    }

    async removeProduct(productName){
        const product = this.cartItems.filter({
            hasText: productName
        });
        await product.locator('button').click();
    }

    async checkout(){
        await this.checkoutButton.click();
    }
}

module.exports = {CartPage}; 