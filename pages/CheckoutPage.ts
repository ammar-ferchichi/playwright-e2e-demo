import { Page } from '@playwright/test';

/**
 * CheckoutPage – page object (week 1, day 5).
 * TODO locators (prefer page.getByTestId / getByRole): first name, last name, postal code, continue, cancel, error, item total, tax, total, finish, complete header
 * TODO methods: fillInfo(customer), continue(), itemTotal(), tax(), total(), finish()
 * See https://playwright.dev/docs/pom
 */
export class CheckoutPage {
  constructor(readonly page: Page) {}
}
