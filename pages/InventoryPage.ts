import { Page } from '@playwright/test';

/**
 * InventoryPage – page object (week 1, day 5).
 * TODO locators (prefer page.getByTestId / getByRole): product list, product names and prices, add/remove buttons, cart badge, sort dropdown
 * TODO methods: addToCart(name), removeFromCart(name), cartCount(), sortBy(option), prices(), names()
 * See https://playwright.dev/docs/pom
 */
export class InventoryPage {
  constructor(readonly page: Page) {}
}
