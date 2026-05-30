# CELPIP Writing Trainer

A small React playground for practicing the CELPIP General **Writing** section. Built to drill Task 1 (Email) and Task 2 (Survey Response) over a 3-week study window.

Each attempt runs with the real exam constraints — a countdown timer, live word count, and browser spell check — and is saved locally so it can be reviewed and annotated afterward.

## Features

- **Two task types**: Task 1 (~27 min email) and Task 2 (~26 min survey opinion).
- **8 prompts per task** for daily variety without immediate repeats.
- **Live timer**: counts down in `M:SS`, auto-submits on expiry and locks the editor.
- **Word count**: live tally as you type.
- **Spell check**: native browser red-underline (no extra service needed).
- **Local storage**: attempts persist in `localStorage` (`celpip:attempts:v1`).
- **Dashboard**: list of past attempts with task type, word count, duration, timeout flag, and a notes field for self-review.

## Run

```bash
npm install
npm run dev
```

Open <http://localhost:5173>.

```bash
npm run build      # type-check + production build
npm run preview    # serve the production build locally
```

## Stack

- Vite + React 19 + TypeScript
- React Router v7
- Tailwind CSS v3
- `localStorage` for persistence (no backend)

## Data shape

Attempts are stored as a JSON array under the key `celpip:attempts:v1`:

```ts
type Attempt = {
  id: string;
  taskType: 'task1' | 'task2';
  promptId: string;
  promptTitle: string;
  content: string;
  wordCount: number;
  durationSec: number;
  timedOut: boolean;
  createdAt: string; // ISO
  notes: string;
};
```

Because storage is per-browser, attempts do not sync across devices. To wipe everything, clear the site's local storage in DevTools.

## Notes

- Sample-response viewer is intentionally a stub; this trainer focuses on writing practice, not exemplar reading.
- There is no AI grading. The goal is timed self-practice plus a place to take notes on what to improve next time.
