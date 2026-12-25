import {test, expect} from './fixtures.ts';
import {LoginPage} from '../pages/login_page.ts';

test('Login Failure', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    await loginPage.login('invalid@example.com', 'wrongpassword');
    await expect(loginPage.errorMessage).toBeVisible();
});