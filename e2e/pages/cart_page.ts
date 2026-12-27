import {Page, Locator} from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartButton = page.locator('#cart');
    }

    clickCart() {
        return this.cartButton.click();
    }

    getCartItem(itemName: string): Locator {
        return this.page.getByText(itemName);
    }
}