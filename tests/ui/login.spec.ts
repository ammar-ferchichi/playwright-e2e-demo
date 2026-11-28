import { test, expect } from '@playwright/test';
import { USERS, PASSWORD } from '../../test-data/users';


// Challenge: write LOGIN-03/04/05 as ONE data-driven test (loop over an array of { user, password, error }).
test.describe('Login – week 1, day 1', () => {
  test('LOGIN-01 log in as standard_user', async ({ page }) => {
    // Expected: URL contains /inventory.html; title "Products" visible
    // TODO: write the test, then change test.fixme to test
      await page.goto('/');
      await page.getByTestId('username').fill(USERS.standard);
      await page.getByTestId('password').fill(PASSWORD);
      await page.getByTestId('login-button').click();
      await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');

  });

  test('LOGIN-02 valid user, wrong password', async ({ page }) => {
    // Expected: "Epic sadface: Username and password do not match any user in this service"
    // TODO: write the test, then change test.fixme to test
    await page.goto('/');
    await page.getByTestId('username').fill(USERS.standard);
    await page.getByTestId('password').fill('wrong_password');
    await page.getByTestId('login-button').click();
    await expect(page.locator('.error-message-container')).toContainText("Epic sadface: Username and password do not match any user in this service")
  });

  test('LOGIN-03 locked_out_user', async ({ page }) => {
    // Expected: "Epic sadface: Sorry, this user has been locked out."
    // TODO: write the test, then change test.fixme to test
    await page.goto('/');
    await page.getByTestId('username').fill(USERS.lockedOut);
    await page.getByTestId('password').fill(PASSWORD);
    await page.getByTestId('login-button').click();
    await expect(page.locator('.error-message-container')).toContainText("Epic sadface: Sorry, this user has been locked out.")
  });

  test('LOGIN-04 empty username', async ({ page }) => {
    // Expected: "Epic sadface: Username is required"
    // TODO: write the test, then change test.fixme to test
    await page.goto('/');
    await page.getByTestId('username').fill('');
    await page.getByTestId('password').fill(PASSWORD);
    await page.getByTestId('login-button').click();
    await expect(page.locator('.error-message-container')).toContainText("Epic sadface: Username is required")

  });

  test('LOGIN-05 username only, empty password', async ({ page }) => {
    await page.goto('/')
    await page.getByTestId('username').fill(USERS.standard)
    await page.getByTestId('password').fill('')
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('error')).toHaveText("Epic sadface: Password is required");
  });

  test('LOGIN-06 close the error with the X button', async ({ page }) => {
    await page.goto('/')
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('error')).toBeVisible();
    await page.getByTestId('error-button').click();
    await expect(page.getByTestId('error')).toBeHidden();
  });
});
