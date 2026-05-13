import { Given, When, Then, Before, After, setDefaultTimeout } from '@cucumber/cucumber';

import { chromium, Browser, Page, expect } from '@playwright/test';

import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

import { ProductPage } from '../pages/ProductPage';

import { testContext } from '../utils/testContext';

let browser: Browser;
let page: Page;

let homePage: HomePage;
let searchResultsPage: SearchResultsPage;

let productPage: ProductPage;

setDefaultTimeout(60000);

Before(async () => {

    browser = await chromium.launch({
        headless: false
    });

    page = await browser.newPage();

    homePage = new HomePage(page);
    searchResultsPage = new SearchResultsPage(page);
    productPage = new ProductPage(page);
});

After(async () => {

    await browser.close();
});

Given('user navigates to Alza homepage', async () => {

    await homePage.navigate();
});

When('user searches for {string}', async (product: string) => {

    await homePage.searchProduct(product);
});

When('user opens Top Rated tab', async () => {

    await searchResultsPage.openTopRatedTab();
});

When('user selects product {string}', async (product: string) => {

    await page.getByRole('link', {
          name: product,
          exact: true
       }).click();

    testContext.productName =
        await productPage.getProductTitle() || '';

    testContext.productPrice =
        await productPage.getProductPrice() || '';

    console.log('PRODUCT NAME:',
        testContext.productName);

    console.log('PRODUCT PRICE:',
        testContext.productPrice);
});

Then('selected product should be visible', async () => {

    await expect(page.locator('h1'))
    .toContainText(testContext.productName);
});