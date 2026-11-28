import { Page } from '@playwright/test';

/**
 * LoginPage – page object (week 1, day 5).
 * TODO locators (prefer page.getByTestId / getByRole): login form: username, password, login button, error message, error close button
 * TODO methods: goto(), login(user, password), errorText()
 * See https://playwright.dev/docs/pom
 */
export class LoginPage {
  constructor(readonly page: Page) {}
}
