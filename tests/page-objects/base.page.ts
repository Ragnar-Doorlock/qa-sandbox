import { expect, type Locator, type Page } from '@playwright/test';

export abstract class BasePage {
    readonly page: Page;
    
    abstract readonly root: Locator;

    constructor(page: Page) {
        this.page = page;
    }

    async expectLoaded() {
        await expect(this.root).toBeVisible();
    }
}
