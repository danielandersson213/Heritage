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

**Routing**: Wouter for lightweight client-side routing, handling navigation between:
- Villages (list view and individual village detail pages with tabbed sections for Buildings, Businesses, and People)
- Cinema (comprehensive page with movie showings by year, programs, statistics, photos/news, and history/memories)
- News Articles (magazine clippings organized by scrapbook with search and category filtering)
- People (genealogical register with individual detail pages showing family trees, marriages, and life events timelines)
- Schools, Confirmands, Emigrated records, Nicknames, Resources (general item-based pages)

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
- `/api/villages` - Village CRUD operations (67 villages)
- `/api/villages/:id` - Individual village with related buildings, businesses, and residents
- `/api/villages/:id/buildings` - Buildings for specific village
- `/api/villages/:id/businesses` - Businesses for specific village
- `/api/villages/:id/residents` - Residents (people) for specific village
- `/api/cinema/years` - Available years of cinema showings
- `/api/cinema/showings/:year` - Movie showings for specific year from CSV
- `/api/cinema/info` - Cinema history, memories, programs, photos from JSON
- `/api/cinema/statistics` - Calculated statistics across all cinema data
- `/api/newsarticles` - News articles organized by scrapbook from JSON
- `/api/people` - People register with optional search parameter
- `/api/people/:id` - Individual person with enriched family relationships
- `/api/items` - General historical items with category filtering
- `/api/search` - Cross-category search functionality

**Request/Response Flow**:
1. JSON body parsing with raw body preservation for webhooks
2. Request logging middleware capturing method, path, status, duration, and response preview
3. Zod schema validation for all incoming data
4. Type-safe responses using shared TypeScript types

**Error Handling**: Centralized error responses with appropriate HTTP status codes (400 for validation errors, 404 for not found, 500 for server errors).

**Development Setup**: Vite middleware integration for HMR during development, with custom error overlay and development banners via Replit plugins.

### Data Storage

**Hybrid Storage Strategy**: The application uses both in-memory storage (MemStorage) and file-based storage depending on the data type:

**Villages Data** (MemStorage):
- 67 villages with nested hierarchical data
- Schema-based validation using Drizzle ORM types
- In-memory storage for fast access and development
- Schema includes:
  - `villages`: Core village information (name, description, history, demographics)
  - `villageBuildings`: Historical buildings linked to villages
  - `villageBusinesses`: Historical businesses linked to villages  
  - `villageResidents`: Historical residents (people/nicknames) linked to villages

**Cinema Data** (File-based):
- CSV files for movie showings organized by year (data/cinema/showings/)
  - Format: date, weekday, time, title, visitors, poster
  - Years 1953-1995 with historical screening data
- JSON file for supplementary cinema data (data/cinema/cinema-info.json)
  - History: Cinema establishment, closure, ownership details
  - Memories: Personal recollections from community members
  - Programs: Monthly movie schedules historically distributed
  - Photos: Historical photographs with descriptions
  - News Articles: Press coverage of the cinema

**News Articles Data** (File-based):
- JSON file organizing articles by scrapbook (data/newsarticles/articles-by-book.json)
  - Books: Collection metadata (title, description, year range)
  - Articles: Title, category, keywords, date, source magazine
  - Designed for thousands of articles across ~100 scrapbooks
  - All scrapbooks collapsed by default for performance

**People Data** (File-based):
- JSON file with comprehensive genealogical records (data/people/people.json)
  - Basic info: name, birth name (maiden), birth/death dates and places, occupation, biography, photo
  - Family relationships: parents (father/mother IDs), siblings (array of IDs)
  - Marriages: multiple marriages supported, each with spouse, marriage/end dates, children, notes
  - Designed for thousands of people with multi-generational family trees
  - Backend enriches data with full related person objects for easy navigation

**CSV Parsing**: Uses `csv-parse` library for efficient parsing of CSV files into JavaScript objects.

**Type Safety**: Shared schema definitions between client and server using `drizzle-zod` for automatic Zod schema generation from Drizzle tables.

**API Integration**: Backend routes read directly from CSV/JSON files and calculate statistics on-the-fly:
- `/api/cinema/years` - Lists available years from CSV filenames
- `/api/cinema/showings/:year` - Parses and returns specific year's data
- `/api/cinema/info` - Returns all supplementary data from JSON
- `/api/cinema/statistics` - Aggregates data across all CSV files for visitor trends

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

**File-Based Data for Historical Records**: Cinema data uses CSV files for tabular data (movie showings) and JSON for complex structured data (history, memories, programs), allowing easy data updates without database migrations.

**Success Indicators**: Cinema page implements visual success/failure indicators based on visitor counts (>75 = successful/green, <10 = failure/red, moderate otherwise).

**Dynamic Statistics**: Statistics are calculated on-the-fly from CSV data, including visitors by year/month, most/least visited movies, and most frequently shown films.

**Heritage-First Design**: Design guidelines emphasize dignified presentation of historical content with careful typography, spacing, and visual hierarchy choices inspired by museum and archive websites.

## Key Features

### Villages Section
- 67 individual villages with hierarchical data structure
- Each village contains:
  - Buildings (with type, year built, address, status, history)
  - Businesses (with type, owner, years active, location, history)
  - People/Residents (with nicknames, occupation, years resident, biography)
- Search and filtering capabilities
- Tabbed interface for organized content presentation

### Cinema Section  
- Movie showings from 1953-1995 organized by year
- Success/failure indicators based on attendance
- Programs section showing historical monthly movie schedules
- Comprehensive statistics:
  - Visitors by year and month
  - Most/least visited movies
  - Most frequently shown films
  - Total showings and visitors with averages
- Historical photos and news articles
- Cinema history and personal memories from community members
- All data stored in CSV (showings) and JSON (metadata) files

### News Articles Section
- Magazine and newspaper clippings organized by scrapbook/book
- Collapsible accordion interface for ~100 scrapbooks (all collapsed by default)
- Each article includes:
  - Title, category, publication date, source magazine
  - Keywords for enhanced searchability
- Search functionality across titles, keywords, and magazines
- Category filtering with visual badges
- Designed to handle thousands of articles efficiently

### People Register
- Comprehensive genealogical database with thousands of individuals
- Search by name, birth name (maiden name), or occupation
- Individual detail pages featuring:
  - Biography and life overview
  - Birth and death information with dates and locations
  - Photo display (when available)
  - Parents and siblings with clickable links
  - Multiple marriages support:
    - Spouse details, marriage dates and locations
    - Children from each marriage
    - Marriage end information (divorce, death)
    - Personal notes about relationships
  - Life Events Timeline:
    - Chronological view of major life events
    - Events include: birth, parent/sibling births, marriages, child births, death
    - Each event shows year, person's age at the time, and description
    - Visual icons for different event types
- Family tree navigation through clickable relationships
- All data stored in JSON file format