import { useMemo, useState } from 'react';
import { WORDS, type DifficultyLevel, type SpellingWord } from '../data/words';
import { getLevelInfo, useAppStore } from '../stores/appStore';
import { SoundFX } from '../utils/audio';

type FilterKind = 'all' | 'todo' | 'starred' | DifficultyLevel;

interface HomeScreenProps {
  onSelectWord: (wordId: string, startMode?: 'learn' | 'practice' | 'quiz') => void;
  onOpenSettings: () => void;
}

export function HomeScreen({ onSelectWord, onOpenSettings }: HomeScreenProps) {
  const { playerName, totalXP, streak, wordsProgress, soundEnabled } = useAppStore();
  const [filter, setFilter] = useState<FilterKind>('all');
  const [hideSpelling, setHideSpelling] = useState(false);

  const { level, xpInLevel, xpPerLevel } = getLevelInfo(totalXP);

  const masteredCount = useMemo(
    () => WORDS.filter((w) => (wordsProgress[w.id]?.stars ?? 0) > 0).length,
    [wordsProgress],
  );
  const totalStars = useMemo(
    () => WORDS.reduce((acc, w) => acc + (wordsProgress[w.id]?.stars ?? 0), 0),
    [wordsProgress],
  );
  const learnedCount = useMemo(
    () => WORDS.filter((w) => wordsProgress[w.id]?.learned).length,
    [wordsProgress],
  );

  const filteredWords = useMemo(() => {
    return WORDS.filter((w) => {
      const p = wordsProgress[w.id];
      if (filter === 'todo') return !p || p.stars === 0;
      if (filter === 'starred') return (p?.stars ?? 0) > 0;
      if (filter === 'easy' || filter === 'medium' || filter === 'challenge') {
        return w.difficulty === filter;
      }
      return true;
    });
  }, [filter, wordsProgress]);

  const handleRandomQuiz = () => {
    SoundFX.pop(soundEnabled);
    const pool = WORDS.filter((w) => (wordsProgress[w.id]?.stars ?? 0) < 3);
    const pick = (pool.length ? pool : WORDS)[Math.floor(Math.random() * (pool.length || WORDS.length))];
    onSelectWord(pick.id, 'quiz');
  };

  return (
    <div className="app-shell">
      <a href="#word-grid-heading" className="skip-link">
        Skip to word list
      </a>

      <header className="hive-header">
        <div className="hive-header-top">
          <div>
            <h1 className="greeting-title">Hello, {playerName || 'Bee Champ'}! 🐝</h1>
            <p className="greeting-sub">Page 15 Spelling Bee Study List · 19 fun words to master!</p>
          </div>
          <div className="header-actions">
            <button type="button" className="btn btn-honey" onClick={handleRandomQuiz}>
              ⚡ Mystery Buzz
            </button>
            <button
              type="button"
              className="btn btn-glass btn-icon"
              onClick={onOpenSettings}
              aria-label="Open settings"
            >
              ⚙️
            </button>
          </div>
        </div>

        <div className="stats-row" aria-label="Your spelling stats">
          <div className="stat-pill">
            <span className="stat-pill-icon" aria-hidden="true">⭐</span>
            <div>
              <div className="stat-pill-value">{totalStars}/57</div>
              <div className="stat-pill-label">Stars</div>
            </div>
          </div>
          <div className="stat-pill">
            <span className="stat-pill-icon" aria-hidden="true">🏆</span>
            <div>
              <div className="stat-pill-value">Lv. {level}</div>
              <div className="stat-pill-label">{totalXP} XP</div>
            </div>
          </div>
          <div className="stat-pill">
            <span className="stat-pill-icon" aria-hidden="true">🔥</span>
            <div>
              <div className="stat-pill-value">{streak}</div>
              <div className="stat-pill-label">Day Streak</div>
            </div>
          </div>
          <div className="stat-pill">
            <span className="stat-pill-icon" aria-hidden="true">📚</span>
            <div>
              <div className="stat-pill-value">{masteredCount}/{WORDS.length}</div>
              <div className="stat-pill-label">Mastered ({learnedCount} seen)</div>
            </div>
          </div>
        </div>

        <div className="xp-bar-wrap">
          <div className="xp-bar-meta">
            <span>Level {level} Honey Progress</span>
            <span>{xpInLevel} / {xpPerLevel} XP</span>
          </div>
          <div
            className="xp-track"
            role="progressbar"
            aria-label="XP progress to next level"
            aria-valuenow={xpInLevel}
            aria-valuemin={0}
            aria-valuemax={xpPerLevel}
          >
            <div className="xp-fill" style={{ width: `${Math.min(100, (xpInLevel / xpPerLevel) * 100)}%` }} />
          </div>
        </div>
      </header>

      <main>
        <h2 id="word-grid-heading" tabIndex={-1} style={{ position: 'absolute', left: '-9999px' }}>
          Choose a Spelling Bee Word
        </h2>

        <div className="home-toolbar">
          <div className="filter-group" role="group" aria-label="Filter words">
            {(
              [
                ['all', `All (${WORDS.length})`],
                ['todo', 'To Practice'],
                ['starred', 'Starred ⭐'],
                ['easy', 'Easy'],
                ['medium', 'Medium'],
                ['challenge', 'Challenge'],
              ] as [FilterKind, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className="filter-btn"
                aria-pressed={filter === key}
                onClick={() => {
                  SoundFX.pop(soundEnabled);
                  setFilter(key);
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="toolbar-right">
            <button
              type="button"
              className="btn btn-glass"
              aria-pressed={hideSpelling}
              onClick={() => {
                SoundFX.pop(soundEnabled);
                setHideSpelling((h) => !h);
              }}
            >
              {hideSpelling ? '👁️ Show Words' : '🙈 Quiz Mode'}
            </button>
          </div>
        </div>

        <ul className="word-grid">
          {filteredWords.map((word) => (
            <WordGridItem
              key={word.id}
              word={word}
              stars={wordsProgress[word.id]?.stars ?? 0}
              learned={Boolean(wordsProgress[word.id]?.learned)}
              hideSpelling={hideSpelling}
              onClick={() => {
                SoundFX.pop(soundEnabled);
                onSelectWord(word.id, 'learn');
              }}
            />
          ))}
        </ul>

        {filteredWords.length === 0 && (
          <div
            style={{
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '1.5rem',
              padding: '2rem',
              textAlign: 'center',
              fontWeight: 800,
              color: '#312e81',
              marginTop: '1rem',
            }}
          >
            No words in this filter yet — keep buzzing! 🐝
          </div>
        )}
      </main>

      <footer className="footer-note">
        Scripps 2026–2027 School Spelling Bee Study List · Page 15 (Words 267–285) · Local Practice App
      </footer>
    </div>
  );
}

function WordGridItem({
  word,
  stars,
  learned,
  hideSpelling,
  onClick,
}: {
  word: SpellingWord;
  stars: number;
  learned: boolean;
  hideSpelling: boolean;
  onClick: () => void;
}) {
  const maskedWord = `${word.word[0]}${' • '.repeat(Math.min(5, word.word.length - 1))}`;
  return (
    <li>
      <button
        type="button"
        className="word-card"
        style={{ '--card-accent': word.color } as React.CSSProperties}
        onClick={onClick}
        aria-label={`Word ${word.number}: ${hideSpelling ? 'hidden word' : word.word}, ${stars} of 3 stars`}
      >
        <div className="word-card-top">
          <span className="word-num-badge">#{word.number}</span>
          <span className={`diff-badge diff-${word.difficulty}`}>{word.difficulty}</span>
        </div>

        <div className="word-card-thumb-wrap">
          <img
            className="word-card-thumb"
            src={word.imageSrc}
            alt={word.imageAlt}
            loading="lazy"
            width={240}
            height={240}
          />
          {learned && (
            <span className="word-card-check" aria-hidden="true">
              ✓ Seen
            </span>
          )}
        </div>

        <div className={`word-card-name${hideSpelling ? ' is-hidden' : ''}`}>
          {hideSpelling ? maskedWord : word.word}
        </div>
        <div className="word-card-pos">{word.partOfSpeech}</div>

        <div className="word-card-stars" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <span key={n} className={n <= stars ? '' : 'star-off'}>
              {n <= stars ? '⭐' : '☆'}
            </span>
          ))}
        </div>
      </button>
    </li>
  );
}
