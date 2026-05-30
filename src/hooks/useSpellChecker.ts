import { useEffect, useRef, useState } from 'react';
import nspell from 'nspell';

const AFF_URL = `${import.meta.env.BASE_URL}dict/en.aff`;
const DIC_URL = `${import.meta.env.BASE_URL}dict/en.dic`;

type Spell = ReturnType<typeof nspell>;

export type Misspelling = {
  word: string;
  suggestions: string[];
};

let spellPromise: Promise<Spell> | null = null;

function loadSpell(): Promise<Spell> {
  if (spellPromise) return spellPromise;
  spellPromise = (async () => {
    const [aff, dic] = await Promise.all([
      fetch(AFF_URL).then((r) => r.text()),
      fetch(DIC_URL).then((r) => r.text()),
    ]);
    return nspell(aff, dic);
  })();
  return spellPromise;
}

const TOKEN_RE = /[A-Za-z][A-Za-z']*/g;

export function useSpellChecker(text: string) {
  const [misspelled, setMisspelled] = useState<Misspelling[]>([]);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const spellRef = useRef<Spell | null>(null);
  const textRef = useRef(text);
  textRef.current = text;

  useEffect(() => {
    let cancelled = false;
    loadSpell()
      .then((s) => {
        if (cancelled) return;
        spellRef.current = s;
        setReady(true);
        setLoading(false);
        check(textRef.current);
      })
      .catch((err) => {
        console.error('Spell-check dictionary failed to load', err);
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => check(text), 350);
    return () => window.clearTimeout(id);
  }, [text, ready]);

  function check(input: string) {
    const spell = spellRef.current;
    if (!spell) return;
    const words = input.match(TOKEN_RE) ?? [];
    const seen = new Set<string>();
    const result: Misspelling[] = [];
    for (const w of words) {
      const key = w.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      if (w.length < 2) continue;
      if (!spell.correct(w)) {
        result.push({ word: w, suggestions: spell.suggest(w).slice(0, 4) });
      }
    }
    setMisspelled(result);
  }

  return { misspelled, ready, loading };
}
