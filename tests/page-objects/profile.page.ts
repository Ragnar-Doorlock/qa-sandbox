import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';
import { Interest } from '../types/interests.type';
import { Occupation } from '../types/occupation.type';

export class ProfilePage extends BasePage {
    readonly root: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly dobInput: Locator;
    readonly occupationInput: Locator;
    readonly interestManual: Locator;
    readonly interestPerformance: Locator;
    readonly interestAPI: Locator;
    readonly interestAutomation: Locator;
    readonly interestLocalization: Locator;
    readonly submitButton: Locator;
    readonly firstNameError: Locator;
    readonly lastNameError: Locator;
    readonly dobError: Locator;
    readonly occupationError: Locator;
    readonly interestError: Locator;
    readonly profileLogo: Locator;
    readonly header: Locator;
    readonly introMessage: Locator;
    readonly introSubMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.root = page.getByTestId('profile-form');
        this.firstNameInput = page.getByTestId('profile-first-name-input');
        this.lastNameInput = page.getByTestId('profile-last-name-input');
        this.dobInput = page.getByTestId('profile-dob-input');
        this.occupationInput = page.getByTestId('profile-occupation-select');
        this.interestManual = page.getByTestId('interest-checkbox-manual');
        this.interestPerformance = page.getByTestId('interest-checkbox-performance');
        this.interestAPI = page.getByTestId('interest-checkbox-api');
        this.interestAutomation = page.getByTestId('interest-checkbox-automation');
        this.interestLocalization = page.getByTestId('interest-checkbox-localization');
        this.submitButton = page.getByTestId('profile-submit-button');
        this.firstNameError = page.getByTestId('profile-first-name-error');
        this.lastNameError = page.getByTestId('profile-last-name-error');
        this.dobError = page.getByTestId('profile-dob-error');
        this.occupationError = page.getByTestId('profile-occupation-error');
        this.interestError = page.getByTestId('profile-interests-error');
        this.profileLogo = page.getByTestId('profile-logo');
        this.header = this.profileLogo.locator('xpath=..');
        this.introMessage = this.header.locator('h1');
        this.introSubMessage = this.header.locator('p');
    }

    async goto() {
        await this.page.goto(process.env.PROFILEPAGE as string);
    }

    async fillProfile(
        firstName: string,
        lastName: string,
        dob: string,
        occupation: Occupation,
        interests: Interest[],
    ) {
        await this.fillFirstName(firstName);
        await this.fillLastName(lastName);
        await this.fillDob(dob);
        await this.selectOccupation(occupation);
        await this.selectInterests(interests);
        await this.submit();
    }

    async fillFirstName(firstName: string) {
        await this.firstNameInput.fill(firstName);
    }

    async fillLastName(lastName: string) {
        await this.lastNameInput.fill(lastName);
    }

    async fillDob(date: string) {
        await this.dobInput.fill(date);
    }

    async selectOccupation(occupation: Occupation) {
        await this.occupationInput.selectOption(occupation);
    }

    async selectInterests(interests: Interest[]) {
        for (const interest of interests) {
            await this.interestCheckbox(interest).check();
        }
    }

    async submit() {
        await this.submitButton.click();
    }

    private interestCheckbox(interest: Interest): Locator {
        return this.page.getByTestId(`interest-checkbox-${interest}`);
    }
}
