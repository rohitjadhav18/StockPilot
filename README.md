# StockPilot (ShopLedger) — Billing & Inventory Management

StockPilot is a lightweight web-based application for managing wholesale and retail shop operations. The implementation lives in the `ShopLedger-main` folder and combines orders, inventory, customer records, billing and khata (customer ledger) tracking in a single application.

## Features
- Product and inventory management
- Wholesale and retail order processing
- Pricing, tax calculations and invoice logic
- Customer management and khata ledger
- Reports for day-to-day shop operations
- Local JSON datastore

## Tech stack
- Node.js and Express
- JavaScript, HTML and CSS
- JSON-based local storage

## Quick start
Install Node.js and npm, clone this repository, then run:

```bash
cd ShopLedger-main
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The `PORT` environment variable can override the default port. Shop and tax defaults are configured in `config.js`. There is no separate frontend build step.

## Project structure
| Path | Purpose |
| --- | --- |
| `server.js` | Express application entry point |
| `routes/` | Customers, orders, products and reports endpoints |
| `lib/` | Billing, inventory, tax and reporting rules |
| `public/` | Browser UI |
| `data/db.json` | Local datastore |
| `docs/` | Architecture documentation |

See the [architecture diagram](ShopLedger-main/docs/architecture.svg) for an overview of the system and [repository guidelines](ShopLedger-main/AGENTS.md) for development conventions.

## Verification and data safety
The current `npm test` script is a placeholder, not a passing automated test suite. To smoke-test the app, start the server and exercise a product, customer and order workflow using sample data. Operations write to the local datastore, so back up sample data before testing. Do not commit real customer or business records.
