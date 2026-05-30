import { useState } from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import { promptsForTask } from '../data/prompts';
import type { TaskType } from '../lib/storage';

export default function Home() {
  const [task, setTask] = useState<TaskType>('task1');
  const prompts = promptsForTask(task);

  return (
    <div className="min-h-full flex flex-col">
      <NavBar />
      <div className="max-w-5xl w-full mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-celpipNavy mb-2">
          Choose a writing task
        </h1>
        <p className="text-gray-600 mb-6">
          Pick Task 1 or Task 2, then select a prompt to start a timed
          practice session.
        </p>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setTask('task1')}
            className={`px-4 py-2 rounded font-semibold ${
              task === 'task1'
                ? 'bg-celpipBlue text-white'
                : 'bg-white border border-gray-300 text-celpipNavy'
            }`}
          >
            Task 1 — Email (27 min)
          </button>
          <button
            onClick={() => setTask('task2')}
            className={`px-4 py-2 rounded font-semibold ${
              task === 'task2'
                ? 'bg-celpipBlue text-white'
                : 'bg-white border border-gray-300 text-celpipNavy'
            }`}
          >
            Task 2 — Survey (26 min)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {prompts.map((p) => (
            <Link
              key={p.id}
              to={`/practice/${p.taskType}/${p.id}`}
              className="bg-white rounded shadow-sm border border-gray-200 p-4 hover:border-celpipBlue hover:shadow transition"
            >
              <p className="text-celpipNavy font-semibold mb-1">{p.title}</p>
              <p className="text-gray-600 text-sm line-clamp-3">
                {p.taskType === 'task1' ? p.scenario : p.question}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
