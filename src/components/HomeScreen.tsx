import { useMemo, useState } from 'react';
import { PAGES, WORDS, type DifficultyLevel, type SpellingWord } from '../data/words';
import { getLevelInfo, useAppStore } from '../stores/appStore';
import { SoundFX } from '../utils/audio';

type FilterKind = 'all' | 'todo' | 'starred' | DifficultyLevel;

interface HomeScreenProps {
  selectedPage: number; // 0 = all pages
  onPageChange: (page: number) => void;
  onSelectWord: (wordId: string, startMode?: 'learn' | 'practice' | 'quiz') => void;
  onOpenSettings: () => void;
}

export function HomeScreen({
  selectedPage,
  onPageChange,
  onSelectWord,
  onOpenSettings,
}: HomeScreenProps) {
  const { playerName, totalXP, streak, wordsProgress, soundEnabled } = useAppStore();
  const [filter, setFilter] = useState<FilterKind>('all');
  const [search, setSearch] = useState('');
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

  const isSearching = search.trim().length > 0;

  const filteredWords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return WORDS.filter((w) => {
      if (q) {
        const hit =
          w.word.toLowerCase().includes(q) ||
          (w.alt?.toLowerCase().includes(q) ?? false) ||
          String(w.number).includes(q) ||
          w.kidDefinition.toLowerCase().includes(q);
        if (!hit) return false;
      } else if (selectedPage > 0 && filter === 'all') {
        if (w.page !== selectedPage) return false;
      }
      const p = wordsProgress[w.id];
      if (filter === 'todo') return (!p || p.stars === 0) && (selectedPage === 0 || w.page === selectedPage || q);
      if (filter === 'starred') return (p?.stars ?? 0) > 0;
      if (filter === 'easy' || filter === 'medium' || filter === 'challenge') {
        return w.difficulty === filter && (selectedPage === 0 || w.page === selectedPage || q);
      }
      return true;
    });
  }, [filter, search, selectedPage, wordsProgress]);

  const handleRandomQuiz = () => {
    SoundFX.pop(soundEnabled);
    const scope = selectedPage > 0 ? WORDS.filter((w) => w.page === selectedPage) : WORDS;
    const pool = scope.filter((w) => (wordsProgress[w.id]?.stars ?? 0) < 3);
    const pick = (pool.length ? pool : scope)[Math.floor(Math.random() * (pool.length || scope.length))];
    onSelectWord(pick.id, 'quiz');
  };

  const activePageInfo = PAGES.find((p) => p.page === selectedPage);

  return (
    <div className="app-shell">
      <a href="#word-grid-heading" className="skip-link">
        Skip to word list
      </a>

      <header className="hive-header">
        <div className="hive-header-top">
          <div>
            <h1 className="greeting-title">Hello, {playerName || 'Bee Champ'}! 🐝</h1>
            <p className="greeting-sub">
              2026–2027 Spelling Bee Study List · All 21 Pages ({WORDS.length} words)
            </p>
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
              <div className="stat-pill-value">{totalStars}/{WORDS.length * 3}</div>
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

        {/* Page Navigator + Search */}
        <section className="page-nav-bar" aria-label="Study list page picker">
          <div className="page-picker-group">
            <button
              type="button"
              className="btn btn-glass btn-icon"
              disabled={selectedPage <= 1}
              aria-label="Previous page"
              onClick={() => {
                SoundFX.pop(soundEnabled);
                onPageChange(Math.max(1, selectedPage - 1));
              }}
            >
              ◀
            </button>

            <label className="visually-hidden" htmlFor="page-select">
              Choose study list page
            </label>
            <select
              id="page-select"
              className="page-select"
              value={selectedPage}
              onChange={(e) => {
                SoundFX.pop(soundEnabled);
                onPageChange(Number(e.target.value));
              }}
            >
              {PAGES.map((p) => (
                <option key={p.page} value={p.page}>
                  Page {p.page} (#{p.first}–#{p.last}){p.hasCustomArt ? ' ⭐ Art' : ''}
                </option>
              ))}
              <option value={0}>All 21 Pages (#1–#395)</option>
            </select>

            <button
              type="button"
              className="btn btn-glass btn-icon"
              disabled={selectedPage === 0 || selectedPage >= 21}
              aria-label="Next page"
              onClick={() => {
                SoundFX.pop(soundEnabled);
                onPageChange(Math.min(21, selectedPage + 1));
              }}
            >
              ▶
            </button>
          </div>

          <div className="search-wrap">
            <label className="visually-hidden" htmlFor="word-search">
              Search word or number
            </label>
            <input
              id="word-search"
              type="search"
              className="search-input"
              placeholder="Search any word or #number…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </section>

        <div className="home-toolbar">
          <div className="filter-group" role="group" aria-label="Filter words">
            {(
              [
                ['all', isSearching ? `Matches (${filteredWords.length})` : selectedPage > 0 ? `Page ${selectedPage} (${activePageInfo?.count ?? 0})` : `All (${WORDS.length})`],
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
              background: 'rgba(255,255,255,0.92)',
              borderRadius: '1.5rem',
              padding: '2rem',
              textAlign: 'center',
              fontWeight: 800,
              color: '#312e81',
              marginTop: '1rem',
            }}
          >
            No words match that filter yet — try switching pages or clearing search! 🐝
          </div>
        )}

        {!isSearching && selectedPage > 0 && (
          <div className="page-bottom-nav">
            <button
              type="button"
              className="btn btn-glass"
              disabled={selectedPage <= 1}
              onClick={() => {
                SoundFX.pop(soundEnabled);
                onPageChange(selectedPage - 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              ◀ Page {Math.max(1, selectedPage - 1)}
            </button>
            <button
              type="button"
              className="btn btn-honey"
              disabled={selectedPage >= 21}
              onClick={() => {
                SoundFX.pop(soundEnabled);
                onPageChange(selectedPage + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Page {Math.min(21, selectedPage + 1)} ▶
            </button>
          </div>
        )}
      </main>

      <footer className="footer-note">
        Scripps 2026–2027 School Spelling Bee Study List · Pages 1–21 (Words 1–395) · Page 15 includes custom watercolor art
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
        aria-label={`Word ${word.number} (Page ${word.page}): ${hideSpelling ? 'hidden word' : word.word}, ${stars} of 3 stars`}
      >
        <div className="word-card-top">
          <span className="word-num-badge">#{word.number}</span>
          <span className={`diff-badge diff-${word.difficulty}`}>p.{word.page}</span>
        </div>

        <div className="word-card-thumb-wrap">
          {word.hasCustomArt && word.imageSrc ? (
            <img
              className="word-card-thumb"
              src={word.imageSrc}
              alt={word.imageAlt}
              loading="lazy"
              width={240}
              height={240}
            />
          ) : (
            <div
              className="word-card-emoji-thumb"
              style={
                {
                  '--thumb-a': word.color,
                  '--thumb-b': word.colorDark,
                } as React.CSSProperties
              }
              aria-hidden="true"
            >
              <span>{word.emoji}</span>
            </div>
          )}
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
