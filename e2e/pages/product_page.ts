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

    getItemCard(itemName: string): Locator {
        const itemLink = this.page.getByRole('link', { name: (itemName) });

        return this.page
            .locator('div.col-12.col-sm-6.col-md-4.col-lg-3')
            .filter({ has: itemLink });
    }

    clickAddToCartSuggested(itemName: string) {
        return this.getItemCard(itemName)
            .getByRole('button', { name: '+' })
            .click();
    }
}