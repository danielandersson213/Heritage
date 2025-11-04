# Historical Society Website Design Guidelines

## Design Approach

**Selected Approach**: Heritage-Modern Hybrid - Drawing inspiration from leading museum and archive websites (Library of Congress, British Museum, Smithsonian) combined with clean, accessible modern design principles. This approach respects historical content while ensuring contemporary usability.

**Core Principles**:
- Dignified presentation honoring historical significance
- Information clarity and accessibility
- Rich visual storytelling through archival imagery
- Intuitive navigation across diverse content types

## Typography System

**Primary Font Stack**:
- Headlines: Playfair Display (serif) - weights 600, 700
- Subheadings: Source Serif Pro - weight 600
- Body Text: Inter - weights 400, 500, 600
- Captions/Metadata: Inter - weight 400

**Type Scale**:
- Hero Titles: text-5xl md:text-6xl lg:text-7xl
- Section Headers: text-3xl md:text-4xl
- Card Titles: text-xl md:text-2xl
- Body: text-base md:text-lg
- Metadata/Captions: text-sm

## Layout System

**Spacing Primitives**: Use Tailwind units of 3, 4, 6, 8, 12, 16, 20
- Component padding: p-6 to p-8
- Section spacing: py-12 md:py-16 lg:py-20
- Card gaps: gap-6 md:gap-8
- Container max-width: max-w-7xl

**Grid Strategy**:
- Content archives: 2-3 column masonry grids (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Featured items: Asymmetric layouts mixing single and multi-column
- Detail pages: Single column max-w-4xl for readability

## Component Library

### Navigation
**Header**: Fixed/sticky top navigation with:
- Logo/society name (left)
- Primary navigation dropdown mega-menu organizing 15+ sections into logical categories (Villages & Places, Collections & Archives, People & Stories, Resources)
- Search icon (right)
- Warm background with subtle texture

**Category Organization**:
- Places: Villages, Graves, Languages
- Collections: Cinema, Firefighters, Items, Photographers
- Stories: News Articles, Short Stories, Transcripts, Booklets
- Community: People, School

### Homepage Elements

**Hero Section** (h-[70vh] to h-[85vh]):
- Large historical photograph as background (sepia-toned or period-appropriate)
- Centered overlay content with gradient backdrop
- Society name in Playfair Display
- Tagline/mission statement
- Primary CTA button with backdrop blur (backdrop-blur-md bg-white/20)
- Breadcrumb trail of historical years or timeline indicator

**Featured Collections Grid**:
- 3-column layout showcasing major collection categories
- Large imagery cards with title overlays
- Hover effects revealing brief descriptions
- Each card links to dedicated section

**Timeline Highlight**:
- Horizontal scrolling timeline of significant local historical events
- Image thumbnails with year markers
- Interactive scroll behavior

**Recent Additions**:
- 4-column grid of newest archival items
- Thumbnail images with metadata (date, category, contributor)
- "View All Archives" CTA

**Community Spotlight**:
- 2-column split: Featured photographer or story (left), contributor highlights (right)
- Rich imagery with biographical context

### Archive/Section Pages

**Section Header**:
- Full-width banner with relevant historical image
- Section title and description overlay
- Filter/sort controls
- Item count indicator

**Content Grid**:
- Masonry layout for varied content types
- Cards with:
  - Preview image (historical photo, document scan, or placeholder pattern)
  - Title in Source Serif Pro
  - Date/era metadata
  - Category tag
  - Brief excerpt (2-3 lines)
- Hover state: Subtle lift (shadow-lg transition)

**Filters Sidebar** (desktop) / Drawer (mobile):
- Date range slider
- Category checkboxes
- Location dropdown
- Keyword search
- "Clear All" option

### Detail Pages

**Content Layout**:
- Hero image or document scan at top
- Metadata bar: Date, Location, Category, Contributor, Source
- Main content in single column with generous line-height (leading-relaxed)
- Related items carousel at bottom
- Breadcrumb navigation
- Social sharing options

**Image Gallery** (for photographers, items):
- Lightbox functionality
- Thumbnail strip navigation
- Full metadata display
- Download/citation options

### Footer

**Comprehensive Footer**:
- 4-column layout:
  - About the Society (mission, history)
  - Quick Links (organized by category)
  - Contact Info (address, hours, email)
  - Newsletter Signup + Social Media
- Bottom bar: Copyright, privacy policy, accessibility statement
- Decorative historical border element

## Interactive Elements

**Search**:
- Global search modal with category filters
- Type-ahead suggestions
- Recent searches history
- Advanced search option

**Cards**: Consistent treatment across all archive types with subtle hover elevation and smooth transitions

**CTAs**: Primary buttons with backdrop-blur-md when over images, solid backgrounds elsewhere. Rounded corners (rounded-lg). No custom hover states needed.

**Modals/Overlays**: Image lightboxes, citation generators, sharing panels with subtle backdrop blur

## Images

**Required Images**:
- Homepage hero: Wide historical photograph of the community (main street, gathering, or landmark) - dramatic, high-quality scan
- Section headers: Period-appropriate imagery for each category (e.g., village square for Villages, old cinema marquee for Cinema)
- Content cards: Thumbnail previews of documents, photographs, items (300+ varied historical images needed)
- Featured photographer section: Portrait + gallery samples
- Timeline: 8-12 significant event photos

**Image Treatment**: Preserve historical character while ensuring clarity. Use subtle vignettes on hero images. Maintain authentic tones - no heavy filtering.

## Accessibility & Usability

- Consistent WCAG AA contrast ratios
- Keyboard navigation throughout
- Screen reader-friendly metadata labels
- Printable citation formats
- Text resizing without layout breaks
- Alternative text for all historical images with archival descriptions

This design creates a dignified, comprehensive digital archive that honors historical content while providing modern, accessible user experience across all sections.