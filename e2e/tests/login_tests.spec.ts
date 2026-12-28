import {test, expect} from './fixtures.ts';
import {LoginPage} from '../pages/login_page.ts';
import loginData from '../test-data/login-data.json'

import {HomePage} from '../pages/home_page.ts';

test('Login Success', async ({page}) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);


    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );
    
    await expect(homePage.banner).toBeVisible();
});    

test('Login Failure', async ({page}) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.invalid_user.email, 
        loginData.invalid_user.password
    );
    await expect(loginPage.errorMessage).toBeVisible();
});