import { test, expect } from '@playwright/test';
import { ProfilePage } from './page-objects/profile.page';
import { validUser } from './types/valid-user';
import { randomItem, randomItems } from './utils/random';
import { OCCUPATIONS } from './types/occupation.type';
import { INTERESTS, INTEREST_LABELS } from './types/interests.type';

test.describe('Profile page', () => {
    let profilePage: ProfilePage;

    test.beforeEach(async ({ page }) => {
        profilePage = new ProfilePage(page);
        await profilePage.goto();
        await profilePage.expectLoaded();
    });

    test('should proceed to summary if all fields were filled with valid data', async () => {
        await profilePage.fillProfile(
            validUser.firstName,
            validUser.lastName,
            validUser.dob,
            validUser.occupation,
            validUser.interests,
        );
        await expect(profilePage.page).toHaveURL(process.env.SUMMARYPAGE as string);

        const stored = await profilePage.page.evaluate(() => localStorage.getItem('qa_profile'));
        const profileLocalStorage = JSON.parse(stored as string);

        expect(profileLocalStorage).toEqual({
            firstName: validUser.firstName,
            lastName: validUser.lastName,
            dob: validUser.dob,
            occupation: validUser.occupation,
            interests: validUser.interests.map((id) => INTEREST_LABELS[id]),
        });
    });

    test('should proceed to summary if names are with dash', async () => {
        await profilePage.fillProfile(
            'a-a',
            'b-b',
            validUser.dob,
            validUser.occupation,
            validUser.interests,
        );
        await expect(profilePage.page).toHaveURL(process.env.SUMMARYPAGE as string);
    });

    test('should contain profile logo and text next to it', async () => {
        await expect(profilePage.profileLogo).toBeVisible();
        await expect(profilePage.introMessage).toBeVisible();
        await expect(profilePage.introSubMessage).toBeVisible();
    });

    test('should display errors if fields are empty', async () => {
        await profilePage.submit();
        await expect(profilePage.firstNameError).toBeVisible();
        await expect(profilePage.lastNameError).toBeVisible();
        await expect(profilePage.dobError).toBeVisible();
        await expect(profilePage.occupationError).toBeVisible();
        await expect(profilePage.interestError).toBeVisible();
    });
    
    test('should display errors if first and last names have only one symbol', async () => {
        await profilePage.fillFirstName('a');
        await profilePage.fillLastName('a');
        await profilePage.submit();
        await expect(profilePage.firstNameError).toBeVisible();
        await expect(profilePage.lastNameError).toBeVisible();
    });
    
    test('should display errors if first and last names have special symbol', async () => {
        await profilePage.fillFirstName('aa!');
        await profilePage.fillLastName('aa!');
        await profilePage.submit();
        await expect(profilePage.firstNameError).toBeVisible();
        await expect(profilePage.lastNameError).toBeVisible();
    });
    
    test('should display errors if first and last names have space in them', async () => {
        await profilePage.fillFirstName('a a');
        await profilePage.fillLastName('a a');
        await profilePage.submit();
        await expect(profilePage.firstNameError).toBeVisible();
        await expect(profilePage.lastNameError).toBeVisible();
    });

    //will FAIL
    test('should display error if date is more that current date', async () => {
        await profilePage.fillDob('2039-11-12');
        await profilePage.submit();
        await expect(profilePage.dobError).toBeVisible();
    });

    test('should proceed to summary if occupation and interests are filled randomly', async () => {
        await profilePage.fillProfile(
            validUser.firstName,
            validUser.lastName,
            validUser.dob,
            randomItem(OCCUPATIONS),
            randomItems(INTERESTS),
        );
        await expect(profilePage.page).toHaveURL(process.env.SUMMARYPAGE as string);
    });

    test('should display error if first and last names contain numbers', async () => {
        await profilePage.fillFirstName('11');
        await profilePage.fillLastName('22');
        await profilePage.submit();
        await expect(profilePage.firstNameError).toBeVisible();
        await expect(profilePage.lastNameError).toBeVisible();
    });
});
