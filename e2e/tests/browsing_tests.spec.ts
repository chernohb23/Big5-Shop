import {test, expect} from './fixtures.ts';

import {LoginPage} from '../pages/login_page.ts';
import loginData from '../test-data/login-data.json'

import {SearchPage} from '../pages/search_page.ts';
import searchData from '../test-data/search-data.json'

import {ProductPage} from '../pages/product_page.ts';
import productData from '../test-data/product-data.json'

test('Valid item is found', async ({page}) => {
    const loginPage = new LoginPage(page);
    const searchPage = new SearchPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );

    await searchPage.searchForItem(searchData.valid_item.name);
    await expect(searchPage.getItemCard(searchData.valid_item.name)).toBeVisible();
})

test('Invalid item is not found', async ({page}) => {
    const loginPage = new LoginPage(page);
    const searchPage = new SearchPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );

    await searchPage.searchForItem(searchData.invalid_item.name);
    await expect(searchPage.noItemsFound).toBeVisible();
})

test('Item details are correct for valid item', async ({page}) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );

    await productPage.gotoProductPage(productData.id);
    await expect(productPage.getItemHeading(productData.heading)).toBeVisible();
    await expect(productPage.itemPrice).toHaveText(productData.price);

})

