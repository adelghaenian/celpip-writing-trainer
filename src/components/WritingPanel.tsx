import type { Prompt } from '../data/prompts';
import InfoIcon from './InfoIcon';

type Props = {
  prompt: Prompt;
  value: string;
  onChange: (v: string) => void;
  wordCount: number;
  disabled?: boolean;
};

export default function WritingPanel({
  prompt,
  value,
  onChange,
  wordCount,
  disabled,
}: Props) {
  const isTask1 = prompt.taskType === 'task1';
  return (
    <div className="bg-white p-8 overflow-y-auto flex flex-col">
      <h2 className="text-celpipNavy text-base font-semibold flex items-center mb-4">
        <InfoIcon />
        {isTask1
          ? 'Write an email to address the following points:'
          : 'Choose one option and write your response. Address the question fully.'}
      </h2>

      {isTask1 && prompt.bullets && (
        <ul className="mb-5 space-y-3">
          {prompt.bullets.map((b, i) => (
            <li key={i} className="flex items-start text-celpipNavy">
              <span className="mr-2 mt-2 inline-block w-1.5 h-1.5 rounded-full bg-celpipNavy flex-shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        spellCheck
        autoCorrect="off"
        className="w-full min-h-[280px] border border-gray-400 rounded p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-celpipBlue resize-y disabled:bg-gray-100 disabled:cursor-not-allowed"
        placeholder="Start typing your response here..."
      />

      <p className="text-celpipNavy font-semibold mt-3">Words: {wordCount}</p>

      <p className="text-celpipNavy text-sm mt-4">
        *NOTE: Your response is saved locally in this browser when you submit
        or when the timer runs out.
      </p>
    </div>
  );
}
