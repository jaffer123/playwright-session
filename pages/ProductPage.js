
class ProductPage {
    constructor(page){
        this.page = page;

        this.title = page.locator('.title');
        this.products = page.locator('.inventory_item');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');
    }

    async getProductCount(){
        return await this.products.count();
    }

    async addProduct(productName){
        const productData = await this.products.filter({hasText: productName});
        await productData.locator('button').click(); 
    }

    async openCart(){
        await this.cartLink.click();
    }
}

module.exports = {ProductPage};