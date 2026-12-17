import { test, expect } from '@playwright/test';
import { SummaryPage } from './page-objects/summary.page';
import { validUser } from './types/valid-user';
import { calculateAge } from './utils/age-calculaor';
import { INTEREST_LABELS } from './types/interests.type';

const expectedInterests = validUser.interests.map((id) => INTEREST_LABELS[id]);

test.describe('Summary page', () => {
    let summaryPage: SummaryPage;

    test.beforeEach(async ({ page }) => {
        summaryPage = new SummaryPage(page);
    });

    test.describe('With local storage', () => {
        test.beforeEach(async ({ page }) => {
        await page.addInitScript((data) => {
            localStorage.setItem('qa_profile', JSON.stringify(data));
        }, { ...validUser, interests: expectedInterests });

        await summaryPage.goto();
        await summaryPage.expectLoaded();
    });

        // test below will FAIL bc i calculate to current date
        test('should display all previously filled data (from local storage) in summary and meta', async () => {
            // const age = calculateAge(validUser.dob, '2026-03-06'); //second value is passed because: 
            // The app calculates age from 2026-03-06 and shows 24. calculateAge(validUser.dob) uses today and gives 25
            
            const age = calculateAge(validUser.dob);
            await expect(summaryPage.summaryFirstName).toHaveText(validUser.firstName);
            await expect(summaryPage.summaryLastName).toHaveText(validUser.lastName);
            await expect(summaryPage.summaryAge).toHaveText(age.toString());
            await expect(summaryPage.summaryOccupation).toHaveText(validUser.occupation);
            await expect(summaryPage.summaryInterests).toHaveText(expectedInterests.join(', '));
            await expect(summaryPage.metaName).toHaveText(`${validUser.firstName} ${validUser.lastName}`);
            await expect(summaryPage.metaAge).toHaveText(`${age} years`);
            await expect(summaryPage.metaRole).toHaveText(validUser.occupation);
            await expect(summaryPage.metaDOB).toHaveText(validUser.dob);
            const chips = summaryPage.metaInterests.locator('[data-testid^="summary-interest-chip-"]');
            await expect(chips).toHaveText(expectedInterests);
        });

        test('should open profile page to edit data', async () => {
            await summaryPage.editProfile();
            await expect(summaryPage.page).toHaveURL(process.env.PROFILEPAGE as string);
        });
        
        test('should sign out and open landing page', async () => {
            await summaryPage.signOut();
            await expect(summaryPage.page).toHaveURL(process.env.LANDINGPAGE as string);
        });

        test('should contain header image that is 300 in height', async () => {
            const image = summaryPage.heroImage;
            await expect(image).toBeVisible();

            await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);

            const box = await image.boundingBox();
            expect(box?.height).toBeCloseTo(300, 0);
        });
    });
    

    test.describe('Without local storage', () => {
        test.beforeEach(async () => {
            await summaryPage.goto();
            await expect(summaryPage.noDataMessage).toBeVisible();
        });

        test('should offer to fill data if summary is opened without data in local storage', async () => {
            await summaryPage.completeProfileButton.click();
            await expect(summaryPage.page).toHaveURL(process.env.PROFILEPAGE as string);
        })
    });
});
