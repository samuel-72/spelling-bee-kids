import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { SpellingWord } from '../data/words';
import { SoundFX, speakLetter, speakText, stopSpeaking } from '../utils/audio';

interface PracticeGameProps {
  word: SpellingWord;
  mode: 'practice' | 'quiz';
  soundEnabled: boolean;
  speechRate: number;
  onComplete: (stars: number, timeSec: number) => void;
}

interface BankTile {
  id: string;
  char: string;
}

const QWERTY_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

const EXTRA_LETTERS = ['a', 'e', 'i', 'o', 'u', 's', 't', 'r', 'n', 'l', 'c', 'h', 'p', 'd'];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildBank(word: string): BankTile[] {
  const tiles: BankTile[] = word.split('').map((char, idx) => ({
    id: `w-${idx}-${char}`,
    char,
  }));
  // Add 3 gentle distractor tiles for Practice mode
  const lower = word.toLowerCase();
  const candidates = shuffle(EXTRA_LETTERS.filter((l) => !lower.includes(l))).slice(0, 3);
  candidates.forEach((char, idx) => {
    tiles.push({ id: `x-${idx}-${char}`, char });
  });
  return shuffle(tiles);
}

export function PracticeGame({
  word,
  mode,
  soundEnabled,
  speechRate,
  onComplete,
}: PracticeGameProps) {
  const target = word.word;
  const isQuiz = mode === 'quiz';
  const QUIZ_SECONDS = Math.max(45, target.length * 6);

  const [typed, setTyped] = useState<string[]>([]);
  const [usedTileIds, setUsedTileIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showPictureClue, setShowPictureClue] = useState(!isQuiz);
  const [useTimer, setUseTimer] = useState(isQuiz);
  const [secondsLeft, setSecondsLeft] = useState(QUIZ_SECONDS);
  const [shake, setShake] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'warn' | 'err'; text: string } | null>(null);
  const startedAtRef = useRef<number>(Date.now());
  const completedRef = useRef(false);

  const bank = useMemo(() => buildBank(target), [target]);

  const resetRound = useCallback(() => {
    setTyped([]);
    setUsedTileIds([]);
    setMistakes(0);
    setHintsUsed(0);
    setSecondsLeft(QUIZ_SECONDS);
    setFeedback(null);
    setShake(false);
    setShowPictureClue(!isQuiz);
    setUseTimer(isQuiz);
    startedAtRef.current = Date.now();
    completedRef.current = false;
  }, [QUIZ_SECONDS, isQuiz]);

  useEffect(() => {
    resetRound();
    speakText(word.word, { rate: speechRate });
    return () => stopSpeaking();
  }, [word.id, mode, resetRound, speechRate, word.word]);

  // Countdown timer in Fastest Buzz mode
  useEffect(() => {
    if (!useTimer || completedRef.current) return;
    if (secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [useTimer, secondsLeft]);

  const submitLetter = useCallback(
    (char: string, tileId?: string) => {
      if (completedRef.current) return;
      const idx = typed.length;
      if (idx >= target.length) return;

      const expected = target[idx];
      // Tolerant match for lowercase, accented letters (ñ/n), and hyphens
      const normalize = (ch: string) =>
        ch.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const altTarget = word.alt && idx < word.alt.length ? word.alt[idx] : null;
      const matches =
        normalize(char) === normalize(expected) ||
        (altTarget !== null && normalize(char) === normalize(altTarget));
      if (matches) {
        const nextTyped = [...typed, expected];
        setTyped(nextTyped);
        if (tileId) {
          setUsedTileIds((prev) => [...prev, tileId]);
        }
        SoundFX.letter(soundEnabled, idx);
        setFeedback({ kind: 'ok', text: `Yay! "${expected}" is right!` });

        if (nextTyped.length === target.length) {
          completedRef.current = true;
          const elapsedSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
          const totalPenalties = mistakes + hintsUsed;
          const stars = totalPenalties === 0 ? 3 : totalPenalties <= 2 ? 2 : 1;
          SoundFX.celebrate(soundEnabled);
          setFeedback({ kind: 'ok', text: `🎉 Amazing! You spelled ${target}!` });
          window.setTimeout(() => {
            onComplete(stars, elapsedSec);
          }, 420);
        }
      } else {
        setMistakes((m) => m + 1);
        setShake(true);
        SoundFX.wrong(soundEnabled);
        setFeedback({
          kind: 'warn',
          text: `Oops! "${char.toLowerCase()}" doesn't go there — try again!`,
        });
        window.setTimeout(() => setShake(false), 380);
      }
    },
    [hintsUsed, mistakes, onComplete, soundEnabled, target, typed],
  );

  // Support physical keyboard input for kids using a laptop!
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key.length === 1 && /^[a-zA-ZñÑ-]$/.test(e.key)) {
        // In practice mode, try matching an unused bank tile
        if (!isQuiz) {
          const match = bank.find(
            (t) => !usedTileIds.includes(t.id) && t.char.toLowerCase() === e.key.toLowerCase(),
          );
          if (match) {
            submitLetter(match.char, match.id);
            return;
          }
        }
        submitLetter(e.key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bank, isQuiz, submitLetter, usedTileIds]);

  const handleHint = () => {
    if (completedRef.current) return;
    const idx = typed.length;
    if (idx >= target.length) return;
    const expected = target[idx];
    setHintsUsed((h) => h + 1);
    const matchingTile = !isQuiz
      ? bank.find((t) => !usedTileIds.includes(t.id) && t.char.toLowerCase() === expected.toLowerCase())
      : undefined;
    speakLetter(expected, speechRate);
    submitLetter(expected, matchingTile?.id);
    setFeedback({ kind: 'ok', text: `💡 Hint used! Next letter is "${expected}"` });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div className="game-header">
        <div>
          <h2 style={{ fontSize: '1.35rem', color: '#1e1b4b' }}>
            {isQuiz ? '⚡ Fastest Buzz Challenge' : '🎮 Guided Spelling Practice'}
          </h2>
          <p style={{ fontSize: '0.92rem', color: '#475569', fontWeight: 700 }}>
            {isQuiz
              ? 'Listen carefully and type or tap every letter!'
              : 'Tap the letter tiles in order to build the word!'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {isQuiz && (
            <>
              <button
                type="button"
                className="btn btn-soft"
                aria-pressed={useTimer}
                onClick={() => setUseTimer((t) => !t)}
              >
                {useTimer ? '⏱ Timer On' : '🧘 Zen Mode'}
              </button>
              {useTimer && (
                <span className={`game-timer-pill${secondsLeft <= 10 ? ' is-low' : ''}`} aria-live="off">
                  ⏱ {secondsLeft}s
                </span>
              )}
            </>
          )}
          <span className="word-num-badge" style={{ padding: '0.4rem 0.85rem', fontWeight: 800 }}>
            {typed.length}/{target.length} letters
          </span>
        </div>
      </div>

      <div className="game-clue-area">
        {showPictureClue ? (
          word.hasCustomArt && (isQuiz ? word.gifSrc : word.imageSrc) ? (
            <img
              className="clue-thumb"
              src={isQuiz ? word.gifSrc : word.imageSrc}
              alt={word.imageAlt}
              width={104}
              height={104}
            />
          ) : (
            <div
              className="clue-thumb clue-thumb-emoji"
              style={
                {
                  '--thumb-a': word.color,
                  '--thumb-b': word.colorDark,
                } as React.CSSProperties
              }
              aria-hidden="true"
            >
              {word.emoji}
            </div>
          )
        ) : (
          <div className="clue-thumb-hidden" aria-hidden="true">
            🎧
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <p style={{ fontWeight: 800, color: '#1e293b', fontSize: '1.02rem' }}>
            {word.kidDefinition}
          </p>
          <p style={{ fontWeight: 700, color: '#475569', fontSize: '0.9rem' }}>
            <em>{word.partOfSpeech}</em> · {word.syllables.length} syllables
          </p>
          <div className="audio-controls">
            <button
              type="button"
              className="btn btn-honey"
              onClick={() => speakText(word.word, { rate: speechRate })}
            >
              🔊 Hear Word
            </button>
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => speakText(word.word, { rate: 0.62 })}
            >
              🐢 Slow
            </button>
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => speakText(word.kidDefinition, { rate: 0.92 })}
            >
              💬 Meaning
            </button>
            <button
              type="button"
              className="btn btn-soft"
              aria-pressed={showPictureClue}
              onClick={() => setShowPictureClue((v) => !v)}
            >
              {showPictureClue ? '🙈 Hide Picture' : '🖼️ Show Picture'}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`answer-slots${shake ? ' animate-shake' : ''}`}
        role="group"
        aria-label={`Word progress: ${typed.length} of ${target.length} letters filled`}
      >
        {target.split('').map((_, idx) => {
          const filled = idx < typed.length;
          const isCurrent = idx === typed.length;
          return (
            <div
              key={idx}
              className={`answer-slot${filled ? ' is-filled' : ''}${isCurrent ? ' is-current' : ''}`}
              aria-hidden="true"
            >
              {filled ? typed[idx] : isCurrent ? '_' : ''}
            </div>
          );
        })}
      </div>

      <div
        className={`feedback-banner${
          feedback ? (feedback.kind === 'ok' ? ' is-ok' : feedback.kind === 'warn' ? ' is-warn' : ' is-err') : ''
        }`}
        aria-live="polite"
      >
        {feedback ? feedback.text : isQuiz ? 'Tap letters below or type on your keyboard!' : 'Pick the first letter tile!'}
      </div>

      {!isQuiz ? (
        <div className="tile-bank" role="group" aria-label="Letter tile bank">
          {bank.map((tile) => {
            const used = usedTileIds.includes(tile.id);
            return (
              <button
                key={tile.id}
                type="button"
                className="bank-tile"
                disabled={used}
                onClick={() => submitLetter(tile.char, tile.id)}
              >
                {tile.char}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="qwerty-rows" role="group" aria-label="On-screen spelling keyboard">
          {QWERTY_ROWS.map((row, rIdx) => (
            <div key={rIdx} className="qwerty-row">
              {row.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  className="key-btn"
                  onClick={() => submitLetter(letter)}
                >
                  {letter}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      <div className="animator-controls">
        <button type="button" className="btn btn-primary" onClick={handleHint}>
          💡 Give Me Next Letter
        </button>
        <button type="button" className="btn btn-soft" onClick={resetRound}>
          ↺ Start Over
        </button>
      </div>

      <p style={{ textAlign: 'center', fontSize: '0.88rem', color: '#64748b', fontWeight: 700 }}>
        Memory Tip: {word.spellingTip}
      </p>
    </div>
  );
}
