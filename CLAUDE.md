# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + Vite single-page application serving legal documentation pages for the "Unbroken" app (a habit & streak tracker). The app provides three main pages: Privacy Policy, Terms of Use, and Subscription Information.

## Development Commands

```bash
# Start development server with hot module replacement
npm run dev

# Build for production (outputs to dist/)
npm run build

# Lint all JavaScript/JSX files
npm run lint

# Preview production build locally
npm run preview
```

## Architecture

### Application Structure
- **`src/main.jsx`**: Entry point, wraps App in BrowserRouter for client-side routing
- **`src/App.jsx`**: Root component that renders AppRoutes
- **`src/routes/AppRoutes.jsx`**: Route configuration using react-router-dom
  - Base URL (`/`) redirects to `/unbroken/privacy`
  - Unknown routes (`*`) also redirect to `/unbroken/privacy`

### Pages
All page components are in `src/pages/` and share a common CSS file (`src/pages/style.css`):
- **`Privacy.jsx`**: Privacy policy page
- **`Terms.jsx`**: Terms of use page
- **`Subscription.jsx`**: Subscription/pricing information page

Each page component:
- Uses the same layout structure with header, hero section, content sections, and footer
- Applies a page-specific class (`.privacy`, `.terms`, `.subscription`) for theming
- Imports the shared `style.css` which uses CSS custom properties for per-page accent colors

### Static HTML Files
The `src/htmls/` directory contains pre-rendered HTML versions of each page in multiple languages:
- **Languages**: English (`en`), Arabic (`ar`), Bengali (`bn`), Simplified Chinese (`zh-cn`), Traditional Chinese (`zh-tw`)
- **Files**: `privacy-{lang}.html`, `terms-{lang}.html`, `subscription-{lang}.html`

These appear to be static exports or alternative delivery formats for the same content.

### Styling Approach
The shared `style.css` uses:
- CSS custom properties (`--accent`, `--accent-dim`, `--accent-rgb`) defined per-page via class selectors
- Dark theme with dark backgrounds and light text
- Google Fonts: Playfair Display (headings) and DM Sans (body)
- Sticky header with backdrop blur
- Ambient glow effect using fixed radial gradient

## Dependencies
- **React 19**: Latest React version
- **react-router-dom**: Client-side routing (v7)
- **Vite**: Build tool with React plugin
- **ESLint**: Flat config with react-hooks and react-refresh plugins
