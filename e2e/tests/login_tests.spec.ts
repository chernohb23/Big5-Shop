import {test, expect} from './fixtures.ts';
import {LoginPage} from '../pages/login_page.ts';
import loginData from '../test-data/login-data.json'

test('Login is successful', async ({page}) => {
    const loginPage = new LoginPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.valid_user.email, 
        loginData.valid_user.password
    );

    await expect(page).toHaveURL('/');
});    

test('Invalid login credentials error is displayed', async ({page}) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.gotoLoginPage();
    await loginPage.login(
        loginData.invalid_user.email, 
        loginData.invalid_user.password
    );
    await expect(loginPage.invalidError).toBeVisible();
});