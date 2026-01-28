# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

ครอบครัวโคจร (Kojorn Family Order) - A Thai-language family group purchasing management web app. Families use it to organize bulk orders for clothing, food, household items, and snacks, then track deliveries to each family member.

## Development Commands

```bash
# Development (choose one)
npm run dev           # Start Vite dev server at http://localhost:3000
docker-compose up     # Same, but containerized

# Production
npm run build         # Build to dist/
npm run preview       # Preview production build
```

No test runner or linter is currently configured.

## Architecture

**Stack:** React 18 + Vite + CSS Modules. No backend - all data persists in localStorage.

**State Management:** The App component (`src/App.jsx`) manages all application state using React hooks. Three main data collections:
- `campaigns` - Group purchasing rounds with category, deadline, and status
- `orders` - Individual orders linked to campaigns and members
- `familyMembers` - Family member profiles with name and emoji

**Data Persistence:** The `useStorage` hook (`src/hooks/useStorage.js`) wraps localStorage with automatic JSON serialization. Any state using this hook persists across page reloads.

**Two Views:**
1. Home view - Lists all campaigns as summary cards
2. Campaign detail view - Shows orders, delivery progress, and item summary for one campaign

**Component Pattern:** Each component has its own folder with `ComponentName.jsx`, `ComponentName.module.css`, and `index.js` for exports.

## Key Data Files

- `src/data/constants.js` - Category definitions (clothes/food/goods/snacks), emoji options, default family members
- `src/data/demo.js` - Demo campaigns and orders for testing

## Styling

- Thai font: Sarabun (loaded from Google Fonts)
- Color palette: Warm browns (#8B5A2B, #CD853F) on cream background (#FDF8F4)
- Category colors defined in `constants.js`
- Mobile-first, max-width 600px container
