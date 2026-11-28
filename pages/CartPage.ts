import { Page } from '@playwright/test';

/**
 * CartPage – page object (week 1, day 5).
 * TODO locators (prefer page.getByTestId / getByRole): cart items, item names and prices, checkout button, continue shopping
 * TODO methods: goto(), itemNames(), checkout()
 * See https://playwright.dev/docs/pom
 */
export class CartPage {
  constructor(readonly page: Page) {}
}
