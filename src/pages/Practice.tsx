import { useCallback, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import PromptPanel from '../components/PromptPanel';
import WritingPanel from '../components/WritingPanel';
import { getPrompt } from '../data/prompts';
import { useCountdown } from '../hooks/useCountdown';
import { countWords } from '../lib/wordCount';
import { newId, saveAttempt } from '../lib/storage';

export default function Practice() {
  const { promptId } = useParams<{ taskId: string; promptId: string }>();
  const navigate = useNavigate();
  const prompt = promptId ? getPrompt(promptId) : undefined;

  const [content, setContent] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const submittedRef = useRef(false);
  const contentRef = useRef(content);
  contentRef.current = content;

  const durationSec = (prompt?.durationMin ?? 27) * 60;
  const wordCount = useMemo(() => countWords(content), [content]);

  const submit = useCallback(
    (timedOut: boolean) => {
      if (submittedRef.current || !prompt) return;
      submittedRef.current = true;
      setSubmitted(true);
      const id = newId();
      const elapsed = durationSec - remainingRef.current;
      saveAttempt({
        id,
        taskType: prompt.taskType,
        promptId: prompt.id,
        promptTitle: prompt.title,
        content: contentRef.current,
        wordCount: countWords(contentRef.current),
        durationSec: Math.max(0, elapsed),
        timedOut,
        createdAt: new Date().toISOString(),
        notes: '',
      });
      navigate(`/dashboard/${id}`);
    },
    [prompt, durationSec, navigate],
  );

  const remainingRef = useRef(durationSec);
  const { remaining } = useCountdown(durationSec, () => submit(true));
  remainingRef.current = remaining;

  if (!prompt) {
    return (
      <div className="p-8">
        <p className="text-celpipRed font-semibold">Prompt not found.</p>
      </div>
    );
  }

  const headerTitle = `Practice Test — ${
    prompt.taskType === 'task1' ? 'Writing Task 1' : 'Writing Task 2'
  }: ${prompt.title}`;

  return (
    <div className="h-full flex flex-col">
      <Header
        title={headerTitle}
        remainingSec={remaining}
        onSubmit={() => submit(false)}
        submitDisabled={submitted}
        submitLabel={submitted ? 'SAVED' : 'SUBMIT'}
      />
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 min-h-0">
        <PromptPanel prompt={prompt} />
        <WritingPanel
          prompt={prompt}
          value={content}
          onChange={setContent}
          wordCount={wordCount}
          disabled={submitted}
        />
      </div>
      <div className="bg-gray-200 px-6 py-3 border-t border-gray-300 h-12" />
    </div>
  );
}
