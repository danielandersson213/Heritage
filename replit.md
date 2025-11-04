# Historical Society Website

## Overview

A full-stack web application for a historical society to preserve and showcase community heritage through digital archives. The application features villages, buildings, businesses, residents, cinema history, annual booklets, school records, news articles, people register, emigration records, confirmands, nicknames, firefighters history, historical items collection, and various other archives. It aims to provide a modern, accessible platform for exploring local history, built with a React frontend and an Express backend with PostgreSQL database support via Drizzle ORM. The project's ambition is to create a comprehensive digital archive that makes local history engaging and easily navigable for the community and researchers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript on Vite.
**UI Component System**: shadcn/ui (Radix UI) for accessible, customizable components, emphasizing a heritage-modern design with specific typography (Playfair Display, Source Serif Pro, Inter) and responsive layouts using Tailwind CSS. Supports light/dark mode with tabs for organizing complex data.
**Routing**: Wouter for client-side navigation across various historical categories (Villages, Cinema, News Articles, Booklets, People, Schools, Firefighters, Emigrated, Historical Items, etc.).
**State Management**: TanStack Query for server state caching and updates; minimal client-side state.
**Form Handling**: React Hook Form with Zod for type-safe forms and validation.
**Styling Strategy**: Tailwind CSS for utility-first styling, custom CSS variables for theming, and responsive design with elevation utilities for interactivity.

### Backend Architecture

**Server Framework**: Express.js with TypeScript, serving both API and static assets.
**API Design**: RESTful API with resource-based endpoints for villages, cinema data, news articles, booklets, schools, people, firefighters, emigrated, historical items collection, and cross-category search.
**Request/Response Flow**: JSON body parsing, request logging, Zod schema validation, and type-safe responses.
**Error Handling**: Centralized error handling with appropriate HTTP status codes.

### Data Storage

**Hybrid Storage Strategy**: Combines in-memory and file-based storage.
**Villages Data**: Stored in-memory (MemStorage) using Drizzle ORM schema for 67 villages and their nested buildings, businesses, and residents.
**Cinema Data**: CSV files (showings by year) and JSON (history, memories, programs, photos).
**News Articles Data**: JSON file organized by scrapbooks, designed for thousands of articles.
**Booklets Data**: JSON file for annual historical review booklets (2019-2024), each containing articles with author, keywords, page information, summaries, and vintage-style cover images.
**People Data**: JSON file for comprehensive genealogical records, including family relationships and marriages.
**Schools Data**: JSON file for 8 historical schools, including enriched teacher details.
**Firefighters Data**: JSON file containing historical records (1912-1957), incident reports (1958-2003 with multiple per year and date ranges), materials/equipment inventory from 2003, fleet vehicles with specifications, and historical photographs.
**Emigrated Data**: JSON file with 45 emigration records spanning 1852-1955, including emigration year, personal information (name, birth year, age), occupation, origin village, and destination notes documenting community members who emigrated primarily to America.
**Historical Items Data**: JSON file with comprehensive artifact catalog including 12+ items across multiple categories (Lamps, Kitchen Utensils, Textiles, Furniture, Photographs, Tools, Ceramics, Clothing, Art, Books). Each item includes detailed fields: catalog ID, classification, period, condition, description, materials, dimensions, maker/origin, provenance (previous owner, acquisition details, donor), cultural significance, use history, and collection management information (display status, location, cataloger). Designed as mockup structure expandable to thousands of items.
**CSV Parsing**: Uses `csv-parse` for efficient data processing.
**Type Safety**: Shared schema definitions via `drizzle-zod` for end-to-end type safety.

### Authentication & Authorization

Not implemented; the application is public-facing.

### File Storage

**Static Assets**: Images stored locally in `/attached_assets/generated_images/` and served directly.

## External Dependencies

### Third-Party UI Libraries

- **Radix UI**: Headless UI components.
- **Lucide React**: Icon library.
- **cmdk**: Command palette component.
- **class-variance-authority, tailwind-merge, clsx**: CSS utility functions.

### Database & Data

- **@neondatabase/serverless**: PostgreSQL driver.
- **Drizzle ORM**: Type-safe SQL query builder.
- **Drizzle Kit**: Migration and schema management.
- **csv-parse**: CSV parsing.
- **date-fns**: Date manipulation.

### API & State

- **TanStack Query**: Server state management.
- **Wouter**: Lightweight routing library.
- **Zod**: Runtime type validation.
- **React Hook Form**: Form state management.