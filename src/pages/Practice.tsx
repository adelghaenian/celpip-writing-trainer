import { useCallback, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import PromptPanel from '../components/PromptPanel';
import WritingPanel from '../components/WritingPanel';
import { useCountdown } from '../hooks/useCountdown';
import { useSpellChecker } from '../hooks/useSpellChecker';
import { countWords } from '../lib/wordCount';
import {
  LOREM_PROMPT_TASK1,
  LOREM_PROMPT_TASK2,
  TASK_DURATION_MIN,
  newId,
  saveAttempt,
  type TaskType,
} from '../lib/storage';

function isValidTask(t: string | undefined): t is TaskType {
  return t === 'task1' || t === 'task2';
}

export default function Practice() {
  const { taskType: param } = useParams<{ taskType: string }>();
  const navigate = useNavigate();
  const taskType: TaskType = isValidTask(param) ? param : 'task1';

  const [promptText, setPromptText] = useState('');
  const [content, setContent] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submittedRef = useRef(false);
  const promptRef = useRef(promptText);
  promptRef.current = promptText;
  const contentRef = useRef(content);
  contentRef.current = content;

  const durationSec = TASK_DURATION_MIN[taskType] * 60;
  const wordCount = useMemo(() => countWords(content), [content]);
  const { misspelled, ready: spellReady, loading: spellLoading } =
    useSpellChecker(content);

  const remainingRef = useRef(durationSec);

  const submit = useCallback(
    (timedOut: boolean) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      setSubmitted(true);
      const id = newId();
      const elapsed = durationSec - remainingRef.current;
      const lorem =
        taskType === 'task1' ? LOREM_PROMPT_TASK1 : LOREM_PROMPT_TASK2;
      const finalPrompt = promptRef.current.trim() || lorem;
      saveAttempt({
        id,
        taskType,
        promptText: finalPrompt,
        content: contentRef.current,
        wordCount: countWords(contentRef.current),
        durationSec: Math.max(0, elapsed),
        timedOut,
        createdAt: new Date().toISOString(),
        notes: '',
      });
      navigate(`/dashboard/${id}`);
    },
    [taskType, durationSec, navigate],
  );

  const { remaining } = useCountdown(durationSec, () => submit(true));
  remainingRef.current = remaining;

  const headerTitle = `Practice Test — ${
    taskType === 'task1'
      ? 'Writing Task 1: Writing an Email'
      : 'Writing Task 2: Responding to Survey Questions'
  }`;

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
        <PromptPanel
          taskType={taskType}
          value={promptText}
          onChange={setPromptText}
          disabled={submitted}
        />
        <WritingPanel
          value={content}
          onChange={setContent}
          wordCount={wordCount}
          disabled={submitted}
          misspelled={misspelled}
          spellReady={spellReady}
          spellLoading={spellLoading}
        />
      </div>
      <div className="bg-gray-200 px-6 py-3 border-t border-gray-300 h-12" />
    </div>
  );
}
