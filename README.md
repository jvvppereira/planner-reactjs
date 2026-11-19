# Planner ReactJS

A trip planning application built with React, allowing users to create trips, invite guests, manage activities, and organize travel details.

## Tech Stack

### Core
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite 8** - Build tool and dev server

### Routing & State
- **React Router DOM 7** - Client-side routing
- **React Hooks** - State management (useState, useEffect)

### Styling
- **Tailwind CSS 4** - Utility-first CSS framework
- **PostCSS** - CSS processing with `@tailwindcss/postcss`
- **Tailwind Variants** - ClassName composition utility

### Date & Time
- **date-fns** - Date manipulation and formatting
- **React Day Picker** - Date range picker component

### Icons
- **Lucide React** - Beautiful, customizable icons

### HTTP Client
- **Native Fetch API** - Custom wrapper in `src/lib/api.ts` (replaced axios)

### Development Tools
- **ESLint** - Code linting with React/TypeScript plugins
- **TypeScript** - Static type checking
- **@vitejs/plugin-react** - Vite plugin for React

## Project Structure

```
src/
├── app.tsx                      # Root App component with routing
├── main.tsx                     # Application entry point
├── index.css                    # Global styles & Tailwind imports
├── vite-env.d.ts               # Vite type declarations
│
├── components/                  # Reusable UI components
│   └── button.tsx              # Button component with variants
│
├── lib/                         # Utilities and configurations
│   ├── api.ts                  # Fetch wrapper (baseURL, get/post)
│   └── formatDate.ts           # Date formatting utility
│
└── pages/                       # Page components by route
    ├── create-trip/            # Trip creation flow
    │   ├── index.tsx           # Main create trip page (multi-step form)
    │   ├── invite-guests-modal.tsx
    │   ├── confirm-trip-modal.tsx
    │   └── steps/
    │       ├── destination-and-date-step.tsx
    │       └── invite-guests-step.tsx
    │
    └── trip-details/           # Trip detail views
        ├── index.tsx           # Trip details layout
        ├── destination-and-date-header.tsx
        ├── activities.tsx      # Activities list by date
        ├── guests.tsx          # Participants/guests management
        ├── create-activity-modal.tsx
        └── important-links.tsx
```

## Key Features

1. **Create Trip** - Multi-step form: destination/date → invite guests → confirm
2. **Trip Details** - View destination, dates, activities, and guests
3. **Activities** - Add/view activities organized by date
4. **Guests** - Manage participants with confirmation status
5. **Responsive Design** - Mobile-first with Tailwind CSS

## API Integration

The app communicates with a backend at `http://localhost:3000` via `src/lib/api.ts`:
- `api.get(url)` - GET requests
- `api.post(url, body)` - POST requests with JSON body

Endpoints used:
- `POST /trips` - Create new trip
- `GET /trips/:tripId` - Get trip details
- `GET /trips/:tripId/activities` - List activities
- `POST /trips/:tripId/activities` - Create activity
- `GET /trips/:tripId/participants` - List participants

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```
Server runs at `http://localhost:5173`

### Build

```bash
npm run build
```
Output in `dist/`

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Environment

No environment variables required. Backend URL is hardcoded in `src/lib/api.ts` as `http://localhost:3000`.

## License

Private project - not licensed for distribution.