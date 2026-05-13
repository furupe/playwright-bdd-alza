import { Page, Locator } from '@playwright/test';

export class SearchResultsPage {

    readonly page: Page;

    readonly topRatedTab: Locator;

    constructor(page: Page) {

        this.page = page;

        this.topRatedTab = page.getByRole('link', {
            name: 'Top-Rated'
        });
    }

    async openTopRatedTab() {

        await this.topRatedTab.waitFor({
            state: 'visible'
        });

        await this.topRatedTab.click();
    }
}