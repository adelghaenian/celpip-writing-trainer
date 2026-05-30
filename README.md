# CELPIP Writing Trainer

A small React playground for practicing the CELPIP General **Writing** section. Built to drill Task 1 (Email) and Task 2 (Survey Response) over a 3-week study window.

Each attempt runs with the real exam constraints — a countdown timer, live word count, and browser spell check — and is saved locally so it can be reviewed and annotated afterward.

## Features

- **Two task types**: Task 1 (~27 min email) and Task 2 (~26 min survey opinion).
- **Bring your own prompt**: paste any CELPIP prompt into the left panel, or leave it empty and the saved attempt falls back to lorem ipsum.
- **Live timer**: counts down by the minute, auto-submits on expiry and locks the editor.
- **Word count**: live tally as you type.
- **Library spell-check**: `nspell` + the `dictionary-en` Hunspell dictionary highlights misspellings (with up to 4 suggestions each) in a panel under the textarea. Browser native spell-check is also enabled.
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
  promptText: string;   // what you pasted, or lorem ipsum if left empty
  content: string;      // your response
  wordCount: number;
  durationSec: number;
  timedOut: boolean;
  createdAt: string;    // ISO
  notes: string;
};
```

Because storage is per-browser, attempts do not sync across devices. To wipe everything, clear the site's local storage in DevTools.

## Notes

- The trainer ships no preset prompts on purpose — you bring the prompt and the empty-prompt path falls back to lorem ipsum so a blank session still saves cleanly.
- Dictionary files (`en.aff` / `en.dic`) are copied into `public/dict/` by a `postinstall` script so the dev server and the built bundle can both fetch them at runtime.
- There is no AI grading. The goal is timed self-practice plus a place to take notes on what to improve next time.
