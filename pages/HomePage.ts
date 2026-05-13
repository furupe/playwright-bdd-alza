import { Page, Locator } from '@playwright/test';

export class HomePage {

    readonly page: Page;

    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly cookiesButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.searchInput = page.getByRole('combobox', {
            name: 'What are you looking for? E.g'
        });

        this.searchButton = page.getByTestId('button-search');
        
        this.cookiesButton = page.locator('#btnConfirmCookies');
    }

    async acceptCookies() {

        try {

            await this.cookiesButton.waitFor({
                state: 'visible',
                timeout: 5000
            });

            await this.cookiesButton.click();

        } catch {

            console.log('Cookies popup not visible');
        }
    }

    async navigate() {

        await this.page.goto('https://www.alza.sk/EN/');

        await this.acceptCookies();
    }

    async searchProduct(product: string) {

        await this.searchInput.waitFor({
            state: 'visible'
        });

        await this.searchInput.click();

        await this.searchInput.fill(product);

        // await this.searchButton.click();
        await this.page.waitForTimeout(1000);

    await this.searchInput.press('Enter');

    await this.page.waitForLoadState('networkidle');
    }
}