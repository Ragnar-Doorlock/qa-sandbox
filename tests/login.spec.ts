import { test, expect } from '@playwright/test';
import { LoginPage } from './page-objects/login.page';

const invalidUser = {
    email: 'not-an-email',
    password: '123',
};

test.describe('Login page', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.expectLoaded();
    });

    test('should login with valid credentials', async () => {
        await loginPage.login(process.env.EMAIL as string, process.env.PASSWORD as string);
        await expect(loginPage.page).toHaveURL(process.env.PROFILEPAGE as string);
    });
    
    test('should display error if email is invalid', async () => {
        await loginPage.login(invalidUser.email, process.env.PASSWORD as string);
        await expect(loginPage.emailError).toBeVisible();
    });

    test('should display error if password is invalid', async () => {
        await loginPage.login(process.env.EMAIL as string, invalidUser.password);
        await expect(loginPage.passwordError).toBeVisible();
    });

    test('should display errors if password and email are not filled in', async () => {
        await loginPage.submit();
        await expect(loginPage.emailError).toBeVisible();
        await expect(loginPage.passwordError).toBeVisible();
    });
    
    test('should open forgot password page', async () => {
        await loginPage.openForgotPassword();
        await expect(loginPage.page).toHaveURL(process.env.FORGOTPASSWORD as string);
    });
});
