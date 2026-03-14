# Clarinet Repertoire Reference — Design Spec

## Overview

An interactive, single-page reference website cataloguing clarinet repertoire from Baroque through Contemporary periods. Three browsing modes (Catalogue, Timeline, Connections) with filtering, search, and dark mode. Built as a static React app with a curated JSON dataset.

## Audience

General reference — clarinetists, students, teachers, musicologists, and enthusiasts browsing the full scope of clarinet literature.

## Data Model

Each piece in `repertoire.json`:

```json
{
  "id": "mozart-concerto-k622",
  "title": "Concerto in A major, K.622",
  "composer": {
    "name": "W.A. Mozart",
    "birthYear": 1756,
    "deathYear": 1791,
    "nationality": "Austrian"
  },
  "year": 1791,
  "period": "Classical",
  "category": "Concerto",
  "instrumentation": ["clarinet", "orchestra"],
  "clarinetType": "A",
  "key": "A major",
  "difficulty": 4,
  "duration": "~28 min",
  "movements": 3,
  "notes": "Originally written for basset clarinet. One of the last works Mozart completed.",
  "links": {
    "imslp": "https://imslp.org/...",
    "youtube": "https://youtube.com/...",
    "publisher": "https://..."
  },
  "tags": ["standard repertoire", "audition", "orchestral audition"]
}
```

### Field Enumerations

**period**: `"Baroque"` | `"Classical"` | `"Romantic"` | `"Late Romantic"` | `"20th Century"` | `"Contemporary"`

**category**: `"Solo"` | `"Sonata"` | `"Chamber"` | `"Concerto"` | `"Orchestral Excerpt"` | `"Opera Excerpt"`

**clarinetType**: `"Bb"` | `"A"` | `"Eb"` | `"Bass"` | `"Basset"`

**difficulty**: 1 (intermediate) through 5 (virtuoso)

### Dataset Scope

Curated static dataset of approximately 200 well-known works spanning all six periods. Data is bundled as a JSON file — no backend, no API.

## Visual Design

### Style: Clean Monochrome

