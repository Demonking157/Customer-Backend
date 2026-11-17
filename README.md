# Customer Form Backend

Express API with JSON Schema validation and SQLite persistence.

## Local setup

    cp .env.example .env
    npm install
    npm run dev

Data is stored in `data/submissions.db` by default.

## Cross-repository workflow

`.github/workflows/impact-analysis.yml` checks out `Demonking157/customer-form-frontend`, compares the contract, verifies endpoint compatibility, and runs the frontend tests and build.
