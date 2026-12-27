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
    
    // comments cuz lowkey kinda messy
    await searchPage.searchForItem(cartData.itemName); // search for item
    await expect(searchPage.getItemCard(cartData.itemName)).toBeVisible(); // make sure item card shows up
    await searchPage.clickAddToCart(cartData.itemName); // click add to cart button on item card
    
    await cartPage.clickCart(); // click cart button to go to cart page
    await expect(cartPage.getCartItem(cartData.itemName)).toBeVisible(); // make sure item is in cart
})