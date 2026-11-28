import { test, expect } from '@playwright/test';

// Each test creates its own data. Token: send it as a cookie "token=<value>". Get it from a fixture, never hard-code it.
test.describe('Restful-booker API – week 2', () => {
  test.fixme('API-01 GET /ping', async ({ request }) => {
    // Expected: status 201
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('API-02 POST /auth with valid credentials (admin / password123)', async ({ request }) => {
    // Expected: 200; non-empty token
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('API-03 POST /booking with full data', async ({ request }) => {
    // Expected: 200; bookingid + same data back
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('API-04 GET /booking/{id} of the booking you created', async ({ request }) => {
    // Expected: same firstname, lastname, dates
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('API-05 PUT /booking/{id} with token', async ({ request }) => {
    // Expected: 200; all fields updated
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('API-06 PATCH /booking/{id} (first name only)', async ({ request }) => {
    // Expected: only the first name changes
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('API-07 PUT without token', async ({ request }) => {
    // Expected: 403
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('API-08 DELETE /booking/{id} with token, then GET it', async ({ request }) => {
    // Expected: delete 201; GET 404
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('API-09 GET /booking?firstname=... after creating one', async ({ request }) => {
    // Expected: your booking id is in the list
    // TODO: write the test, then change test.fixme to test
  });

  test.fixme('API-10 POST /auth with a wrong password', async ({ request }) => {
    // Expected: no token; "Bad credentials" in the body
    // TODO: write the test, then change test.fixme to test
  });
});
