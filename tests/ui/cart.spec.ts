import { test, expect } from '@playwright/test';

import { USERS, PASSWORD } from '../../test-data/users';

test.describe('Inventory and cart – week 1, day 2', () => {
  // Runs before every test in this group: log in once here, not in each test.
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill(USERS.standard);
    await page.getByTestId('password').fill(PASSWORD);
    await page.getByTestId('login-button').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('INV-01 count the products after login', async ({ page }) => {
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('CART-01 add "Sauce Labs Backpack"', async ({ page }) => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toHaveText('Remove');
  });

  test('CART-02 add 3 different products', async ({ page }) => {
    // Expected: badge shows 3
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bolt-t-shirt').click();
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('3');
  });

  test('CART-03 add 1 product, then remove it', async ({ page }) => {
    // Expected: badge disappears
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await page.getByTestId('remove-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).not.toBeVisible();
  });

  test('CART-04 add 2 products, open the cart', async ({ page }) => {
    // Expected: both names and prices listed in the cart
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack','Sauce Labs Bike Light']);
    await expect(page.getByTestId('inventory-item-price')).toHaveText(['$29.99','$9.99']);
  });

  test('CART-05 add a product, reload the page', async ({ page }) => {
    // Expected: badge still shows 1
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.reload();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });
});
