import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import AttemptCard from '../components/AttemptCard';
import { listAttempts } from '../lib/storage';

export default function Dashboard() {
  const attempts = listAttempts();
  return (
    <div className="min-h-full flex flex-col">
      <NavBar />
      <div className="max-w-5xl w-full mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-celpipNavy">My Attempts</h1>
          <Link
            to="/"
            className="bg-celpipBlue hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold text-sm"
          >
            + New Attempt
          </Link>
        </div>

        {attempts.length === 0 ? (
          <div className="bg-white rounded border border-dashed border-gray-300 p-10 text-center text-gray-500">
            <p className="mb-3">No attempts saved yet.</p>
            <Link to="/" className="text-celpipBlue underline">
              Start your first practice
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {attempts.map((a) => (
              <AttemptCard key={a.id} attempt={a} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
