# Project Starter — Docs

## Structure

```
src/
├── index.js      # App entrypoint — edit this first
├── config.js     # All config via environment variables
└── utils.js      # Pure utility functions — no side effects
tests/
└── utils.test.js # node:test — zero extra dependencies
docs/
└── GUIDE.md      # This file
.github/
└── workflows/
    └── ci.yml    # Runs tests on every push and PR
```

## Adding a New Module

1. Create `src/yourmodule.js`
2. Export your functions
3. Import in `src/index.js`
4. Add tests in `tests/yourmodule.test.js`

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
PORT=3000
NODE_ENV=development
DEBUG=false
```

Config is automatically read from `process.env` in `src/config.js`.

## Running Tests

```bash
npm test
```

Uses Node.js built-in `node:test` — no Jest, no Mocha, no extra deps.

## CI

GitHub Actions runs `npm test` on every push to `main` and on every pull request. See `.github/workflows/ci.yml`.

## Utility Functions Reference

| Function | Description |
|----------|-------------|
| `sleep(ms)` | Async wait |
| `clamp(val, min, max)` | Clamp number to range |
| `slugify(str)` | Convert string to URL slug |
| `randomId(len)` | Generate random alphanumeric ID |
| `formatDate(date)` | Format date as YYYY-MM-DD |
| `chunk(arr, size)` | Split array into chunks |
| `debounce(fn, delay)` | Debounce a function |
| `pick(obj, keys)` | Pick keys from object |
