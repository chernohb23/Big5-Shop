import {Page, Locator} from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly itemPrice: Locator;
    readonly itemDescription: Locator;
    readonly addToCartButton: Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.itemPrice = page.locator('#price');
        this.itemDescription = page.locator('#desc');
        this.addToCartButton = page.getByRole('button', { name: '+ Add to Cart' });
    }

    gotoProductPage(productId: string) {
        return this.page.goto(`/product/${productId}`);
    }

    getItemHeading(itemName: string): Locator { 
        return this.page.getByRole('heading', { name: itemName });
    }
    
    clickAddToCart() {
        return this.addToCartButton.click();
    }
}