import { useEffect, useState } from 'react';
import { WORDS, type SpellingWord } from '../data/words';
import { useAppStore, type WordMode } from '../stores/appStore';
import { SoundFX, speakText, stopSpeaking } from '../utils/audio';
import { CelebrationDialog } from './CelebrationDialog';
import { AnimatedActionCard } from './AnimatedActionCard';
import { LetterAnimator } from './LetterAnimator';
import { PracticeGame } from './PracticeGame';

interface WordScreenProps {
  word: SpellingWord;
  mode: WordMode;
  onModeChange: (mode: WordMode) => void;
  onNavigateWord: (wordId: string) => void;
  onBackHome: () => void;
}

export function WordScreen({
  word,
  mode,
  onModeChange,
  onNavigateWord,
  onBackHome,
}: WordScreenProps) {
  const { soundEnabled, speechRate, markLearned, completeWordChallenge, wordsProgress } = useAppStore();
  const [actionGifPaused, setActionGifPaused] = useState(false);
  const [spellingGifPaused, setSpellingGifPaused] = useState(false);
  const [celebration, setCelebration] = useState<{
    open: boolean;
    stars: number;
    xpEarned: number;
    leveledUp: boolean;
  }>({ open: false, stars: 3, xpEarned: 0, leveledUp: false });

  const idx = WORDS.findIndex((w) => w.id === word.id);
  const prevWord = WORDS[(idx - 1 + WORDS.length) % WORDS.length];
  const nextWord = WORDS[(idx + 1) % WORDS.length];
  const progress = wordsProgress[word.id];

  useEffect(() => {
    markLearned(word.id);
    setActionGifPaused(false);
    setSpellingGifPaused(false);
    setCelebration((c) => ({ ...c, open: false }));
    document.title = `${word.word} | Spell Bee Kids`;
    return () => {
      stopSpeaking();
    };
  }, [word.id, word.word, markLearned]);

  const handleComplete = (stars: number, timeSec: number) => {
    const result = completeWordChallenge(word.id, stars, timeSec);
    setCelebration({
      open: true,
      stars,
      xpEarned: result.xpEarned,
      leveledUp: result.leveledUp,
    });
  };

  return (
    <div className="app-shell">
      <nav className="word-screen-nav" aria-label="Word navigation">
        <div className="nav-group">
          <button
            type="button"
            className="btn btn-glass"
            onClick={() => {
              stopSpeaking();
              SoundFX.pop(soundEnabled);
              onBackHome();
            }}
          >
            ← Back to Hive
          </button>
          <span className="word-counter-pill">
            Word #{word.number} ({idx + 1}/{WORDS.length})
          </span>
        </div>

        <div className="nav-group">
          <button
            type="button"
            className="btn btn-glass"
            onClick={() => {
              SoundFX.pop(soundEnabled);
              onNavigateWord(prevWord.id);
            }}
            aria-label={`Previous word: ${prevWord.word}`}
          >
            ◀ Prev
          </button>
          <button
            type="button"
            className="btn btn-honey"
            onClick={() => {
              SoundFX.pop(soundEnabled);
              onNavigateWord(nextWord.id);
            }}
            aria-label={`Next word: ${nextWord.word}`}
          >
            Next ▶
          </button>
        </div>
      </nav>

      <div className="mode-tabs" role="tablist" aria-label="Learning mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'learn'}
          className="mode-tab"
          onClick={() => {
            SoundFX.pop(soundEnabled);
            onModeChange('learn');
          }}
        >
          📖 Learn &amp; Watch
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'practice'}
          className="mode-tab"
          onClick={() => {
            SoundFX.pop(soundEnabled);
            onModeChange('practice');
          }}
        >
          🎮 Spell Practice
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'quiz'}
          className="mode-tab"
          onClick={() => {
            SoundFX.pop(soundEnabled);
            onModeChange('quiz');
          }}
        >
          ⚡ Fastest Buzz
        </button>
      </div>

      <main className="stage-card">
        {mode === 'learn' ? (
          <>
            {/* 1. Word & Pronunciation Header */}
            <section
              className="word-hero"
              style={{ '--word-color': word.color } as React.CSSProperties}
              aria-label="Pronunciation guide"
            >
              <div className="word-hero-title">
                <div className="word-hero-meta">
                  <span className="word-num-badge">#{word.number}</span>
                  <span className="word-num-badge">Page {word.page}</span>
                  <span>{word.partOfSpeech}</span>
                  {word.alt && (
                    <span className="word-num-badge">or “{word.alt}”</span>
                  )}
                  <span className={`diff-badge diff-${word.difficulty}`}>{word.difficulty}</span>
                  {progress?.stars ? (
                    <span aria-label={`${progress.stars} stars earned`}>
                      {'⭐'.repeat(progress.stars)}
                    </span>
                  ) : null}
                </div>

                <h1 className="word-hero-word">
                  <span aria-hidden="true" style={{ marginRight: '0.35rem' }}>
                    {word.emoji}
                  </span>
                  {word.word}
                </h1>

                <div className="word-phonetics">
                  <span className="phonetic-pill">{word.pronunciation}</span>
                  {word.ipa && <span className="ipa-pill">{word.ipa}</span>}
                </div>

                <div className="syllables-strip" role="group" aria-label="Tap any syllable to hear it">
                  {word.syllables.map((syl, sIdx) => (
                    <span key={`${word.id}-syl-${sIdx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      {sIdx > 0 && (
                        <span className="syllable-dot" aria-hidden="true">
                          ·
                        </span>
                      )}
                      <button
                        type="button"
                        className={`syllable-chip syllable-${sIdx % 5}`}
                        onClick={() => speakText(syl, { rate: 0.78 })}
                        aria-label={`Hear syllable ${syl}`}
                      >
                        {syl}
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="audio-controls">
                <button
                  type="button"
                  className="btn btn-honey btn-lg"
                  onClick={() => {
                    SoundFX.pop(soundEnabled);
                    speakText(word.word, { rate: speechRate });
                  }}
                >
                  🔊 Say Word
                </button>
                <button
                  type="button"
                  className="btn btn-soft"
                  onClick={() => speakText(word.word, { rate: 0.6 })}
                >
                  🐢 Slow
                </button>
                <button
                  type="button"
                  className="btn btn-soft"
                  onClick={() =>
                    speakText(`${word.word}. ${word.kidDefinition} Example: ${word.exampleSentence}`, {
                      rate: 0.9,
                    })
                  }
                >
                  💬 Hear Story
                </button>
              </div>
            </section>

            {/* 2. Dual Looping GIFs: Action GIF + Letter-by-Letter Spelling GIF */}
            <section className="media-duo" aria-label="Action GIF and spelling animation GIF">
              <figure className="media-frame">
                <div className="media-frame-head">
                  <span className="media-badge is-gif">🎞️ What It Is</span>
                  <button
                    type="button"
                    className="btn btn-soft"
                    style={{ minBlockSize: '2.15rem', padding: '0.2rem 0.7rem', fontSize: '0.82rem' }}
                    onClick={() => setActionGifPaused((p) => !p)}
                  >
                    {actionGifPaused ? '▶️ Play' : '⏸ Pause'}
                  </button>
                </div>
                <div className="media-aspect">
                  {word.hasCustomArt && word.gifSrc ? (
                    <img
                      className="media-img"
                      src={actionGifPaused ? word.imageSrc : word.gifSrc}
                      alt={word.gifAlt}
                      width={512}
                      height={512}
                      fetchPriority="high"
                    />
                  ) : (
                    <AnimatedActionCard word={word} paused={actionGifPaused} />
                  )}
                  {actionGifPaused && <span className="media-pause-tag">Paused</span>}
                </div>
                <figcaption className="media-caption">{word.gifCaption}</figcaption>
              </figure>

              <figure className="media-frame">
                <div className="media-frame-head">
                  <span className="media-badge is-spelling">🔤 Spelling GIF</span>
                  <button
                    type="button"
                    className="btn btn-soft"
                    style={{ minBlockSize: '2.15rem', padding: '0.2rem 0.7rem', fontSize: '0.82rem' }}
                    onClick={() => setSpellingGifPaused((p) => !p)}
                  >
                    {spellingGifPaused ? '▶️ Play' : '⏸ Pause'}
                  </button>
                </div>
                <div className="media-aspect is-spelling-canvas">
                  <img
                    className="media-img is-contain"
                    src={spellingGifPaused ? word.spellingStillSrc : word.spellingGifSrc}
                    alt={`Looping animation spelling ${word.word} one letter at a time`}
                    width={640}
                    height={360}
                  />
                  {spellingGifPaused && <span className="media-pause-tag">Paused</span>}
                </div>
                <figcaption className="media-caption">
                  Loops one letter at a time: {word.word.toLowerCase().split('').join(' · ')}
                </figcaption>
              </figure>
            </section>

            {/* 3. Letter-by-Letter Spelling Animation */}
            <LetterAnimator
              word={word}
              soundEnabled={soundEnabled}
              speechRate={speechRate}
            />

            {/* 4. Kid-friendly meaning & memory tip */}
            <section className="info-grid" aria-label="Meaning and spelling tip">
              <div className="info-box">
                <h3>💡 What Does It Mean?</h3>
                <p>{word.kidDefinition}</p>
                <p className="info-sentence">“{word.exampleSentence}”</p>
              </div>
              <div className="info-box is-tip">
                <h3>🧠 Super Spelling Trick!</h3>
                <p>{word.spellingTip}</p>
              </div>
            </section>

            <details className="official-details">
              <summary>📖 Show Official Page {word.page} Bee Definition (for grown-ups)</summary>
              <p>
                <strong>{word.word}</strong> ({word.partOfSpeech}): {word.officialDefinition}
                {word.alt ? ` (Also accepted: ${word.alt})` : ''}
              </p>
            </details>

            <div className="cta-row">
              <button
                type="button"
                className="btn btn-mint btn-lg"
                onClick={() => {
                  SoundFX.pop(soundEnabled);
                  onModeChange('practice');
                }}
              >
                🎮 Practice Spelling!
              </button>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => {
                  SoundFX.pop(soundEnabled);
                  onModeChange('quiz');
                }}
              >
                ⚡ Fastest Buzz Challenge!
              </button>
            </div>
          </>
        ) : (
          <PracticeGame
            word={word}
            mode={mode}
            soundEnabled={soundEnabled}
            speechRate={speechRate}
            onComplete={handleComplete}
          />
        )}
      </main>

      <CelebrationDialog
        open={celebration.open}
        word={word.word}
        stars={celebration.stars}
        xpEarned={celebration.xpEarned}
        leveledUp={celebration.leveledUp}
        onReplay={() => {
          setCelebration((c) => ({ ...c, open: false }));
          onModeChange(mode === 'quiz' ? 'practice' : mode);
        }}
        onNext={() => {
          setCelebration((c) => ({ ...c, open: false }));
          onNavigateWord(nextWord.id);
        }}
        onHome={() => {
          setCelebration((c) => ({ ...c, open: false }));
          onBackHome();
        }}
      />
    </div>
  );
}
