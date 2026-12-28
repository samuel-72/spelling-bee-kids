import { useCallback, useEffect, useRef, useState } from 'react';
import { getSyllableIndexForChar, isTrickyIndex, type SpellingWord } from '../data/words';
import { SoundFX, speakLetter, speakText, stopSpeaking } from '../utils/audio';

interface LetterAnimatorProps {
  word: SpellingWord;
  soundEnabled: boolean;
  speechRate: number;
}

export function LetterAnimator({ word, soundEnabled, speechRate }: LetterAnimatorProps) {
  const letters = word.word.toLowerCase().split('');
  const [revealedCount, setRevealedCount] = useState(letters.length);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [justRevealedIndex, setJustRevealedIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [slowMode, setSlowMode] = useState(true);
  const [showSyllables, setShowSyllables] = useState(true);
  const [speakEach, setSpeakEach] = useState(true);
  const timerRef = useRef<number | null>(null);
  const runIdRef = useRef(0);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stopAnimation = useCallback(() => {
    runIdRef.current += 1;
    clearTimer();
    stopSpeaking();
    setIsPlaying(false);
    setActiveIndex(null);
  }, [clearTimer]);

  // Reset cleanly when word changes
  useEffect(() => {
    stopAnimation();
    setRevealedCount(letters.length);
    setJustRevealedIndex(null);
    return () => {
      stopAnimation();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word.id]);

  const runStep = useCallback(
    (idx: number, runId: number) => {
      if (runId !== runIdRef.current) return;

      if (idx >= letters.length) {
        setIsPlaying(false);
        setActiveIndex(null);
        SoundFX.correct(soundEnabled);
        if (speakEach) {
          timerRef.current = window.setTimeout(() => {
            if (runId !== runIdRef.current) return;
            speakText(word.word.toLowerCase(), { rate: Math.min(0.82, speechRate) });
          }, 420);
        }
        return;
      }

      setRevealedCount(idx + 1);
      setActiveIndex(idx);
      setJustRevealedIndex(idx);
      SoundFX.letter(soundEnabled, idx);

      const pauseAfterMs = slowMode ? 900 : 520;
      const letterVoiceRate = slowMode ? 0.56 : 0.72;

      const scheduleNext = () => {
        if (runId !== runIdRef.current) return;
        timerRef.current = window.setTimeout(() => {
          runStep(idx + 1, runId);
        }, pauseAfterMs);
      };

      if (speakEach) {
        // Wait for the browser to finish enunciating this letter BEFORE counting the pause!
        speakLetter(letters[idx], letterVoiceRate, scheduleNext);
      } else {
        timerRef.current = window.setTimeout(() => {
          runStep(idx + 1, runId);
        }, slowMode ? 1200 : 750);
      }
    },
    [letters, slowMode, soundEnabled, speakEach, speechRate, word.word],
  );

  const startFrom = useCallback(
    (startIndex: number) => {
      stopAnimation();
      const myRun = runIdRef.current;
      setIsPlaying(true);
      setRevealedCount(startIndex);
      runStep(startIndex, myRun);
    },
    [runStep, stopAnimation],
  );

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopAnimation();
    } else if (revealedCount >= letters.length) {
      startFrom(0);
    } else {
      startFrom(revealedCount);
    }
  };

  const handleStep = (delta: number) => {
    stopAnimation();
    const current = activeIndex ?? revealedCount - 1;
    const next = Math.max(0, Math.min(letters.length - 1, current + delta));
    setRevealedCount(next + 1);
    setActiveIndex(next);
    setJustRevealedIndex(next);
    SoundFX.letter(soundEnabled, next);
    speakLetter(letters[next], slowMode ? 0.56 : 0.72);
  };

  const handleTileClick = (idx: number) => {
    stopAnimation();
    setRevealedCount((c) => Math.max(c, idx + 1));
    setActiveIndex(idx);
    setJustRevealedIndex(idx);
    SoundFX.letter(soundEnabled, idx);
    speakLetter(letters[idx], slowMode ? 0.56 : 0.72);
  };

  const statusText = isPlaying
    ? `Letter ${(activeIndex ?? 0) + 1} of ${letters.length}`
    : revealedCount === 0
      ? 'Ready to spell!'
      : revealedCount >= letters.length
        ? `${letters.length} letters complete!`
        : `Showing ${revealedCount} of ${letters.length}`;

  return (
    <section className="animator-panel" aria-label="Interactive letter-by-letter spelling">
      <div className="animator-head">
        <h3 className="animator-title">✨ Interactive Letter-by-Letter Reader</h3>
        <span className="animator-status" aria-live="polite">
          {statusText}
        </span>
      </div>

      <div className="letter-stage" role="group" aria-label={`Letters of ${word.word}`}>
        {letters.map((char, idx) => {
          const revealed = idx < revealedCount;
          const active = activeIndex === idx;
          const justRevealed = justRevealedIndex === idx;
          const tricky = isTrickyIndex(word, idx);
          const sylIdx = getSyllableIndexForChar(word, idx) % 5;

          const classes = [
            'letter-tile',
            showSyllables ? `syllable-${sylIdx}` : '',
            revealed ? 'is-revealed' : '',
            active ? 'is-active' : '',
            justRevealed ? 'is-just-revealed' : '',
            tricky ? 'is-tricky' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <div key={`${word.id}-${idx}`} className="letter-slot">
              <button
                type="button"
                className={classes}
                onClick={() => handleTileClick(idx)}
                aria-label={
                  revealed
                    ? `Letter ${idx + 1}: ${char}${tricky ? ', tricky letter' : ''}. Tap to hear.`
                    : `Hidden letter ${idx + 1}. Tap to reveal.`
                }
              >
                {tricky && revealed && (
                  <span className="letter-tricky-dot" aria-hidden="true">
                    ⭐
                  </span>
                )}
                <span>{revealed ? char : '•'}</span>
              </button>
              <span className="letter-index" aria-hidden="true">
                {idx + 1}
              </span>
            </div>
          );
        })}
      </div>

      <div className="animator-controls">
        <button type="button" className="btn btn-honey" onClick={handleTogglePlay}>
          {isPlaying ? '⏸ Pause' : revealedCount >= letters.length ? '▶️ Play Spelling' : '▶️ Resume'}
        </button>
        <button type="button" className="btn btn-glass" onClick={() => startFrom(0)}>
          ↺ Replay
        </button>
        <button
          type="button"
          className="btn btn-glass btn-icon"
          onClick={() => handleStep(-1)}
          aria-label="Previous letter"
        >
          ◀
        </button>
        <button
          type="button"
          className="btn btn-glass btn-icon"
          onClick={() => handleStep(1)}
          aria-label="Next letter"
        >
          ▶
        </button>
        <button
          type="button"
          className="btn btn-soft"
          aria-pressed={slowMode}
          onClick={() => setSlowMode((s) => !s)}
        >
          {slowMode ? '🐢 Extra Slow' : '🙂 Steady Pace'}
        </button>
        <button
          type="button"
          className="btn btn-soft"
          aria-pressed={showSyllables}
          onClick={() => setShowSyllables((s) => !s)}
        >
          🎨 Syllable Colors
        </button>
        <button
          type="button"
          className="btn btn-soft"
          aria-pressed={speakEach}
          onClick={() => setSpeakEach((s) => !s)}
        >
          {speakEach ? '🔊 Speak Letters' : '🔇 Muted Letters'}
        </button>
      </div>

      {word.trickySpots.length > 0 && (
        <div className="tricky-notes" aria-label="Tricky spelling spots">
          {word.trickySpots.map((spot, i) => (
            <span key={i} className="tricky-pill">
              ⭐ {spot.note}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
