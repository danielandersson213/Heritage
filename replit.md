# Historical Society Website

## Overview

A full-stack web application for a historical society to preserve and showcase community heritage through digital archives. The application features villages, buildings, businesses, residents, cinema history, school records, emigration records, confirmands, nicknames, and various historical items. Built with a modern React frontend using shadcn/ui components and an Express backend with PostgreSQL database support via Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript running on Vite for fast development and optimized production builds.

**UI Component System**: shadcn/ui library built on Radix UI primitives, providing accessible, customizable components with a heritage-modern design aesthetic. The design system emphasizes:
- Dignified presentation for historical content
- Clean typography using Playfair Display (headlines), Source Serif Pro (subheadings), and Inter (body text)
- Responsive layouts with Tailwind CSS utility classes
- Theme support (light/dark mode) via context-based theming

**Routing**: Wouter for lightweight client-side routing, handling navigation between villages, cinema, schools, confirmands, emigrated records, nicknames, and resources.

**State Management**: TanStack Query (React Query) for server state management, providing caching, background updates, and optimistic UI updates. No global client state management beyond query cache.

**Form Handling**: React Hook Form with Zod validation for type-safe form inputs and validation.

**Styling Strategy**: 
- Tailwind CSS for utility-first styling
- Custom CSS variables for theme colors in HSL format
- Responsive design with mobile-first breakpoints
- Elevation utilities (hover-elevate, active-elevate-2) for interactive feedback

### Backend Architecture

**Server Framework**: Express.js with TypeScript, serving both API endpoints and static frontend assets.

**API Design**: RESTful API with resource-based endpoints:
- `/api/villages` - Village CRUD operations
- `/api/villages/:id` - Individual village with related buildings, businesses, and residents
- `/api/items` - General historical items (cinema, firefighters, etc.) with category filtering
- `/api/search` - Cross-category search functionality

**Request/Response Flow**:
1. JSON body parsing with raw body preservation for webhooks
2. Request logging middleware capturing method, path, status, duration, and response preview
3. Zod schema validation for all incoming data
4. Type-safe responses using shared TypeScript types

**Error Handling**: Centralized error responses with appropriate HTTP status codes (400 for validation errors, 404 for not found, 500 for server errors).

**Development Setup**: Vite middleware integration for HMR during development, with custom error overlay and development banners via Replit plugins.

### Data Storage

**Database**: PostgreSQL via Neon serverless driver for connection pooling and edge compatibility.

**ORM**: Drizzle ORM chosen for:
- Type-safe database queries
- Zero runtime overhead
- SQL-like query syntax
- Excellent TypeScript integration
- Lightweight compared to alternatives

**Schema Design**:
- `villages` table: Core village information (name, description, history, demographics)
- `village_buildings` table: Historical buildings linked to villages
- `village_businesses` table: Historical businesses linked to villages  
- `village_residents` table: Historical residents linked to villages
- `items` table: General historical items with category field for polymorphic content (cinema, firefighters, schools, etc.)

**Type Safety**: Shared schema definitions between client and server using `drizzle-zod` for automatic Zod schema generation from Drizzle tables.

**Migration Strategy**: Drizzle Kit for schema migrations, with migrations stored in `/migrations` directory.

### Authentication & Authorization

Currently not implemented - the application appears to be public-facing with no user authentication. All content is openly accessible.

### File Storage

**Static Assets**: Images stored in `/attached_assets/generated_images/` directory with descriptive filenames. No cloud storage integration - assets served directly from filesystem.

**Asset References**: Image URLs stored as text fields in database, referencing local file paths.

## External Dependencies

### Third-Party UI Libraries

- **Radix UI**: Headless UI components (@radix-ui/react-*) for accessible primitives (dialogs, dropdowns, navigation, etc.)
- **Lucide React**: Icon library for consistent iconography
- **cmdk**: Command palette component for search functionality
- **class-variance-authority**: Utility for managing component variants
- **tailwind-merge & clsx**: Utility functions for conditional CSS class composition

### Development Tools

- **Vite**: Build tool and development server with React plugin
- **TypeScript**: Type safety across entire codebase
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS & Autoprefixer**: CSS processing pipeline

### Database & Data

- **@neondatabase/serverless**: PostgreSQL driver for Neon serverless database
- **Drizzle ORM**: Type-safe SQL query builder
- **Drizzle Kit**: Migration and schema management tool
- **csv-parse**: CSV parsing for data import (likely for historical records)
- **date-fns**: Date manipulation and formatting

### API & State

- **TanStack Query**: Server state management and caching
- **Wouter**: Lightweight routing library
- **Zod**: Runtime type validation
- **React Hook Form**: Form state management

### Replit Integration

- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Code mapping for Replit
- **@replit/vite-plugin-dev-banner**: Development environment indicator

### Session Management

- **connect-pg-simple**: PostgreSQL session store (imported but session middleware not visible in provided code - may be planned feature)

### Notable Architectural Decisions

**Monorepo Structure**: Client, server, and shared code in single repository with path aliases (@/, @shared/, @assets/) for clean imports.

**Type Sharing**: Database schema types exported from shared directory, consumed by both client and server for end-to-end type safety.

**In-Memory Storage Fallback**: `MemStorage` class provides in-memory data storage option alongside database storage, useful for development and testing.

**Heritage-First Design**: Design guidelines emphasize dignified presentation of historical content with careful typography, spacing, and visual hierarchy choices inspired by museum and archive websites.