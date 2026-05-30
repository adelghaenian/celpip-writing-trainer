import type { Prompt } from '../data/prompts';
import InfoIcon from './InfoIcon';

export default function PromptPanel({ prompt }: { prompt: Prompt }) {
  const isTask1 = prompt.taskType === 'task1';
  return (
    <div className="bg-white p-8 border-r border-gray-200 overflow-y-auto">
      <h2 className="text-celpipNavy text-base font-semibold flex items-center mb-4">
        <InfoIcon />
        {isTask1
          ? 'Read the following information.'
          : 'Read the survey question and choose one option.'}
      </h2>

      {isTask1 ? (
        <p className="text-gray-700 leading-relaxed mb-6">{prompt.scenario}</p>
      ) : (
        <div className="text-gray-700 leading-relaxed mb-6 space-y-3">
          <p className="text-celpipNavy font-medium">{prompt.question}</p>
          <p>
            <span className="font-semibold">Option A:</span> {prompt.optionA}
          </p>
          <p>
            <span className="font-semibold">Option B:</span> {prompt.optionB}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() =>
          alert('Sample responses are not included in this trainer.')
        }
        className="block w-full border border-celpipRed text-celpipRed font-semibold py-3 px-4 hover:bg-red-50 transition-colors"
      >
        Click here to view sample responses.
      </button>
    </div>
  );
}
