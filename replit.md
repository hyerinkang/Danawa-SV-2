# Danawa Car Sales Surge Radar

## Overview

A dashboard application that tracks and displays "surge" models from Danawa's Korean automotive sales data. The app analyzes month-over-month sales changes for domestic and imported vehicles, calculating surge scores based on sales volume increases, percentage growth, and rank changes. Users can filter results by minimum sales threshold and exclude new entries, with data presented in a card-based interface showing key metrics like sales figures, growth percentages, and rank movements.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints under `/api/*`
- **Development**: tsx for TypeScript execution, Vite middleware for HMR

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: `shared/schema.ts` - contains Zod schemas for validation
- **Current Storage**: In-memory storage with sample data (MemStorage class)
- **Database Ready**: Drizzle config present, expects `DATABASE_URL` environment variable

### Key Design Decisions

1. **Shared Schema Pattern**: Zod schemas in `shared/` directory are used for both frontend validation and API contracts, ensuring type safety across the stack.

2. **Monorepo Structure**: Client code in `client/`, server in `server/`, shared types in `shared/`. Path aliases configured in both Vite and TypeScript.

3. **Surge Score Calculation**: Models are scored using a weighted formula combining absolute sales increase, percentage growth, and rank improvement. Filters exclude low-volume models and optionally new entries.

4. **Theme System**: CSS variables defined in `client/src/index.css` with light/dark mode toggle, stored in localStorage.

## External Dependencies

### Database
- **PostgreSQL**: Expected via `DATABASE_URL` environment variable
- **Drizzle Kit**: For schema migrations (`npm run db:push`)
- **connect-pg-simple**: Session storage (configured but may not be active)

### Third-Party Services
- **Danawa Auto**: Data source for car sales (scraped/API - see `attached_assets/replit_template_danawaSV_1768527409242.txt` for URL patterns)
  - Domestic: `https://auto.danawa.com/auto/?Month=YYYY-MM-00&Nation=domestic&Tab=Model&Work=record`
  - Import: `https://auto.danawa.com/auto/?Month=YYYY-MM-00&Nation=export&Tab=Model&Work=record`

### Key NPM Packages
- **UI**: Full shadcn/ui component set (Radix UI primitives)
- **Forms**: react-hook-form with zod resolvers
- **Data Fetching**: @tanstack/react-query
- **Date Handling**: date-fns
- **Charts**: recharts (via shadcn chart component)

### Build & Development
- **Vite**: Frontend bundling with React plugin
- **esbuild**: Server bundling for production
- **Replit Plugins**: Runtime error overlay, cartographer, dev banner

## Netlify Deployment

### Configuration Files
- **netlify.toml**: Build configuration for Netlify
  - Build command: `npm run build`
  - Publish directory: `dist/public`
  - Functions directory: `netlify/functions`

### Netlify Functions
- **netlify/functions/radar.ts**: Serverless function for the `/api/radar` endpoint
  - Handles domestic and export car sales data
  - Returns sample data with surge scores

### Deployment Steps
1. Connect your GitHub repository to Netlify
2. Netlify will auto-detect the `netlify.toml` configuration
3. Build settings are already configured:
   - Build command: `npm run build`
   - Publish directory: `dist/public`
4. Functions will be automatically deployed from `netlify/functions`

### API Redirects
- `/api/*` requests are redirected to `/.netlify/functions/:splat`
- SPA routing is handled with fallback to `/index.html`