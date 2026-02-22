# Hacker News Reader

A full-stack application that allows users to view and search the newest stories from Hacker News.

## Architecture

```
hacker-news-app/
├── backend/              # Node.js + Express + TypeScript + tsyringe DI
├── frontend-react/       # React + Vite + TypeScript
└── frontend-angular/     # Angular 17 (standalone components)
```

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express, TypeScript, tsyringe (DI), node-cache |
| React Frontend | React 18, Vite, TypeScript, CSS Modules |
| Angular Frontend | Angular 17, RxJS, standalone components |
| Testing (Backend) | Jest, Supertest |
| Testing (React) | Vitest, Testing Library |
| Testing (Angular) | Karma, Jasmine |

## Prerequisites

- Node.js >= 18
- npm >= 9
- Chrome (for Angular tests)

---

## 1. Backend Setup

```bash
cd backend
npm install
npm run dev        # Development with hot-reload (port 3000)
npm run build      # Compile TypeScript
npm start          # Run compiled build
npm test           # Run tests with coverage
```

### Environment Variables

Copy `.env` and adjust if needed:

```env
PORT=3000
HN_API_BASE_URL=https://hacker-news.firebaseio.com/v0
CACHE_TTL_SECONDS=300
CORS_ORIGIN=http://localhost:4200,http://localhost:5173
```

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/api/stories` | Get newest stories (paginated) |
| GET | `/api/stories/:id` | Get single story by ID |

#### Query Parameters for `/api/stories`

| Param | Default | Description |
|---|---|---|
| `page` | 1 | Page number |
| `limit` | 25 | Results per page (max 100) |
| `search` | "" | Filter by title or author |

---

## 2. React Frontend Setup

```bash
cd frontend-react
npm install
npm run dev        # Development server (port 5173)
npm run build      # Production build
npm test           # Run tests with coverage
npm run test:watch # Watch mode
```

> Make sure the backend is running first. The Vite dev server proxies `/api` → `localhost:3000`.

---

## 3. Angular Frontend Setup

```bash
cd frontend-angular
npm install
npm start          # Development server (port 4200)
npm run build      # Production build
npm test           # Run tests headlessly with coverage
```

> Make sure the backend is running first. Angular dev server proxies `/api` → `localhost:3000` via `proxy.conf.json`.

---

## Key Design Decisions

### Backend
- **Dependency Injection** via `tsyringe` — `CacheService`, `HackerNewsService`, and `StoriesController` are registered as singletons in the DI container
- **Caching** — Story IDs are cached for 5 minutes; individual stories are cached indefinitely until the IDs cache refreshes
- **Graceful handling** — Stories without URLs are supported; failed individual story fetches don't crash the whole request

### React Frontend
- Custom `useStories` hook encapsulates all data-fetching logic with debounced search
- CSS Modules for scoped styles
- Skeleton loading states and empty/error states

### Angular Frontend
- Standalone components (Angular 17 modern approach — no NgModule)
- RxJS `combineLatest` + `switchMap` for reactive search + pagination + refresh
- Built-in Angular `HttpClient` for HTTP with `provideHttpClient()`

---

## Running All Tests

```bash
# Backend
cd backend && npm test

# React
cd frontend-react && npm test

# Angular
cd frontend-angular && npm test
```
