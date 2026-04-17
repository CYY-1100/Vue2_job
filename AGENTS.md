# AGENTS.md

## Project Overview
Vue 2 SPA with Element UI, Vue Router, Vuex. Webpack 3 build system.

## Quick Commands
```bash
# Dev server (localhost:8080, hot reload)
npm run dev          # or: npm start

# Production build (outputs to dist/)
npm run build        # With bundle analyzer: npm run build -- --report

# Testing
npm run unit         # Jest unit tests with coverage
npm run e2e          # Nightwatch e2e tests (Chrome by default)
npm test             # Runs unit + e2e

# Linting
npm run lint         # ESLint on .js,.vue files in src/, test/unit/, test/e2e/specs/
```

## Architecture
- **Entry**: `src/main.js`
- **Path Alias**: `@/` maps to `src/`
- **Views**: `src/views/` (Login.vue, Home.vue)
- **Components**: `src/components/`
- **Router**: `src/router/index.js`
- **Store**: `src/store/index.js` (Vuex)
- **Webpack Configs**: `build/` (base, dev, prod)

## Testing Notes
- **Unit**: Jest with vue-jest for .vue files, config in `test/unit/jest.conf.js`
- **E2E**: Nightwatch + Selenium, requires Chrome browser installed
- **E2E Browser**: Default Chrome, override: `npm run e2e -- --env firefox`
- Coverage reports: `test/unit/coverage/`

## Constraints & Quirks
- **Vue 2.5.2** - Use Options API (data, methods, computed), NOT Composition API
- **Webpack 3.6.0** - Legacy config patterns
- **Babel 6.x** - Presets: env + stage-2, plugins: transform-vue-jsx, transform-runtime
- **ESLint**: Runs during dev build, can disable in `config/index.js` (`useEslint: false`)
- **Deep Selectors**: `::v-deep` or `>>>` for scoped CSS (see Login.vue)
- **Chinese Content**: UI labels and comments are in Chinese - preserve or update consistently

## Code Style
- 2-space indentation, LF line endings (see .editorconfig)
- ESLint: `plugin:vue/essential` rules
- Semicolons: Optional (not enforced)
