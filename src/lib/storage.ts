export type TaskType = 'task1' | 'task2';

export type Attempt = {
  id: string;
  taskType: TaskType;
  promptId: string;
  promptTitle: string;
  content: string;
  wordCount: number;
  durationSec: number;
  timedOut: boolean;
  createdAt: string;
  notes: string;
};

const KEY = 'celpip:attempts:v1';

function readAll(): Attempt[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Attempt[]) : [];
  } catch {
    return [];
  }
}

function writeAll(rows: Attempt[]): void {
  localStorage.setItem(KEY, JSON.stringify(rows));
}

export function listAttempts(): Attempt[] {
  return readAll().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getAttempt(id: string): Attempt | undefined {
  return readAll().find((a) => a.id === id);
}

export function saveAttempt(a: Attempt): void {
  const rows = readAll();
  const idx = rows.findIndex((r) => r.id === a.id);
  if (idx >= 0) rows[idx] = a;
  else rows.push(a);
  writeAll(rows);
}

export function updateNotes(id: string, notes: string): void {
  const rows = readAll();
  const idx = rows.findIndex((r) => r.id === id);
  if (idx < 0) return;
  rows[idx] = { ...rows[idx], notes };
  writeAll(rows);
}

export function deleteAttempt(id: string): void {
  writeAll(readAll().filter((r) => r.id !== id));
}

export function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
