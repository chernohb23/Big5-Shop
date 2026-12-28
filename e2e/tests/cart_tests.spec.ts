import {test, expect} from './fixtures.ts';
import {LoginPage} from '../pages/login_page.ts';
import loginData from '../test-data/login-data.json'

import {SearchPage} from '../pages/search_page.ts';

import {ProductPage} from '../pages/product_page.ts';

import {CartPage} from '../pages/cart_page.ts';
import cartData from '../test-data/cart-data.json'

test('Add item to cart from product page', async ({page}) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );

    await productPage.gotoProductPage(cartData.id);
    await productPage.clickAddToCart();
    await cartPage.clickCart();
    await expect(cartPage.getCartItem(cartData.itemName)).toBeVisible();
})

test('Add item to cart from search results page', async ({page}) => {
    const loginPage = new LoginPage(page);
    const searchPage = new SearchPage(page);
    const cartPage = new CartPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );
    
    await searchPage.searchForItem(cartData.itemName); 
    await expect(searchPage.getItemCard(cartData.itemName)).toBeVisible(); 
    await searchPage.clickAddToCart(cartData.itemName); 

    await cartPage.clickCart(); 
    await expect(cartPage.getCartItem(cartData.itemName)).toBeVisible(); 
})

test('Add suggested item to cart from product page', async ({page}) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );

    await productPage.gotoProductPage(cartData.id);
    await expect(productPage.getItemCard(cartData.suggestedItem)).toBeVisible();
    await productPage.clickAddToCartSuggested(cartData.suggestedItem);

    await cartPage.clickCart();
    await expect(cartPage.getCartItem(cartData.suggestedItem)).toBeVisible();
});