import { Link } from 'react-router-dom';
import type { Attempt } from '../lib/storage';
import { TASK_LABEL } from '../lib/storage';
import { formatDate, formatDuration } from '../lib/format';

export default function AttemptCard({ attempt }: { attempt: Attempt }) {
  const preview = attempt.content.slice(0, 140).replace(/\s+/g, ' ').trim();
  const promptPreview = attempt.promptText
    .slice(0, 100)
    .replace(/\s+/g, ' ')
    .trim();
  return (
    <Link
      to={`/dashboard/${attempt.id}`}
      className="block bg-white rounded shadow-sm border border-gray-200 p-4 hover:border-celpipBlue hover:shadow transition"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-celpipBlue uppercase tracking-wide">
          {TASK_LABEL[attempt.taskType]}
        </span>
        <span className="text-xs text-gray-500">
          {formatDate(attempt.createdAt)}
        </span>
      </div>
      <p className="text-celpipNavy font-semibold mb-1 line-clamp-1">
        {promptPreview || <em className="text-gray-400">Lorem ipsum prompt</em>}
      </p>
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
        {preview || <em className="text-gray-400">No content written.</em>}
      </p>
      <div className="flex gap-4 text-xs text-gray-600">
        <span>Words: <strong>{attempt.wordCount}</strong></span>
        <span>Duration: <strong>{formatDuration(attempt.durationSec)}</strong></span>
        {attempt.timedOut && (
          <span className="text-celpipRed font-semibold">Timed out</span>
        )}
        {attempt.notes && <span className="text-celpipBlue">Has notes</span>}
      </div>
    </Link>
  );
}
