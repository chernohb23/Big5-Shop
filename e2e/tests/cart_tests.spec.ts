import {test, expect} from './fixtures.ts';
import {LoginPage} from '../pages/login_page.ts';
import loginData from '../test-data/login-data.json'

import {SearchPage} from '../pages/search_page.ts';

import {ProductPage} from '../pages/product_page.ts';

import {CartPage} from '../pages/cart_page.ts';
import cartData from '../test-data/cart-data.json'

import { HomePage } from '../pages/home_page.ts';

test('Add item to cart from product page', async ({page}) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );

    await productPage.gotoProductPage(cartData.item1.id);
    await productPage.clickAddToCart();
    await cartPage.clickCart();
    await expect(cartPage.getCartItem(cartData.item1.itemName)).toBeVisible();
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
    
    await searchPage.searchForItem(cartData.item1.itemName); 
    await expect(searchPage.getItemCard(cartData.item1.itemName)).toBeVisible(); 
    await searchPage.clickAddToCart(cartData.item1.itemName); 

    await cartPage.clickCart(); 
    await expect(cartPage.getCartItem(cartData.item1.itemName)).toBeVisible(); 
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

    await productPage.gotoProductPage(cartData.item1.id);
    await expect(productPage.getItemCard(cartData.item1.suggestedItem)).toBeVisible();
    await productPage.clickAddToCartSuggested(cartData.item1.suggestedItem);

    await cartPage.clickCart();
    await expect(cartPage.getCartItem(cartData.item1.suggestedItem)).toBeVisible();
});

test('Remove item from cart with single item', async ({page}) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const homePage = new HomePage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );

    await productPage.gotoProductPage(cartData.item1.id); // first item to cart
    await productPage.clickAddToCart();
    await cartPage.clickCart();
    await expect(cartPage.getCartItem(cartData.item1.itemName)).toBeVisible();

    await cartPage.clickRemove(cartData.item1.itemName); // remove only item from cart
    await expect(homePage.banner).toBeVisible(); // redirect to home page after removing last item from cart


})

test('Remove item from cart with multiple items', async ({page}) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );

    await productPage.gotoProductPage(cartData.item1.id); // add first item to cart
    await productPage.clickAddToCart();
    await cartPage.clickCart();
    await expect(cartPage.getCartItem(cartData.item1.itemName)).toBeVisible();

    await productPage.gotoProductPage(cartData.item2.id); // add second item to cart
    await productPage.clickAddToCart();
    await cartPage.clickCart();
    await expect(cartPage.getCartItem(cartData.item2.itemName)).toBeVisible();

    await cartPage.clickRemove(cartData.item1.itemName); // remove first item from cart
    await expect(cartPage.getCartItem(cartData.item1.itemName)).not.toBeVisible(); // first item should no longer be visible in cart
    await expect(cartPage.getCartItem(cartData.item2.itemName)).toBeVisible(); // second item should still be visible in cart
})