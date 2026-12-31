# Changelog

## v0.1.4

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.1.3...v0.1.4)

### 🏡 Chore

- **docs:** Update dependencies ([f069577](https://github.com/BayBreezy/nuxt-tour/commit/f069577))

### 🤖 CI

- Ignore TypeScript major updates in Dependabot ([03828c2](https://github.com/BayBreezy/nuxt-tour/commit/03828c2))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.1.3

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.1.2...v0.1.3)

### 🩹 Fixes

- Publish the built module instead of the dev stub ([9a9439b](https://github.com/BayBreezy/nuxt-tour/commit/9a9439b))

### 🏡 Chore

- Update actions/checkout and actions/setup-node to v7 in CI workflows ([b24562b](https://github.com/BayBreezy/nuxt-tour/commit/b24562b))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.1.2

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.1.1...v0.1.2)

### 🩹 Fixes

- Pin bun version to match lockfile format for netlify builds ([8cd03e4](https://github.com/BayBreezy/nuxt-tour/commit/8cd03e4))
- Add node-gyp to docs so better-sqlite3 can build on netlify ([e9531ef](https://github.com/BayBreezy/nuxt-tour/commit/e9531ef))
- Include module sources in root tsconfig so type-aware lint passes ([1d55b9d](https://github.com/BayBreezy/nuxt-tour/commit/1d55b9d))

### 🏡 Chore

- **release:** V0.1.1 ([2e8847b](https://github.com/BayBreezy/nuxt-tour/commit/2e8847b))
- Bump deps ([29a422e](https://github.com/BayBreezy/nuxt-tour/commit/29a422e))
- **docs:** Update dependencies ([1347d73](https://github.com/BayBreezy/nuxt-tour/commit/1347d73))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.1.1

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.1.0...v0.1.1)

### 🩹 Fixes

- Correct tsconfig path to extend from the correct directory ([30306c3](https://github.com/BayBreezy/nuxt-tour/commit/30306c3))
- Correct title casing in index.md ([1ddf4f9](https://github.com/BayBreezy/nuxt-tour/commit/1ddf4f9))

### 🏡 Chore

- Update netlify script for improved build process ([6126d9a](https://github.com/BayBreezy/nuxt-tour/commit/6126d9a))
- Bump deps ([91cd439](https://github.com/BayBreezy/nuxt-tour/commit/91cd439))

### 🤖 CI

- Update tsconfig path to extend from the correct directory ([4b17cdc](https://github.com/BayBreezy/nuxt-tour/commit/4b17cdc))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.1.0

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.40...v0.1.0)

This is a major rewrite of nuxt-tour. The module has been rebuilt from scratch with a new composable-first architecture, a pure-CSS default stylesheet, richer storage handling, and improved SSR safety. See the breaking changes section before upgrading.

### 💥 Breaking Changes

- **`injectSass` → `injectCSS`**: The module option `injectSass` has been renamed to `injectCSS`. The default stylesheet is now a plain CSS file (`tour.css`) with CSS custom properties instead of SCSS.
- **Types import path changed**: Import types from `#nuxt-tour/types` instead of `#nuxt-tour/props`.
- **`TourProps` → `TourConfig`**: The main component props type has been renamed to `TourConfig`.
- **`ButtonProp` → `ButtonConfig`**: The button configuration type has been renamed to `ButtonConfig`.
- **Emits renamed and extended**: `onTourStart` → `tour:start`, `onTourEnd` → `tour:end`. New events: `tour:skip` and `tour:step-change` (`{ from, to }`).
- **Callback props removed**: `onComplete` and `onSkip` props have been removed. Use `@tour:end` and `@tour:skip` event listeners instead.
- **localStorage schema changed**: The stored value is now a JSON object `{ completed, status, completedAt, lastStep, version }` instead of a plain boolean. Existing boolean values are **automatically migrated** on first read.
- **`lodash-es` removed**: The dependency on `lodash-es` has been removed. Deep merging is now handled natively.

### 🚀 Enhancements

- **`useTour` composable**: New `useTour(name)` composable (auto-imported) for controlling any named tour from outside the component. Exposes `start`, `end`, `skip`, `next`, `prev`, `goTo`, `pause`, `resume`, `reset`, `markPlayed`, `markUnplayed`, `isActive`, `isPaused`, `currentStep`, `totalSteps`, `progress`, `isPlayed`, `lastPlayedAt`, and `completionStatus` ([925084b](https://github.com/BayBreezy/nuxt-tour/commit/925084b))
- **`transition` prop**: New `transition` prop on `TourConfig` and per-step `TourStep` for tooltip enter/leave animations. Supported values: `'fade'` (default), `'slide-up'`, `'slide-down'`, `'slide-left'`, `'slide-right'` ([1415b38](https://github.com/BayBreezy/nuxt-tour/commit/1415b38))
- **`saveToLocalStorage` prop**: Controls when tour progress is persisted — `'end'` (default), `'step'` (resume mid-tour on next visit), or `'never'` ([c04d418](https://github.com/BayBreezy/nuxt-tour/commit/c04d418))
- **`ttl` prop**: New `ttl` (number of days) prop on `TourConfig` to set a time-based expiry on completed tours ([c04d418](https://github.com/BayBreezy/nuxt-tour/commit/c04d418))
- **`lockScroll` prop**: New `lockScroll` (default `true`) prop to prevent page scrolling while the tour is active ([c04d418](https://github.com/BayBreezy/nuxt-tour/commit/c04d418))
- **`trapFocus` prop**: New `trapFocus` (default `true`) prop to trap keyboard focus inside the tooltip ([c04d418](https://github.com/BayBreezy/nuxt-tour/commit/c04d418))
- **`keyboard` prop**: New `keyboard` (default `true`) prop to enable arrow-key / Escape navigation ([c04d418](https://github.com/BayBreezy/nuxt-tour/commit/c04d418))
- **`scrollBehavior` prop**: New `scrollBehavior` prop (`'jump'` | `'smooth'` | `'none'`, default `'jump'`) to control scroll behaviour between steps ([c04d418](https://github.com/BayBreezy/nuxt-tour/commit/c04d418))
- **`storagePrefix` module option**: New module-level option to customise the localStorage key prefix (default `"nt"`) ([1f94615](https://github.com/BayBreezy/nuxt-tour/commit/1f94615))
- **`storageVersion` module option**: New module-level option to force already-played tours to show again when bumped ([1f94615](https://github.com/BayBreezy/nuxt-tour/commit/1f94615))
- **`onShow` step hook**: Step-level `onShow` callback that can return `false` to abort the step transition ([c04d418](https://github.com/BayBreezy/nuxt-tour/commit/c04d418))
- **`tour:skip` event**: New emit fired when the user skips the tour ([925084b](https://github.com/BayBreezy/nuxt-tour/commit/925084b))
- **`tour:step-change` event**: New emit fired on every step change, carrying `{ from, to }` indices ([925084b](https://github.com/BayBreezy/nuxt-tour/commit/925084b))
- **Storage utilities**: New internal helpers (`readEntry`, `writeEntry`, `clearEntry`, `shouldSkipTour`, `markComplete`, `saveStepProgress`, `getResumeStep`) for consistent localStorage access with migration support ([dc04eaf](https://github.com/BayBreezy/nuxt-tour/commit/dc04eaf))
- **Streamlined Tour component**: Component restructured with unified slot bindings, improved step transitions, and backdrop sync ([0049d02](https://github.com/BayBreezy/nuxt-tour/commit/0049d02), [1169456](https://github.com/BayBreezy/nuxt-tour/commit/1169456))
- **Pure CSS stylesheet**: Default styles replaced with a plain CSS file using CSS custom properties (`--nt-*`) on `#nt-tooltip`. No Sass required. ([cb55654](https://github.com/BayBreezy/nuxt-tour/commit/cb55654))

### 🩹 Fixes

- Update tsconfig path to reference the correct directory for Nuxt configuration ([521ce75](https://github.com/BayBreezy/nuxt-tour/commit/521ce75))

### 📖 Documentation

- Integrate Docd for the module's documentation site ([0248dd1](https://github.com/BayBreezy/nuxt-tour/commit/0248dd1))
- Add contributing guide for project setup and contribution process ([efc866c](https://github.com/BayBreezy/nuxt-tour/commit/efc866c))
- Add transition examples (`ExTransition`, `ExTransitionPerStep`) ([97bdf5d](https://github.com/BayBreezy/nuxt-tour/commit/97bdf5d), [d6d38d9](https://github.com/BayBreezy/nuxt-tour/commit/d6d38d9))
- Update README to reflect new module capabilities and features ([d6d06e6](https://github.com/BayBreezy/nuxt-tour/commit/d6d06e6))

### ✅ Tests

- Add tests for multi-step tour and storage functionality ([57e2657](https://github.com/BayBreezy/nuxt-tour/commit/57e2657))
- Add Vitest configuration for unit testing support ([76bda8b](https://github.com/BayBreezy/nuxt-tour/commit/76bda8b))

### 🤖 CI

- Add CI and release workflows for automated linting, testing, and versioning ([ee0c59a](https://github.com/BayBreezy/nuxt-tour/commit/ee0c59a))
- Add publish workflow for npm ([c1541fe](https://github.com/BayBreezy/nuxt-tour/commit/c1541fe))
- Add issue templates for bug reports and feature requests ([6231c52](https://github.com/BayBreezy/nuxt-tour/commit/6231c52))
- Add missing prepare step in CI workflow ([747023e](https://github.com/BayBreezy/nuxt-tour/commit/747023e))
- Remove git add and commit steps from release workflow ([3ae326b](https://github.com/BayBreezy/nuxt-tour/commit/3ae326b))
- Force push release branch and close existing PR before creating a new one ([46c9ea3](https://github.com/BayBreezy/nuxt-tour/commit/46c9ea3))

### 🏡 Chore

- Remove old playground and unused files ([c3f0da7](https://github.com/BayBreezy/nuxt-tour/commit/c3f0da7))
- Add AGENTS.md for AI agent instructions and repo context ([ba83ad9](https://github.com/BayBreezy/nuxt-tour/commit/ba83ad9))
- Add `.oxlintrc.json` configuration file for linting setup ([470dbb6](https://github.com/BayBreezy/nuxt-tour/commit/470dbb6))
- Add configuration file for oxfmt formatting tool ([ce93ffe](https://github.com/BayBreezy/nuxt-tour/commit/ce93ffe))
- Add VSCode settings for formatting configuration ([bbc7397](https://github.com/BayBreezy/nuxt-tour/commit/bbc7397))
- Add clean script for removing generated files and dependencies ([a116724](https://github.com/BayBreezy/nuxt-tour/commit/a116724))
- Update package.json and dependencies ([5245d0f](https://github.com/BayBreezy/nuxt-tour/commit/5245d0f))
- Update ignorePatterns in oxlint configuration to exclude docs directory ([ffe6708](https://github.com/BayBreezy/nuxt-tour/commit/ffe6708))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.0.40

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.39...v0.0.40)

### 🏡 Chore

- Bump deps ([fc3c70d](https://github.com/BayBreezy/nuxt-tour/commit/fc3c70d))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.0.39

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.38...v0.0.39)

### 🏡 Chore

- Bump deps ([05318cd](https://github.com/BayBreezy/nuxt-tour/commit/05318cd))
- Optimize deps during development ([2ce4621](https://github.com/BayBreezy/nuxt-tour/commit/2ce4621))
- Remove small offset from clip path values ([1dd6fa2](https://github.com/BayBreezy/nuxt-tour/commit/1dd6fa2))
- Update logic used to determine dev mode ([758de92](https://github.com/BayBreezy/nuxt-tour/commit/758de92))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.0.38

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.37...v0.0.38)

### 📖 Documentation

- Update markup for html example ([9fe6fdf](https://github.com/BayBreezy/nuxt-tour/commit/9fe6fdf))

### 🏡 Chore

- Update test ([dcc7110](https://github.com/BayBreezy/nuxt-tour/commit/dcc7110))
- Bump deps ([3aad744](https://github.com/BayBreezy/nuxt-tour/commit/3aad744))

### 🎨 Styles

- Lint and format ([fdfc89d](https://github.com/BayBreezy/nuxt-tour/commit/fdfc89d))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.37

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.36...v0.0.37)

### 🚀 Enhancements

- Add `backdrop` & transition styles to css ([1a56f3b](https://github.com/BayBreezy/nuxt-tour/commit/1a56f3b))
- Add `backdrop` prop to tour & tour steps. Also extracted the tour emit types ([85f0d13](https://github.com/BayBreezy/nuxt-tour/commit/85f0d13))
- Add `backdrop` functionality along with transition & update default values ([4c0c81e](https://github.com/BayBreezy/nuxt-tour/commit/4c0c81e))

### 📖 Documentation

- Fix twoslash error in docs ([1ede335](https://github.com/BayBreezy/nuxt-tour/commit/1ede335))
- Update examples ([0fe5e42](https://github.com/BayBreezy/nuxt-tour/commit/0fe5e42))
- Update the code snippets ([838029b](https://github.com/BayBreezy/nuxt-tour/commit/838029b))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.36

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.35...v0.0.36)

### 🏡 Chore

- **release:** V0.0.35 ([5193f44](https://github.com/BayBreezy/nuxt-tour/commit/5193f44))
- Bump deps ([2e9481b](https://github.com/BayBreezy/nuxt-tour/commit/2e9481b))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.35

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.34...v0.0.35)

### 🏡 Chore

- Bump deps ([091828e](https://github.com/BayBreezy/nuxt-tour/commit/091828e))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.34

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.33...v0.0.34)

### 🩹 Fixes

- Change how lodash merge is imported(for pnpm's sake) ([74adfd8](https://github.com/BayBreezy/nuxt-tour/commit/74adfd8))

### 🏡 Chore

- Bump deps ([4edd4b4](https://github.com/BayBreezy/nuxt-tour/commit/4edd4b4))
- Swap out lodash for lodash-es ([431b4ca](https://github.com/BayBreezy/nuxt-tour/commit/431b4ca))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.33

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.32...v0.0.33)

### 🏡 Chore

- **release:** V0.0.32 ([19fc9fd](https://github.com/BayBreezy/nuxt-tour/commit/19fc9fd))
- Move `@types/lodash` to being a dependency ([af7312e](https://github.com/BayBreezy/nuxt-tour/commit/af7312e))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.32

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.31...v0.0.32)

### 🏡 Chore

- Bump deps ([190eee6](https://github.com/BayBreezy/nuxt-tour/commit/190eee6))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.31

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.30...v0.0.31)

### 🏡 Chore

- **release:** V0.0.30 ([294e642](https://github.com/BayBreezy/nuxt-tour/commit/294e642))
- Bump deps ([6816556](https://github.com/BayBreezy/nuxt-tour/commit/6816556))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.30

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.29...v0.0.30)

### 🏡 Chore

- Bump deps ([86611fd](https://github.com/BayBreezy/nuxt-tour/commit/86611fd))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.29

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.28...v0.0.29)

### 🩹 Fixes

- Replace defu with lodash `merge`. Allows user config to get merged with defaults properly. closes Custom popperConfig properties are being overriden by defaults. #120 ([#120](https://github.com/BayBreezy/nuxt-tour/issues/120))

### 🏡 Chore

- Bump deps ([46959e8](https://github.com/BayBreezy/nuxt-tour/commit/46959e8))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.28

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.27...v0.0.28)

### 📖 Documentation

- Update u-thing config ([9cbe4c1](https://github.com/BayBreezy/nuxt-tour/commit/9cbe4c1))

### 🏡 Chore

- Bump deps ([2a42f43](https://github.com/BayBreezy/nuxt-tour/commit/2a42f43))

### 🤖 CI

- Update dependabot config ([784f38b](https://github.com/BayBreezy/nuxt-tour/commit/784f38b))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.27

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.26...v0.0.27)

### 🏡 Chore

- **release:** V0.0.26 ([c7b85d1](https://github.com/BayBreezy/nuxt-tour/commit/c7b85d1))
- Update deps ([8feab55](https://github.com/BayBreezy/nuxt-tour/commit/8feab55))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.26

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.25...v0.0.26)

### 🏡 Chore

- Bump deps ([5c25367](https://github.com/BayBreezy/nuxt-tour/commit/5c25367))
- **deps-dev:** Bump @nuxt/icon from 1.5.8 to 1.6.0 in /playground ([90ee092](https://github.com/BayBreezy/nuxt-tour/commit/90ee092))
- **deps-dev:** Bump vitest from 2.1.3 to 2.1.4 ([174abca](https://github.com/BayBreezy/nuxt-tour/commit/174abca))
- **deps-dev:** Bump @nuxt/eslint-config from 0.6.0 to 0.6.1 ([7e64eac](https://github.com/BayBreezy/nuxt-tour/commit/7e64eac))
- Bump deps ([b19b8e6](https://github.com/BayBreezy/nuxt-tour/commit/b19b8e6))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.25

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.24...v0.0.25)

### 🩹 Fixes

- **sass:** Update sass to 1.8 and fix breaking changes ([543c5a7](https://github.com/BayBreezy/nuxt-tour/commit/543c5a7))

### 🏡 Chore

- **release:** V0.0.24 ([957868f](https://github.com/BayBreezy/nuxt-tour/commit/957868f))
- Bump deps ([b919521](https://github.com/BayBreezy/nuxt-tour/commit/b919521))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.24

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.23...v0.0.24)

### 🏡 Chore

- **release:** V0.0.23 ([407386e](https://github.com/BayBreezy/nuxt-tour/commit/407386e))
- Bump deps ([7d51358](https://github.com/BayBreezy/nuxt-tour/commit/7d51358))
- Bump deps ([7b9f877](https://github.com/BayBreezy/nuxt-tour/commit/7b9f877))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.23

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.22...v0.0.23)

### 🏡 Chore

- Bump deps ([d66256c](https://github.com/BayBreezy/nuxt-tour/commit/d66256c))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.22

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.21...v0.0.22)

### 🏡 Chore

- Bump deps ([b11eab8](https://github.com/BayBreezy/nuxt-tour/commit/b11eab8))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.21

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.20...v0.0.21)

### 🏡 Chore

- **release:** V0.0.20 ([91725e0](https://github.com/BayBreezy/nuxt-tour/commit/91725e0))
- Bump deps ([29d8176](https://github.com/BayBreezy/nuxt-tour/commit/29d8176))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.20

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.19...v0.0.20)

### 🏡 Chore

- Bump deps ([a65b2a2](https://github.com/BayBreezy/nuxt-tour/commit/a65b2a2))
- Add license to root of product ([261b678](https://github.com/BayBreezy/nuxt-tour/commit/261b678))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.19

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.18...v0.0.19)

### 🏡 Chore

- Bump deps ([852191d](https://github.com/BayBreezy/nuxt-tour/commit/852191d))
- Bump deps ([e65322a](https://github.com/BayBreezy/nuxt-tour/commit/e65322a))

### ❤️ Contributors

- Behon Baker

## v0.0.18

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.17...v0.0.18)

### 🏡 Chore

- Bump deps ([43dba2f](https://github.com/BayBreezy/nuxt-tour/commit/43dba2f))
- Bump deps ([a9b0fa1](https://github.com/BayBreezy/nuxt-tour/commit/a9b0fa1))

### 🎨 Styles

- Lint tour component ([39d2e1c](https://github.com/BayBreezy/nuxt-tour/commit/39d2e1c))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.17

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.16...v0.0.17)

### 🩹 Fixes

- Bump deps and make icon module a dependency instead of a devDep. Closes Cannot find module '@nuxt/icon' #44 ([#44](https://github.com/BayBreezy/nuxt-tour/issues/44))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.16

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.15...v0.0.16)

### 🏡 Chore

- Bump deps ([0ae6cf2](https://github.com/BayBreezy/nuxt-tour/commit/0ae6cf2))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.15

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.14...v0.0.15)

### 🏡 Chore

- Bump deps ([ea4916a](https://github.com/BayBreezy/nuxt-tour/commit/ea4916a))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.14

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.13...v0.0.14)

### 📖 Documentation

- **readme:** Remove iconPrefix from readme ([9083a8c](https://github.com/BayBreezy/nuxt-tour/commit/9083a8c))
- **config:** Change icon package, update tw config & transpile deps ([416a712](https://github.com/BayBreezy/nuxt-tour/commit/416a712))
- **component:** Update sonner component ([e1aa316](https://github.com/BayBreezy/nuxt-tour/commit/e1aa316))
- Remove iconPrefix from getting started page ([06d12a0](https://github.com/BayBreezy/nuxt-tour/commit/06d12a0))

### 🏡 Chore

- **module:** Removed the `iconPrefix` option & change the icon module that is used ([8c8f932](https://github.com/BayBreezy/nuxt-tour/commit/8c8f932))
- Bump deps ([7a29d86](https://github.com/BayBreezy/nuxt-tour/commit/7a29d86))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.13

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.12...v0.0.13)

### 🏡 Chore

- Update deps ([68db5a8](https://github.com/BayBreezy/nuxt-tour/commit/68db5a8))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.12

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.11...v0.0.12)

### 🏡 Chore

- Bump deps ([b1f2960](https://github.com/BayBreezy/nuxt-tour/commit/b1f2960))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.11

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.10...v0.0.11)

## v0.0.10

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.9...v0.0.10)

### 📖 Documentation

- **github link:** Added a link to the github repo in the navigation docs ([cc2f465](https://github.com/BayBreezy/nuxt-tour/commit/cc2f465))

### 🏡 Chore

- **release:** V0.0.9 ([2ea13ec](https://github.com/BayBreezy/nuxt-tour/commit/2ea13ec))
- Clean install of packages for docs ([614d7b7](https://github.com/BayBreezy/nuxt-tour/commit/614d7b7))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))
- BayBreezy <behon.baker@yahoo.com>

## v0.0.9

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.8...v0.0.9)

### 🏡 Chore

- Bump deps ([5d07ab7](https://github.com/BayBreezy/nuxt-tour/commit/5d07ab7))

### ❤️ Contributors

- BayBreezy <behon.baker@yahoo.com>

## v0.0.8

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.7...v0.0.8)

### 🏡 Chore

- Update deps ([11101ce](https://github.com/BayBreezy/nuxt-tour/commit/11101ce))
- Update docs deps ([ce5cf49](https://github.com/BayBreezy/nuxt-tour/commit/ce5cf49))

### 🎨 Styles

- **lint:** Use `@ts-expect-error` instead of `@ts-ignore` ([994ffbf](https://github.com/BayBreezy/nuxt-tour/commit/994ffbf))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>

## v0.0.7

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.6...v0.0.7)

### 🏡 Chore

- **dev deps:** Bump dev dep ([fba0d0c](https://github.com/BayBreezy/nuxt-tour/commit/fba0d0c))
- Update deps ([c99cac9](https://github.com/BayBreezy/nuxt-tour/commit/c99cac9))
- Update eslint config ([3bf676a](https://github.com/BayBreezy/nuxt-tour/commit/3bf676a))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>

## v0.0.6

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.5...v0.0.6)

### 📖 Documentation

- Install latest module version ([6b66464](https://github.com/BayBreezy/nuxt-tour/commit/6b66464))
- Update deps ([7de30bc](https://github.com/BayBreezy/nuxt-tour/commit/7de30bc))

### 🏡 Chore

- Update deps ([0e00c03](https://github.com/BayBreezy/nuxt-tour/commit/0e00c03))
- Bump deps ([635ae90](https://github.com/BayBreezy/nuxt-tour/commit/635ae90))
- Bump deps ([edf4ce6](https://github.com/BayBreezy/nuxt-tour/commit/edf4ce6))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>
- BayBreezy <behon.baker@yahoo.com>

## v0.0.5

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.4...v0.0.5)

### 🏡 Chore

- **tour:** Perform jump before updating the popper instance ([b654165](https://github.com/BayBreezy/nuxt-tour/commit/b654165))

### ❤️ Contributors

- BayBreezy <behon.baker@yahoo.com>

## v0.0.4

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.3...v0.0.4)

### 📖 Documentation

- Installed newer version of the module ([142c911](https://github.com/BayBreezy/nuxt-tour/commit/142c911))
- Update deps ([9f9fc23](https://github.com/BayBreezy/nuxt-tour/commit/9f9fc23))

### 🏡 Chore

- Bumps deps ([8ddc34a](https://github.com/BayBreezy/nuxt-tour/commit/8ddc34a))

### ❤️ Contributors

- BayBreezy <behon.baker@yahoo.com>
- Behon Baker <behon.baker@yahoo.com>

## v0.0.3

[compare changes](https://github.com/BayBreezy/nuxt-tour/compare/v0.0.2...v0.0.3)

### 🚀 Enhancements

- Add autostart example ([dd8456f](https://github.com/BayBreezy/nuxt-tour/commit/dd8456f))

### 📖 Documentation

- **cover:** Update docs and readme ([052743e](https://github.com/BayBreezy/nuxt-tour/commit/052743e))
- Add icon option to module interface ([3e855dd](https://github.com/BayBreezy/nuxt-tour/commit/3e855dd))
- Add the code example ([c9f2e68](https://github.com/BayBreezy/nuxt-tour/commit/c9f2e68))
- Add highlight example ([2d89f7f](https://github.com/BayBreezy/nuxt-tour/commit/2d89f7f))

### 🏡 Chore

- Update test and fix package ([94a0b55](https://github.com/BayBreezy/nuxt-tour/commit/94a0b55))
- Update docs with css ([25c9c04](https://github.com/BayBreezy/nuxt-tour/commit/25c9c04))
- Add jump types for twoslash in production ([261c4f1](https://github.com/BayBreezy/nuxt-tour/commit/261c4f1))
- Update responsiveness in default layout and navbar ([a3be6c7](https://github.com/BayBreezy/nuxt-tour/commit/a3be6c7))
- Install vue & vue-router ([2e804d8](https://github.com/BayBreezy/nuxt-tour/commit/2e804d8))
- Show nested navigation links ([08d0c19](https://github.com/BayBreezy/nuxt-tour/commit/08d0c19))
- Render title, body and subtext in v-html attribute ([5afa227](https://github.com/BayBreezy/nuxt-tour/commit/5afa227))
- Add callback example ([2d16ef4](https://github.com/BayBreezy/nuxt-tour/commit/2d16ef4))
- Add nuxt-icon-tw module for displaying icons ([dd1ba67](https://github.com/BayBreezy/nuxt-tour/commit/dd1ba67))
- Install nuxt-icon-tw ([a39f620](https://github.com/BayBreezy/nuxt-tour/commit/a39f620))
- Remove classes from from button props ([3bc8f45](https://github.com/BayBreezy/nuxt-tour/commit/3bc8f45))
- Update the gap between the button and icon ([84b772f](https://github.com/BayBreezy/nuxt-tour/commit/84b772f))
- Change the icon props name ([08fc5d9](https://github.com/BayBreezy/nuxt-tour/commit/08fc5d9))
- Give finish button its own slot and display icons ([d539c88](https://github.com/BayBreezy/nuxt-tour/commit/d539c88))
- Display button icons in Tour component. Add default icon styles ([b59d3de](https://github.com/BayBreezy/nuxt-tour/commit/b59d3de))
- Add white-space set to nowrap for buttons in scss file ([175a114](https://github.com/BayBreezy/nuxt-tour/commit/175a114))
- Add custom button example ([fc6390a](https://github.com/BayBreezy/nuxt-tour/commit/fc6390a))
- Comment out local module path ([6b85c9d](https://github.com/BayBreezy/nuxt-tour/commit/6b85c9d))

### 🎨 Styles

- **lint:** Run lint fix ([a8272cc](https://github.com/BayBreezy/nuxt-tour/commit/a8272cc))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>
- BayBreezy <behon.baker@yahoo.com>

## v0.0.2

### 📖 Documentation

- **readme:** Update readme ([f19f966](https://github.com/your-org/nuxt-tour/commit/f19f966))
- Start docs ([f218485](https://github.com/your-org/nuxt-tour/commit/f218485))

### 🏡 Chore

- **module:** Add check for prefix before registering component ([e58535e](https://github.com/your-org/nuxt-tour/commit/e58535e))
- Update package description ([da90649](https://github.com/your-org/nuxt-tour/commit/da90649))
- Update docs ([de5180f](https://github.com/your-org/nuxt-tour/commit/de5180f))

### 🎨 Styles

- **lint:** Run lint fix ([61558b8](https://github.com/your-org/nuxt-tour/commit/61558b8))

### ❤️ Contributors

- BayBreezy <behon.baker@yahoo.com>
