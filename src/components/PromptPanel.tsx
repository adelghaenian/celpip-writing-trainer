import InfoIcon from './InfoIcon';
import type { TaskType } from '../lib/storage';

type Props = {
  taskType: TaskType;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
};

export default function PromptPanel({
  taskType,
  value,
  onChange,
  disabled,
}: Props) {
  const isTask1 = taskType === 'task1';
  return (
    <div className="bg-white p-8 border-r border-gray-200 overflow-y-auto flex flex-col">
      <h2 className="text-celpipNavy text-base font-semibold flex items-center mb-3">
        <InfoIcon />
        {isTask1
          ? 'Read the following information.'
          : 'Read the survey question.'}
      </h2>

      <p className="text-gray-500 text-sm mb-2">
        Paste a CELPIP prompt here, type your own, or leave empty — lorem ipsum
        will be saved as the prompt.
      </p>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        spellCheck={false}
        lang="en"
        className="flex-1 min-h-[260px] border border-gray-300 rounded p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-celpipBlue resize-y disabled:bg-gray-100 disabled:cursor-not-allowed"
        placeholder={
          isTask1
            ? 'e.g. You had applied for a new credit card... Write an email to the bank manager.'
            : 'e.g. Your city is debating remote work... Option A: ... Option B: ...'
        }
      />
    </div>
  );
}
