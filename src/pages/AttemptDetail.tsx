import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import NavBar from '../components/NavBar';
import { deleteAttempt, getAttempt, updateNotes } from '../lib/storage';
import type { Attempt } from '../lib/storage';
import { getPrompt } from '../data/prompts';
import { formatDate, formatDuration } from '../lib/format';

export default function AttemptDetail() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState<Attempt | undefined>(() =>
    attemptId ? getAttempt(attemptId) : undefined,
  );
  const [notes, setNotes] = useState(attempt?.notes ?? '');
  const [notesSaved, setNotesSaved] = useState(false);

  useEffect(() => {
    if (!notesSaved) return;
    const id = window.setTimeout(() => setNotesSaved(false), 1500);
    return () => window.clearTimeout(id);
  }, [notesSaved]);

  if (!attempt) {
    return (
      <div className="min-h-full flex flex-col">
        <NavBar />
        <div className="max-w-5xl w-full mx-auto px-6 py-8">
          <p className="text-celpipRed font-semibold">Attempt not found.</p>
          <Link to="/dashboard" className="text-celpipBlue underline">
            Back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  const prompt = getPrompt(attempt.promptId);

  const onSaveNotes = () => {
    updateNotes(attempt.id, notes);
    setAttempt({ ...attempt, notes });
    setNotesSaved(true);
  };

  const onDelete = () => {
    if (!confirm('Delete this attempt? This cannot be undone.')) return;
    deleteAttempt(attempt.id);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-full flex flex-col">
      <NavBar />
      <div className="max-w-5xl w-full mx-auto px-6 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="text-celpipBlue underline text-sm">
            ← Back to attempts
          </Link>
          <button
            onClick={onDelete}
            className="text-celpipRed hover:bg-red-50 px-3 py-1 rounded text-sm font-semibold border border-celpipRed"
          >
            Delete attempt
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded p-5">
          <p className="text-xs text-celpipBlue font-semibold uppercase tracking-wide mb-1">
            {attempt.taskType === 'task1' ? 'Task 1 — Email' : 'Task 2 — Survey'}
          </p>
          <h1 className="text-xl font-bold text-celpipNavy mb-3">
            {attempt.promptTitle}
          </h1>
          {prompt?.taskType === 'task1' ? (
            <p className="text-gray-700 mb-3">{prompt.scenario}</p>
          ) : prompt ? (
            <div className="text-gray-700 mb-3 space-y-1">
              <p className="font-medium text-celpipNavy">{prompt.question}</p>
              <p>
                <span className="font-semibold">A:</span> {prompt.optionA}
              </p>
              <p>
                <span className="font-semibold">B:</span> {prompt.optionB}
              </p>
            </div>
          ) : null}
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span>Saved: <strong>{formatDate(attempt.createdAt)}</strong></span>
            <span>Words: <strong>{attempt.wordCount}</strong></span>
            <span>Duration: <strong>{formatDuration(attempt.durationSec)}</strong></span>
            {attempt.timedOut && (
              <span className="text-celpipRed font-semibold">Timed out</span>
            )}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded p-5">
          <h2 className="text-celpipNavy font-semibold mb-3">Your response</h2>
          {attempt.content.trim() ? (
            <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
              {attempt.content}
            </pre>
          ) : (
            <p className="text-gray-400 italic">No content was written.</p>
          )}
        </div>

        <div className="bg-white border border-gray-200 rounded p-5">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-celpipNavy font-semibold">Notes</h2>
            {notesSaved && (
              <span className="text-green-600 text-sm">Saved.</span>
            )}
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            onBlur={onSaveNotes}
            spellCheck
            placeholder="What worked? What would you improve next time?"
            className="w-full min-h-[140px] border border-gray-300 rounded p-3 focus:outline-none focus:ring-2 focus:ring-celpipBlue"
          />
          <button
            onClick={onSaveNotes}
            className="mt-3 bg-celpipBlue hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-semibold"
          >
            Save notes
          </button>
        </div>
      </div>
    </div>
  );
}
