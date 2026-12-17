import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ForgotPasswordPage extends BasePage {
    readonly root: Locator;
    readonly emailInput: Locator;
    readonly emailError: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator
    readonly goBackButton: Locator;

    constructor(page: Page) {
        super(page);
        this.root = page.getByTestId('forgot-password-form');
        this.emailInput = page.getByTestId('forgot-email-input');
        this.emailError = page.getByTestId('forgot-email-error');
        this.submitButton = page.getByTestId('reset-password-button');
        this.successMessage = page.getByTestId('reset-success-message');
        this.goBackButton = page.getByTestId('back-to-login-button');
    }

    async goto() {
        await this.page.goto(process.env.FORGOTPASSWORD as string);
    }

    async fillEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async submit() {
        await this.submitButton.click();
    }

    async resetPassword(email: string) {
        await this.fillEmail(email);
        await this.submit();
    }

    async goBack() {
        await this.goBackButton.click();
    }
}