- **Light mode (default):** White (#ffffff) background, black (#111) text, light grey (#e5e5e5) borders, white cards with subtle borders
- **Dark mode:** Near-black (#191919) background, white (#fff) text, dark grey (#222) cards, (#2a2a2a) borders
- **Typography:** System font stack (-apple-system, Helvetica Neue, sans-serif). Clean, no serif.
- **Filter pills:** Rounded, bordered in light mode, filled black when active
- **Cards:** Minimal — period/year label (grey, uppercase, small), title (bold), composer name, difficulty dots
- **No colored accents per period** — monochrome throughout. Period is communicated via text labels, not color coding.
- **Dark mode toggle:** In navbar. Respects `prefers-color-scheme` on first load, then uses `localStorage` for persistence.

### Layout: Top Nav + Filter Pills + Card Grid

- Horizontal navbar: site title (left), view tabs (center), search input + dark mode toggle (right)
- Filter bar below navbar: horizontal row of pill-shaped toggles (period, category, difficulty, clarinet type)
- Main content area: card grid (responsive — 3 columns desktop, 2 tablet, 1 mobile)

## Three Views

### 1. Catalogue (default)

The primary browsing interface.

- **Card grid** displaying all pieces matching current filters
- **Search bar** in navbar: filters by title, composer name, or tags (client-side, instant)
- **Filter pills**: period (6 options), category (6 options), difficulty (1-5), clarinet type (5 options). Multiple can be active simultaneously. Clicking an active pill deselects it.
- **Sort control**: dropdown or toggle for sort order — by year (default), composer name (A-Z), title (A-Z), difficulty (ascending/descending)
- **Card content**: period + year label, title, composer, difficulty dots (filled/unfilled circles)
- **Card click → Detail panel**: opens as a slide-over panel from the right edge, overlaying the grid without blocking scroll. Closed by clicking outside, pressing Escape, or clicking a close button. Shows:
  - Full title, composer (with birth/death years, nationality)
  - Year, period, category, key, duration, movements, clarinet type
  - Instrumentation list
  - Difficulty rating
  - Program notes
  - External links (IMSLP, YouTube, Publisher) as buttons/icons
  - Tags

### 2. Timeline

A chronological visualization of the repertoire.

- **Horizontal scrollable area** spanning ~1700 to present
- **Period bands**: subtle background shading delineating Baroque / Classical / Romantic / etc. with period labels
- **Piece markers**: small dots or short vertical lines positioned by composition year
- **Hover**: tooltip showing title + composer + year
- **Click**: opens the same detail panel as Catalogue view
- **Filters apply**: the same filter bar controls which pieces appear on the timeline
- **Implementation**: custom CSS/HTML (a positioned container with absolutely-placed markers). No charting library.

### 3. Connections Explorer

An interlinked browsing mode for discovering relationships.

- **Entry points**: click any composer name, period label, or category tag anywhere in the app
- **Composer view**: shows all works by that composer, plus "Related composers" (same period, similar instrumentation)
- **Period view**: shows all pieces in that period, grouped by category, with key composers listed
- **Category view**: shows all pieces of that type (e.g., all chamber works) across all periods
- **Navigation**: breadcrumb trail showing the browse path. Each entity (composer/period/category) is clickable to pivot the view.
- **Not a graph visualization** — this is structured browse/drill-down, not a node-and-edge diagram.

## Tech Stack

- **Vite** — build tool
- **React 18** — UI framework
- **Tailwind CSS** — styling, dark mode via `dark:` class strategy
- **No routing library** — view switching via React state
- **No charting library** — timeline is custom CSS
- **No backend** — static JSON data bundled at build time
- **Deployment** — `npm run build` produces static files for any host (GitHub Pages, Vercel, Netlify)

## Component Architecture

```
src/
  data/
    repertoire.json            # curated dataset (~200 pieces)
  components/
    App.jsx                    # top-level: view state, dark mode state, filter state
    Navbar.jsx                 # site title, view tabs, search input, dark mode toggle
    FilterBar.jsx              # horizontal pill filters
    CatalogueView.jsx          # card grid with sorting
    PieceCard.jsx              # individual piece card
    PieceDetail.jsx            # expanded detail panel (modal/slide-over)
    TimelineView.jsx           # horizontal scrollable timeline
    ConnectionsView.jsx        # interlinked browse view
  hooks/
    useFilters.js              # manages filter state, search query, sort order
  utils/
    filterData.js              # pure functions: filter, sort, search the dataset
  index.css                    # Tailwind directives + any custom styles
  main.jsx                     # React entry point
```

### State Management

All state lives in `App.jsx` and is passed down via props:

- `activeView`: "catalogue" | "timeline" | "connections"
- `darkMode`: boolean (initialized from `prefers-color-scheme` or `localStorage`)
- `filters`: { periods: string[], categories: string[], difficulties: number[], clarinetTypes: string[] }
- `searchQuery`: string
- `sortBy`: "year" | "composer" | "title" | "difficulty"
- `sortDirection`: "asc" | "desc" (defaults to "asc"; toggles when clicking the same sort option again)
- `selectedPiece`: piece object or null (controls detail panel)
- `connectionsContext`: { type: "composer" | "period" | "category", value: string } | null

No Redux or Context API needed — the state tree is shallow and the component tree is small.

### Key Interactions

1. **Filter**: user clicks pill → toggles filter value → `filterData()` recomputes visible pieces → all views update
2. **Search**: user types in search bar → debounced query update → `filterData()` matches against title, composer, tags
3. **View switch**: user clicks tab → `activeView` changes → different view component renders (filters persist across views)
4. **Detail open**: user clicks card/marker/entity → `selectedPiece` set → detail panel renders
5. **Connection pivot**: user clicks composer/period/category link → switches to Connections view with that context
6. **Dark mode**: user clicks toggle → `darkMode` flips → `document.documentElement.classList.toggle('dark')` → `localStorage` updated

## Error Handling

Minimal — the dataset is static and bundled. No network requests, no API errors. The main edge case is "no results" when filters are too restrictive: show a clear empty state message with a "Clear filters" button.

## Testing

- Manual testing of filter combinations, search, view switching, dark mode toggle, detail panel open/close
- Verify responsive layout at mobile/tablet/desktop breakpoints
- Verify dark mode toggle and system preference detection
