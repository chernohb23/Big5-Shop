import {test, expect} from './fixtures.ts';

import {SignupPage} from '../pages/signup_page.ts';
import signupData from '../test-data/signup-data.json'

import { LoginPage } from '../pages/login_page.ts';

test('Signup is successful', async ({page}) => {
    const signupPage = new SignupPage(page);
    const loginPage = new LoginPage(page);

    await signupPage.gotoSignupPage();
    await signupPage.signup(
        signupData.valid_signup.email, 
        signupData.valid_signup.password,
        signupData.valid_signup.confirm_password
    );

    await expect(page).toHaveURL('/login'); // app tries to redirect to home after signup
                                            // but since signup doesn't set a session, we're redirected again to login
    await loginPage.login(
        signupData.valid_signup.email, 
        signupData.valid_signup.password
    );

    await expect(page).toHaveURL('/');
})

test('Email already exists error is displayed', async ({page}) => {
    const signupPage = new SignupPage(page);

    await signupPage.gotoSignupPage();
    await signupPage.signup(
        signupData.email_already_exists.email, 
        signupData.email_already_exists.password,
        signupData.email_already_exists.confirm_password
    );
    await expect(signupPage.emailAlreadyExistsError).toBeVisible();
})

test('Password mismatch error is displayed', async ({page}) => {
    const signupPage = new SignupPage(page);

    await signupPage.gotoSignupPage();
    await signupPage.signup(
        signupData.password_mismatch.email, 
        signupData.password_mismatch.password,
        signupData.password_mismatch.confirm_password
    );
    await expect(signupPage.passwordMismatchError).toBeVisible();
})