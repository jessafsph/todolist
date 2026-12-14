# Taskflow

A polished, fully functional todo list built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui** (Base UI primitives). The interface uses a calm blue palette, works across desktop, tablet, and mobile, and persists tasks locally through a layered mock API.

![Taskflow](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)

## Highlights

- **Full task CRUD** — create, edit, complete/reopen, and delete tasks with a confirmation dialog.
- **Search, filter, and sort** — real-time search across titles and descriptions, status and priority filters, and four sort modes.
- **Dashboard views** — All tasks, Today, Upcoming, and Completed, each with live counts in the sidebar.
- **Statistics** — total, pending, completed, and completion percentage in both the sidebar and the page.
- **Blue-themed design system** — custom OKLCH color tokens, consistent spacing, rounded surfaces, subtle shadows, and hover transitions.
- **Complete UX states** — loading skeletons, friendly empty states, filtered-empty states, API errors with retry, and toast notifications.
- **Responsive navigation** — a fixed desktop sidebar that becomes an accessible slide-out sheet on mobile.
- **Local-first persistence** — every change survives reloads; seeded sample tasks make the first visit feel alive.

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Cache Components) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| UI primitives | shadcn/ui, Base UI |
| Icons | Lucide React |
| Forms | React Hook Form |
| Validation | Zod |
| State | React hooks + a scoped Tasks context |
| Toasts | Sonner |
| Persistence | Mock REST API backed by `localStorage` |

## Getting started

Requirements: **Node.js 20.9+** and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route redirects to `/tasks`.

### Scripts

```bash
npm run dev        # Start the development server
npm run build      # Production build
npm run start      # Serve the production build
npm run lint       # ESLint (React Compiler rules included)
npm run typecheck  # tsc --noEmit
```

## Project architecture

```text
src/
├── app/
│   ├── (dashboard)/
│   │   ├── layout.tsx              # Tasks provider + app shell
│   │   └── tasks/
│   │       ├── page.tsx            # /tasks
│   │       ├── today/page.tsx      # /tasks/today
│   │       ├── upcoming/page.tsx   # /tasks/upcoming
│   │       └── completed/page.tsx  # /tasks/completed
│   ├── error.tsx
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx                    # Redirects to /tasks
│   └── globals.css                 # Blue design tokens + app surface
│
├── components/
│   ├── layout/                     # Sidebar, mobile nav, shell, logo
│   ├── shared/                     # PageHeader, EmptyState, ErrorState
│   └── ui/                         # shadcn/ui components
│
├── constants/
│   └── task.constants.ts           # Priorities, sorts, view metadata
│
├── features/tasks/
│   ├── components/                 # Cards, list, form, filters, stats, view
│   ├── context/tasks-provider.tsx  # Single shared task store
│   ├── hooks/use-tasks.ts          # Async task state + mutations
│   ├── schemas/task.schema.ts      # Form, API, and storage schemas
│   └── utils/task.utils.ts         # Filtering, sorting, statistics
│
├── lib/
│   ├── api/
│   │   ├── api-client.ts           # Typed GET/POST/PUT/PATCH/DELETE client
│   │   ├── api-config.ts           # Base URL, endpoints, mock flag
│   │   └── mock-server.ts          # In-browser REST implementation
│   ├── storage/task-storage.ts     # localStorage boundary + seed data
│   ├── date.ts                     # Local-date helpers
│   ├── errors.ts                   # User-facing error normalization
│   ├── id.ts
│   └── utils.ts                    # cn()
│
├── services/
│   └── task.service.ts             # Task data access used by hooks
│
└── types/
    └── task.types.ts               # Domain + API types
```

### Data flow

```text
UI component
  → useTasksContext / useTasks
    → taskService (services/task.service.ts)
      → apiClient (lib/api/api-client.ts)
        → mockServer (lib/api/mock-server.ts)   [NEXT_PUBLIC_USE_MOCK_API=true]
          → taskStorage (lib/storage/task-storage.ts)
            → window.localStorage
```

- **No UI component calls `fetch` or touches `localStorage`.**
- `apiClient` owns serialization, typed responses, centralized `ApiError` handling, timeouts, and the 204 case.
- The mock server exposes a real REST-shaped contract (`GET/POST/PATCH/DELETE /api/tasks`), validates payloads with Zod, simulates latency, and returns consistent error payloads.
- The service layer is the only module components/hooks import for task operations.

### Switching to a real backend

Copy `.env.example` to `.env.local` and configure:

```bash
NEXT_PUBLIC_USE_MOCK_API=false
NEXT_PUBLIC_API_BASE_URL=https://your-api.example.com
```

The backend should implement:

| Method | Path | Response |
| --- | --- | --- |
| `GET` | `/tasks` | `Task[]` |
| `GET` | `/tasks/:id` | `Task` |
| `POST` | `/tasks` | `Task` (201) |
| `PATCH` | `/tasks/:id` | `Task` |
| `DELETE` | `/tasks/:id` | `204` |

Errors should return `{ "message": string, "code"?: string, "details"?: unknown }`. No UI changes are required when the API contract is respected.

## State and persistence

`TasksProvider` creates one `useTasks` instance for the whole dashboard, so the sidebar counts and the active view always agree without duplicate requests. Mutations update local state from the server response, keeping the UI consistent with persisted data.

Tasks are stored under `taskflow.tasks.v1` as a versioned JSON array. On the first visit, five relative-dated sample tasks are seeded. Every form payload is validated in two places: React Hook Form + Zod in the browser, then again by the mock API.

The UI is a client-side dashboard over local persistence. Server Components render the layouts and route metadata; Client Components are limited to interactive task UI, navigation state, and browser persistence.

## Design notes

- **Blue tokens** live in `src/app/globals.css` using OKLCH (`--primary`, `--ring`, `--accent`, sidebar tokens). shadcn/ui components inherit them automatically.
- **Semantic accent colors** (emerald, amber, rose) are reserved for priority and destructive states so blue remains the primary signal.
- **Accessibility**: semantic landmarks, labelled inputs, `aria-pressed` status filters, `aria-label` on icon-only buttons, visible focus rings, confirmation dialogs, keyboard-friendly Base UI primitives, and reduced visual ambiguity between states.
- **Responsiveness**: desktop sidebar at `lg`, slide-out navigation below it, two-column statistics on small screens, wrapping filter controls, and stacked task metadata.

## Verification

The project has been checked with:

```bash
npm run lint
npm run typecheck
npm run build
```

An end-to-end browser pass verified create, search, filter by status and priority, complete/reopen, edit, delete confirmation, reload persistence, the Today view, and mobile navigation.

## Key implementation decisions

- **Feature-first structure** keeps task UI, hooks, schemas, and utilities together while shared infrastructure stays in `lib`, `services`, and `components`.
- **Mock API instead of route handlers** allows per-browser persistence without a database. The transport can be swapped for HTTP via one env flag because the client and service contracts are real.
- **Date-only `YYYY-MM-DD` due dates** avoid timezone drift; “today” is computed from local calendar days.
- **Prerender-safe date logic** — date-derived filtering short-circuits while the initial task list is empty, so Next.js can statically prerender the dashboard without reading the clock at build time.
