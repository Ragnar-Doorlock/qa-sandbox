import { test, expect } from '@playwright/test';
import { ForgotPasswordPage } from './page-objects/forgot-password.page';

test.describe('Forgot password page', () => {
    let forgotPasswordPage: ForgotPasswordPage;

    test.beforeEach(async ({ page }) => {
        forgotPasswordPage = new ForgotPasswordPage(page);
        await forgotPasswordPage.goto();
        await forgotPasswordPage.expectLoaded();
    });

    test('should reset password', async () => {
        await forgotPasswordPage.resetPassword(process.env.EMAIL as string);
        await expect(forgotPasswordPage.successMessage).toBeVisible();
    });

    test('should go back to login page', async () => {
        await forgotPasswordPage.goBackButton.click();
        await expect(forgotPasswordPage.page).toHaveURL(process.env.LANDINGPAGE as string);
    });

    test('should display error if email is empty', async () => {
        await forgotPasswordPage.submitButton.click();
        await expect(forgotPasswordPage.emailError).toBeVisible();
    });
    
    test('should display error if email is incorrect', async () => {
        await forgotPasswordPage.fillEmail('some-email@gmail.com');
        await forgotPasswordPage.submitButton.click();
        await expect(forgotPasswordPage.emailError).toBeVisible();
    });
    
    test('should display error if email field contains not email', async () => {
        await forgotPasswordPage.fillEmail('definitely-not-email');
        await forgotPasswordPage.submitButton.click();
        await expect(forgotPasswordPage.emailError).toBeVisible();
    });
});
