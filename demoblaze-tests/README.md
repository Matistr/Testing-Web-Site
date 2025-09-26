# Demoblaze E2E Tests

This project contains end-to-end tests for the Demoblaze demo website using Cypress.

## Features

- Page Object Model pattern implementation
- Custom Cypress commands
- Data-driven testing with structured fixtures
- Comprehensive reporting with Mochawesome
- Code quality tools (ESLint, Prettier)
- TypeScript support
- CI/CD ready configuration

## Project Structure

```
cypress/
├── downloads/         # Downloaded files
├── e2e/              # Test files
├── fixtures/         # Test data
├── pages/            # Page objects
├── reports/          # Test reports
├── screenshots/      # Failed test screenshots
├── support/          # Support files and commands
└── videos/           # Test execution videos
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install additional dev dependencies for code quality:
```bash
npm install --save-dev eslint eslint-plugin-cypress prettier typescript
```

## Available Scripts

- `npm run cypress:open` - Open Cypress Test Runner
- `npm run cypress:run` - Run tests in headless mode
- `npm run test:full` - Run tests and generate reports
- `npm run test:parallel` - Run tests in parallel
- `npm run test:ci` - Run tests in CI environment
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier

## Test Reports

After running tests, reports can be found in:
- HTML Report: `cypress/reports/report.html`
- JSON Report: `cypress/reports/report.json`

## Page Objects

The project uses the Page Object Model pattern for better maintainability:

- `HomePage.js` - Home page interactions
- `CartPage.js` - Shopping cart operations
- `ProductPage.js` - Product details and actions

## Custom Commands

Custom Cypress commands are available in `cypress/support/commands.js`:

- `login(username, password)` - Login to the application
- `addToCart(productName)` - Add a product to cart
- `verifyProductInCart(productName)` - Verify product in cart
- `selectCategory(category)` - Navigate to product category
- `getProductPrice(productName)` - Get product price
- `verifyCartTotal(expectedTotal)` - Verify cart total

## Test Data

Test data is organized in fixtures:

- `products.json` - Product information and test scenarios
- Structured data with categories and test scenarios
- Price information for validation

## Code Quality

- ESLint configuration in `.eslintrc.json`
- Prettier configuration in `.prettierrc`
- Pre-configured rules for Cypress best practices
- TypeScript support for better type safety

## CI/CD Integration

The project is configured for CI/CD with:

- Parallel test execution support
- Headless browser testing
- Comprehensive reporting
- Screenshot and video capture

## Best Practices

1. Use Page Objects for better maintainability
2. Implement custom commands for common operations
3. Organize test data in fixtures
4. Follow code quality guidelines
5. Write descriptive test cases
6. Use proper waiting strategies
7. Handle alerts and popups properly
8. Implement proper error handling
9. Use meaningful assertions
10. Keep tests independent and atomic

## Contributing

1. Follow the existing code structure
2. Use the provided ESLint and Prettier configurations
3. Write meaningful commit messages
4. Update documentation as needed
5. Add appropriate test coverage
