# Learning App

## Application Structure

**Pages and components**
- HomePage = works as a simple welcome screen.
- EntriesPage = shows list of entries and the form for adding more. Each entry is shown using LearningEntry component.

**React, Express and MariaDB**
- React = Shows the pages and handles the users interactions.
- Express = Gets requests from React and then reads or saves data into the database.
- MariaDB = Stores the entries in the database so they stay saved after a refresh.

**/entries vs GET /api/entries**
- /entries = frontend route (React). Chooses which page you see in the browser.
- GET /api/entries = backend route (Express). Returns the data entries as JSON and doesn't show a page.

**Why REST**

- The app only handles entries and it only needs simple operations like GET and POST.

## State Management

- **Local state:** the form fields and messages, because only the form uses them.

- **Zustand:** the list of entries, so different pages can share the same list. `loadEntries()` fetches from the backend and puts the data into the store with `setEntries()`.

- **MariaDB:** Zustand resets when you refresh the page, but the database keeps everything saved. So after a refresh I just load the entries again with `GET`.

## Testing & Reliability

### Automated tests

Run from the `backend` folder:

```
npx tsx --test validation.test.ts
```

Result: both tests pass (`pass 2`, `fail 0`).

- **Confidence test:** 0, 6 and 100 are rejected, 3 is accepted.
- **Blank text test:** "" and "   " are rejected, "React" is accepted.

I also changed the confidence rule to `value <= 10` to check that the test can fail. It failed, then I changed it back and both tests passed.

### Manual tests

| Input or action | Expected | Actual | Pass/Fail |
|---|---|---|---|
| Empty topic (curl) | HTTP 400 and no database write | 400, not saved | Pass |
| Confidence = 100 (curl) | HTTP 400 and no database write | 400, not saved | Pass |
| Missing `learned` (curl) | HTTP 400 and no database write | 400, not saved | Pass |
| Stop Express and submit a valid form | Useful error and unchanged entry list | Error message shown, list unchanged | Pass |

## Build & Release

**Public URL:** https://learning-app-mtci.onrender.com

### Where it runs

| Component | Where it runs |
|---|---|
| React build (frontend) | Render Web Service, served by Express |
| Express API (backend) | Same Render Web Service |
| MariaDB database | Filess.io |

In production, Express serves both the API (`/api/entries`) and the React build (`dist/`) from the same address. Other addresses get `index.html`, so React Router pages also work after a refresh.

### Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `VITE_API_URL` | Frontend `.env` (local only) | Backend address, `http://localhost:3001`. Not set on Render, so the frontend uses its own address. |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | `backend/.env` and Render | Database connection |
| `NODE_ENV` | Render | Set to `production` so Express serves the React build |
| `PORT` | Render (set automatically) | Port Express listens on. Defaults to 3001 locally. |

The real values are not in GitHub. See `.env.example` and `backend/.env.example`.

### Local setup

```
npm install
npm --prefix backend install
```

Copy `.env.example` to `.env` and `backend/.env.example` to `backend/.env`, then fill in the values. Run `npm run dev` in `backend/` and in the root folder.

### Build and start

```
npm run build      # creates dist/
npm run preview    # optional: view the build locally
npm start          # starts Express from backend/
```

Render settings:
- **Build command:** `npm ci --include=dev && npm --prefix backend ci --include=dev && npm run build`
- **Start command:** `npm start`

### Verification

| Check | Result |
|---|---|
| Home and Entries open, also after refresh | Pass |
| Entries load from Filess.io | Pass |
| New entry saves and stays after refresh | Pass |
| Invalid input is rejected | Pass (form shows "All fields must be filled") |