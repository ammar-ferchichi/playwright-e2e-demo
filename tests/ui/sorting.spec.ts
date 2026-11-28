import { test, expect } from '@playwright/test';

// import { USERS, PASSWORD } from '../../test-data/users';

// Compare the page list with a SORTED COPY of itself, not with a hard-coded list.
test.describe('Sorting and product details – week 1, day 4', () => {
  test.fixme('SORT-01 sort "Price (low to high)"', async ({ page }) => {
    // Expected: prices read from the page are in ascending order
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('SORT-02 sort "Price (high to low)"', async ({ page }) => {
    // Expected: descending order
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('SORT-03 sort "Name (Z to A)"', async ({ page }) => {
    // Expected: names in reverse alphabetical order
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('PDP-01 click a product name', async ({ page }) => {
    // Expected: detail page shows the same name and price; "Back to products" works
    // TODO: write the test, then change test.fixme to test
  });
});
