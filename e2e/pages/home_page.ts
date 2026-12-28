import {Page, Locator} from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly banner: Locator;

    constructor(page: Page) {
        this.page = page;
        this.banner = page.locator('#banner');
    }
}
