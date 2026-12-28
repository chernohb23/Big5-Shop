import {Page, Locator} from '@playwright/test';

export class SignupPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly createAccountButton: Locator;
    readonly emailAlreadyExistsError: Locator;
    readonly passwordMismatchError: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.confirmPasswordInput = page.locator('#confirmPassword');
        this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
        this.emailAlreadyExistsError = page.getByRole('alert').filter({
            hasText: 'Email already exists',
        });
        this.passwordMismatchError = page.getByRole('alert').filter({
            hasText: 'Passwords do not match',
        });
    }

    gotoSignupPage() {
        return this.page.goto('/signup');
    }

    async signup(email: string, password: string, confirmPassword: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(confirmPassword);
        await this.createAccountButton.click();
    }
}
