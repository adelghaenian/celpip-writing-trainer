import type { Misspelling } from '../hooks/useSpellChecker';

type Props = {
  misspelled: Misspelling[];
  ready: boolean;
  loading: boolean;
};

export default function SpellCheckPanel({ misspelled, ready, loading }: Props) {
  if (loading) {
    return (
      <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded text-sm text-gray-500">
        Loading spell-check dictionary…
      </div>
    );
  }
  if (!ready) {
    return (
      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
        Spell-check could not load. Browser native spell-check is still on.
      </div>
    );
  }
  if (misspelled.length === 0) {
    return (
      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded text-sm text-green-700">
        No misspellings detected.
      </div>
    );
  }
  return (
    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded text-sm">
      <p className="font-semibold text-celpipRed mb-2">
        Possible misspellings ({misspelled.length}):
      </p>
      <ul className="space-y-1 max-h-40 overflow-y-auto">
        {misspelled.map((m) => (
          <li key={m.word} className="flex flex-wrap gap-2 items-baseline">
            <span className="font-mono font-semibold text-red-700 underline decoration-red-500 decoration-wavy underline-offset-4">
              {m.word}
            </span>
            {m.suggestions.length > 0 && (
              <span className="text-gray-600">
                → {m.suggestions.join(', ')}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
