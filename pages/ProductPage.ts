import { Page, Locator } from '@playwright/test';

export class ProductPage {

    readonly page: Page;

    readonly productTitle: Locator;
    readonly productPrice: Locator;
    readonly buyButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.productTitle = page.locator('h1');

        this.productPrice = page.getByTestId('price-primary');

        this.buyButton = page.getByRole('link', {
            name: /Buy/i
        });
    }

    async getProductTitle() {

        return await this.productTitle.textContent();
    }

    async getProductPrice() {

    await this.productPrice.waitFor({
        state: 'visible'
    });

    return await this.productPrice.textContent();
}

    async clickBuy() {

        await this.buyButton.click();
    }
}