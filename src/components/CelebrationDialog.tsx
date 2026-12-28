import { useEffect, useMemo, useRef } from 'react';
import { SURPRISE_REWARDS } from '../data/words';

interface CelebrationDialogProps {
  open: boolean;
  word: string;
  stars: number;
  xpEarned: number;
  leveledUp: boolean;
  onReplay: () => void;
  onNext: () => void;
  onHome: () => void;
}

const CONFETTI_COLORS = ['#FFD93D', '#FF6B6B', '#6BCB77', '#4D96FF', '#FF85B3', '#A66CFF', '#FFA500'];

export function ConfettiBurst({ active }: { active: boolean }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 3.7 + (i % 5) * 4) % 98}%`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        delay: `${(i % 7) * 0.09}s`,
        dur: `${2.0 + (i % 4) * 0.35}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (20 + (i % 5) * 14)}px`,
      })),
    [],
  );

  if (!active) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={
            {
              left: p.left,
              backgroundColor: p.color,
              '--delay': p.delay,
              '--dur': p.dur,
              '--drift': p.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function CelebrationDialog({
  open,
  word,
  stars,
  xpEarned,
  leveledUp,
  onReplay,
  onNext,
  onHome,
}: CelebrationDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const reward = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < word.length; i++) sum += word.charCodeAt(i);
    return SURPRISE_REWARDS[sum % SURPRISE_REWARDS.length];
  }, [word]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <>
      <ConfettiBurst active={open} />
      <dialog
        ref={dialogRef}
        className="app-dialog"
        aria-labelledby="celebrate-title"
        onCancel={(e) => {
          e.preventDefault();
          onReplay();
        }}
      >
        <div className="dialog-panel is-celebrate">
          <div className="celebrate-reward animate-bee" aria-hidden="true">
            {reward.emoji}
          </div>

          <div className="celebrate-stars" role="img" aria-label={`You earned ${stars} out of 3 stars`}>
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={n <= stars ? 'celebrate-star' : 'star-off'}
                style={{ animationDelay: `${n * 0.14}s` }}
              >
                {n <= stars ? '⭐' : '☆'}
              </span>
            ))}
          </div>

          <h2 id="celebrate-title" style={{ fontSize: '2rem', color: '#ffffff' }}>
            Buzz-tastic!
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#f3e8ff', fontWeight: 700 }}>
            You spelled <strong style={{ color: '#fde047' }}>{word}</strong>!
            <br />
            Reward: {reward.name}
          </p>

          <div className="celebrate-xp">
            +{xpEarned} XP {leveledUp ? '· 🎉 LEVEL UP!' : ''}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center', marginTop: '0.35rem' }}>
            <button type="button" className="btn btn-honey btn-lg" onClick={onNext}>
              Next Word →
            </button>
            <button type="button" className="btn btn-glass" onClick={onReplay}>
              ↺ Spell Again
            </button>
            <button type="button" className="btn btn-glass" onClick={onHome}>
              🏠 Back to Hive
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
