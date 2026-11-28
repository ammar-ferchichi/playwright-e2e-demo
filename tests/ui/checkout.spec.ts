import { test, expect } from '@playwright/test';

// import { USERS, PASSWORD } from '../../test-data/users';

// Tip for CO-05: read prices as text ("$29.99"), convert to numbers, add them, compare with the label.
test.describe('Checkout – week 1, day 3', () => {
  test.fixme('CO-01 full checkout with 1 product', async ({ page }) => {
    // Expected: "Thank you for your order!" shown
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('CO-02 continue with all fields empty', async ({ page }) => {
    // Expected: "Error: First Name is required"
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('CO-03 first name only', async ({ page }) => {
    // Expected: "Error: Last Name is required"
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('CO-04 first + last name, no postal code', async ({ page }) => {
    // Expected: "Error: Postal Code is required"
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('CO-05 2 products, overview page totals', async ({ page }) => {
    // Expected: "Item total" = sum of the 2 prices; "Total" = item total + tax
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('CO-06 cancel on the overview page', async ({ page }) => {
    // Expected: back on the products page, cart unchanged
    // TODO: write the test, then change test.fixme to test
  });
});
