import { formatMinutes } from '../lib/format';

type Props = {
  title: string;
  remainingSec: number;
  onSubmit: () => void;
  submitDisabled?: boolean;
  submitLabel?: string;
};

export default function Header({
  title,
  remainingSec,
  onSubmit,
  submitDisabled,
  submitLabel = 'SUBMIT',
}: Props) {
  const lowTime = remainingSec <= 60;
  return (
    <div className="flex items-center justify-between bg-gray-200 px-6 py-3 border-b border-gray-300">
      <h1 className="text-celpipNavy text-lg font-semibold">{title}</h1>
      <div className="flex items-center gap-4">
        <span className="text-celpipNavy text-sm">
          Time remaining:{' '}
          <span
            className={
              lowTime
                ? 'font-bold text-celpipRed'
                : 'font-bold text-celpipNavy'
            }
          >
            {formatMinutes(remainingSec)}
          </span>
        </span>
        <button
          type="button"
          onClick={onSubmit}
          disabled={submitDisabled}
          className="bg-celpipBlue hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-4 py-1.5 rounded text-sm"
        >
          {submitLabel}
        </button>
      </div>
    </div>
  );
}
