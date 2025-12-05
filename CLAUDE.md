# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Angular v10 application with PrimeNG UI library (v11.4.5) for building a file management and date filtering interface.

## Node.js Version Management

**Critical**: This project requires Node.js v16.20.2 (specified in `.nvmrc`). Angular v10 is incompatible with newer Node versions.

```bash
# Switch to project Node version
nvm use

# If not installed
nvm install 16.20.2
```

## Development Commands

```bash
# Start development server (http://localhost:4200)
npm start
# or
ng serve

# Build for production
ng build --prod

# Run tests
ng test

# Run linter
ng lint

# Run e2e tests
ng e2e

# Generate component
ng generate component component-name
```

## Package Management

**Important**: When installing npm packages, use `--legacy-peer-deps` flag to avoid peer dependency conflicts with Angular v10 and npm v8:

```bash
npm install <package> --save --legacy-peer-deps
```

## Application Architecture

### Routing Structure

The app uses Angular Router with a persistent navigation bar and two main routes:

- **Default route** (`/`) → redirects to `/date-filter`
- **`/date-filter`** → Date filtering interface with `DateRangeFilterComponent`
- **`/folder-structure`** → File browsing interface with `FileBrowserComponent`

Routes are defined in `src/app/app-routing.module.ts`.

### Layout Pattern

The application follows a shell layout pattern:

```
AppComponent (root)
├── NavbarComponent (persistent top navigation)
└── <router-outlet> (page content)
    ├── DateFilterComponent (wraps DateRangeFilterComponent)
    └── FolderStructureComponent (wraps FileBrowserComponent)
```

The navbar is always visible at the top, with routed page components displayed below it.

### Component Structure

**Page Components** (routed):
- `DateFilterComponent`: Container page for date filtering functionality
- `FolderStructureComponent`: Container page for file browsing functionality

**Feature Components** (embedded):
- `DateRangeFilterComponent`: Date range selection UI
- `FileBrowserComponent`: File/folder browsing interface

**Layout Components**:
- `NavbarComponent`: Top navigation with route links

### PrimeNG Integration

PrimeNG styles are globally configured in `angular.json`:

```json
"styles": [
  "node_modules/primeng/resources/themes/saga-blue/theme.css",
  "node_modules/primeng/resources/primeng.min.css",
  "node_modules/primeicons/primeicons.css",
  "src/styles.scss"
]
```

When using PrimeNG components:
1. Import the module in `app.module.ts` (e.g., `import { ButtonModule } from 'primeng/button'`)
2. Add to `imports` array in `@NgModule`
3. Use in component templates (e.g., `<p-button>`)

Current PrimeNG modules in use: `ButtonModule`, `CardModule`

### Styling

- **SCSS** is the stylesheet format (configured globally)
- **Theme**: Dark theme with `#1a1a1a` background for Date Filter page, `#f9fafb` for Folder Structure page
- **Navbar**: Dark theme `#2a2a2a` background
- Page containers use `calc(100vh - 60px)` to account for navbar height

### Development Notes

- Angular v10 uses Ivy rendering engine (AOT compilation enabled)
- Component selector prefix: `app-`
- TypeScript ~4.0.2
- TSLint is used (deprecated, but configured for this project)
