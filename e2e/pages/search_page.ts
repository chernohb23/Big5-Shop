import {Page, Locator} from '@playwright/test';

export class SearchPage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly noItemsFound: Locator;
    readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.getByPlaceholder('Search for items');
        this.noItemsFound = page.getByText('No items found.');
        this.addToCartButton = page.getByRole('button', { name: '+' });
    }

    async searchForItem(itemName: string) {
        await this.searchInput.fill(itemName);
        await this.searchInput.press('Enter');
    }

    getItemCard(itemName: string): Locator {
        const itemLink = this.page.getByRole('link', { name: (itemName) });

        return this.page
            .locator('div.col-12.col-sm-6.col-md-4.col-lg-3')
            .filter({ has: itemLink });
    }

    clickAddToCart(itemName: string) {
        return this.getItemCard(itemName)
            .getByRole('button', { name: '+' })
            .click();
    }
}