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

    getItemRow(itemName: string): Locator {
        const itemText = this.page.getByText(itemName);

        return this.page
            .locator('tr')
            .filter({ has: itemText });
    }

    clickRemove(itemName: string) {
        return this.getItemRow(itemName)
            .getByRole('button', { name: 'Remove' })
            .click();
    }
}