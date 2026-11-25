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