import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class SummaryPage extends BasePage {
    readonly root: Locator;
    readonly summaryText: Locator;
    readonly editProfileButton: Locator;
    readonly signOutButton: Locator;
    readonly summaryFirstName: Locator;
    readonly summaryLastName: Locator;
    readonly summaryAge: Locator;
    readonly summaryOccupation: Locator;
    readonly summaryInterests: Locator;
    readonly metaName: Locator;
    readonly metaAge: Locator;
    readonly metaRole: Locator;
    readonly metaDOB: Locator;
    readonly metaInterests: Locator;
    readonly noDataMessage: Locator;
    readonly completeProfileButton: Locator;
    readonly heroImage: Locator;

    constructor(page: Page) {
        super(page);
        this.root = page.getByTestId('summary-page');
        this.summaryText = page.getByTestId('summary-text');
        this.editProfileButton = page.getByTestId('summary-edit-button');
        this.signOutButton = page.getByTestId('summary-logout-button');
        this.summaryFirstName = page.getByTestId('summary-first-name');
        this.summaryLastName = page.getByTestId('summary-last-name');
        this.summaryAge = page.getByTestId('summary-age');
        this.summaryOccupation = page.getByTestId('summary-occupation');
        this.summaryInterests = page.getByTestId('summary-interests');
        this.metaName = page.getByTestId('summary-meta-name').locator('p').last();
        this.metaAge = page.getByTestId('summary-meta-age').locator('p').last();
        this.metaRole = page.getByTestId('summary-meta-occupation').locator('p').last();
        this.metaDOB = page.getByTestId('summary-meta-dob').locator('p').last();
        this.metaInterests = page.getByTestId('summary-interests-chips');
        this.noDataMessage = page.getByTestId('summary-no-data');
        this.completeProfileButton = page.getByTestId('summary-go-back-button');
        this.heroImage = page.getByTestId('summary-hero-image');
    }

    async goto() {
        await this.page.goto(process.env.SUMMARYPAGE as string);
    }

    async editProfile() {
        await this.editProfileButton.click();
    }
    
    async signOut() {
        await this.signOutButton.click();
    }
}
