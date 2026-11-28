# playwright-e2e-demo

UI and API test automation with **Playwright + TypeScript**.

- **UI:** [saucedemo.com](https://www.saucedemo.com) – login, cart, checkout, sorting, known bugs
- **API:** [restful-booker](https://restful-booker.herokuapp.com/apidoc/index.html) – auth, CRUD bookings, security checks

> Work in progress – built week by week (see the checklist below).

## Run it
```bash
npm ci
npx playwright install chromium
npm test            # all tests
npm run test:ui     # browser tests only
npm run test:api    # API tests only
npm run report      # open the HTML report
```

## Project structure
```
pages/        page objects (LoginPage, InventoryPage, CartPage, CheckoutPage)
tests/ui/     browser tests
tests/api/    API tests
test-data/    users and customer data
docs/         test plan, test design, bug reports
postman/      Postman collection
```

## Test strategy
_To write in week 2: what is covered by UI tests, what by API tests, and why._

## Bugs found
_To write after the week 1 bug hunt (see docs/bug-reports.md)._

## Progress
- [ ] Login (LOGIN-01…06)
- [ ] Inventory and cart (INV-01, CART-01…05)
- [ ] Checkout (CO-01…06)
- [ ] Sorting and product details (SORT-01…03, PDP-01)
- [ ] Bug hunt (3 bug reports)
- [ ] Page Object Model + login once
- [ ] API tests (API-01…10)
- [ ] Postman collection
- [ ] CI green + badge
