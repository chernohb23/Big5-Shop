import {Page, Locator} from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly itemPrice: Locator;
    readonly itemDescription: Locator;

    constructor(page: Page) {
        this.page = page;
        this.itemPrice = page.locator('#price');
        this.itemDescription = page.locator('#desc');
    }

    gotoProductPage(productId: string) {
        return this.page.goto(`/product/${productId}`);
    }

    getItemHeading(itemName: string): Locator { 
        return this.page.getByRole('heading', { name: itemName });
    }
}