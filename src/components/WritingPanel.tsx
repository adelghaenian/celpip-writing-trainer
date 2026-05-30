import InfoIcon from './InfoIcon';
import SpellCheckPanel from './SpellCheckPanel';
import type { Misspelling } from '../hooks/useSpellChecker';

type Props = {
  value: string;
  onChange: (v: string) => void;
  wordCount: number;
  disabled?: boolean;
  misspelled: Misspelling[];
  spellReady: boolean;
  spellLoading: boolean;
};

export default function WritingPanel({
  value,
  onChange,
  wordCount,
  disabled,
  misspelled,
  spellReady,
  spellLoading,
}: Props) {
  return (
    <div className="bg-white p-8 overflow-y-auto flex flex-col">
      <h2 className="text-celpipNavy text-base font-semibold flex items-center mb-4">
        <InfoIcon />
        Write your response.
      </h2>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        spellCheck
        autoCorrect="on"
        autoCapitalize="sentences"
        lang="en"
        className="w-full min-h-[260px] border border-gray-400 rounded p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-celpipBlue resize-y disabled:bg-gray-100 disabled:cursor-not-allowed"
        placeholder="Start typing your response here..."
      />

      <p className="text-celpipNavy font-semibold mt-3">Words: {wordCount}</p>

      <SpellCheckPanel
        misspelled={misspelled}
        ready={spellReady}
        loading={spellLoading}
      />

      <p className="text-celpipNavy text-sm mt-4">
        *NOTE: Saved locally on Submit or when the timer runs out.
      </p>
    </div>
  );
}
