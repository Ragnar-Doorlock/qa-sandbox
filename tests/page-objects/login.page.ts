import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
    readonly root: Locator;
    readonly emailInput: Locator;
    readonly emailError: Locator;
    readonly passwordInput: Locator;
    readonly passwordError: Locator;
    readonly forgotPasswordLink: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        super(page);
        this.root = page.getByTestId('login-form');
        this.emailInput = page.getByTestId('login-email-input');
        this.emailError = page.getByTestId('login-email-error');
        this.passwordInput = page.getByTestId('login-password-input');
        this.passwordError = page.getByTestId('login-password-error');
        this.forgotPasswordLink = page.getByTestId('forgot-password-link');
        this.submitButton = page.getByTestId('login-submit-button');
    }

    async goto() {
        await this.page.goto(process.env.LANDINGPAGE as string);
    }

    async login(email: string, password: string) {
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.submit();
    }

    async fillEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async fillPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async submit() {
        await this.submitButton.click();
    }

    async openForgotPassword() {
        await this.forgotPasswordLink.click();
    }
}
