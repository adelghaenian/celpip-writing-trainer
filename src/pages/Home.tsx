import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import { listAttempts } from '../lib/storage';

export default function Home() {
  const recent = listAttempts().slice(0, 3);
  return (
    <div className="min-h-full flex flex-col">
      <NavBar />
      <div className="max-w-3xl w-full mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-celpipNavy mb-2">
          CELPIP Writing Trainer
        </h1>
        <p className="text-gray-600 mb-8">
          Start a timed writing session. Paste your own prompt (or leave it
          empty for lorem ipsum), then write your response.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <Link
            to="/practice/task1"
            className="bg-white rounded shadow-sm border border-gray-200 p-6 hover:border-celpipBlue hover:shadow transition block"
          >
            <p className="text-xs font-semibold text-celpipBlue uppercase tracking-wide mb-2">
              Task 1
            </p>
            <h2 className="text-celpipNavy text-xl font-bold mb-1">
              Writing an Email
            </h2>
            <p className="text-gray-600 text-sm">27 minutes · 150–200 words</p>
          </Link>
          <Link
            to="/practice/task2"
            className="bg-white rounded shadow-sm border border-gray-200 p-6 hover:border-celpipBlue hover:shadow transition block"
          >
            <p className="text-xs font-semibold text-celpipBlue uppercase tracking-wide mb-2">
              Task 2
            </p>
            <h2 className="text-celpipNavy text-xl font-bold mb-1">
              Responding to Survey Questions
            </h2>
            <p className="text-gray-600 text-sm">26 minutes · 150–200 words</p>
          </Link>
        </div>

        <div className="flex items-center justify-between mb-3">
          <h3 className="text-celpipNavy font-semibold">Recent attempts</h3>
          <Link
            to="/dashboard"
            className="text-celpipBlue text-sm underline"
          >
            View all →
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="text-gray-500 text-sm">No attempts yet.</p>
        ) : (
          <ul className="space-y-2">
            {recent.map((a) => (
              <li key={a.id}>
                <Link
                  to={`/dashboard/${a.id}`}
                  className="block bg-white border border-gray-200 rounded p-3 hover:border-celpipBlue text-sm"
                >
                  <span className="font-semibold text-celpipNavy">
                    {a.taskType === 'task1' ? 'Task 1' : 'Task 2'}
                  </span>{' '}
                  · {a.wordCount} words ·{' '}
                  {new Date(a.createdAt).toLocaleString()}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
