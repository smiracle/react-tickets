# The Workflow Ticket App

A small React + TypeScript kanban board. Add, edit, search, and drag tickets across **Todo**, **In Progress**, and **Done**. Ticket data persists in `localStorage` (no backend).

**Live demo:** https://6b1f0649b122ead3d970fc3d--react-tickets.netlify.app/

![Tickets board](public\Screenshot.png)

## What it does

- Create tickets with a required title, description, and starting column
- Edit tickets (click the title or **Edit**)
- Move tickets with arrow buttons or drag and drop
- Search by title/description and filter by status
- Confirm before delete, with a short **Undo** toast
- Persist the board in the browser across refreshes
- Basic keyboard/a11y: Escape closes dialogs, labeled icon buttons, focusable cards

## Stack

| Layer | Technology |
| --- | --- |
| UI | React 18 |
| Language | TypeScript |
| Tooling | Create React App (`react-scripts`) |
| Persistence | `localStorage` |
| Tests | React Testing Library + Jest |
| Hosting | Netlify (static `build/`) |

## How to run locally

```bash
npm install
npm start
```

Opens the CRA dev server (typically `http://localhost:3000`).

### Tests

```bash
npm run test:ci
```

### Production build

```bash
npm run build
```

## Deploy (Netlify)

1. Connect the GitHub repo to Netlify (or run `netlify deploy`).
2. Build command: `npm run build`
3. Publish directory: `build`
4. `netlify.toml` in this repo already sets those defaults and SPA redirects.

Then paste the live URL into this README.

## Project layout

- `src/App.tsx` — board state, filters, undo
- `src/Ticket.ts` — ticket type and helpers
- `src/storage.ts` — load/save `localStorage`
- `src/TicketForm.tsx` — shared add/edit dialog
- `src/TicketColumn.tsx` / `TicketCard.tsx` — columns, cards, drag/drop
- `src/FilterBar.tsx` — search + status filter
- `src/App.test.tsx` / `Ticket.test.ts` — core behavior tests
