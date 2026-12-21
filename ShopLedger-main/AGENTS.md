# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a small Node.js/Express billing and inventory application. `server.js` wires middleware and routes; `routes/` contains the API endpoints; `lib/` holds business logic for orders, pricing, tax, inventory, invoices, and reports. The browser interface lives in `public/` (`index.html`, `css/`, and `js/`). `data/db.json` is the local JSON datastore, and `docs/architecture.svg` describes the system. Keep business rules in `lib/` rather than duplicating them in route handlers.

## Build, Test, and Development Commands

- `npm install` installs the dependencies declared in `package-lock.json`.
- `npm start` runs the app with Node at `http://localhost:3000` (or the `PORT` environment variable).
- `npm test` is currently a placeholder that exits with an error; no test suite is configured yet. Do not treat it as a passing verification command.

There is no separate build step or configured linter/formatter. For a local smoke check, start the server and open the UI, then exercise relevant API or billing flows.

## Coding Style & Naming Conventions

Match the existing CommonJS and callback-based style: `require`/`module.exports`, single-quoted strings, semicolons, and two-space indentation. Use descriptive camelCase names for variables and functions, and keep route modules named for their resource (for example, `routes/customers.js`). Keep calculations and validation in focused `lib/` modules. Avoid introducing dependencies or changing the browser's plain JavaScript approach without a clear need.

## Testing Guidelines

There are no existing test files or test framework. When adding tests, establish a repeatable test command and cover business rules and error cases, especially order totals, stock reservations, tax, and ledger updates. Until then, manually verify affected flows and inspect changes to `data/db.json` carefully; application operations write to this file.

## Commits and Pull Requests

Git metadata is not present in this checkout, so repository-specific commit conventions cannot be confirmed. Use short imperative commit subjects (for example, `Fix stock reservation on cancellation`). Pull requests should explain the behavior change, list key files or API flows affected, include manual verification steps, and attach a screenshot for visible UI changes. Link a related issue when one exists.

## Configuration and Data Safety

The server port can be set with `PORT`; application defaults and shop/tax settings are in `config.js`. Do not put real credentials or customer data in commits. Preserve the seeded datastore unless a change explicitly updates its schema or sample records, and keep temporary JSON files out of version control as specified in `.gitignore`.
