import type { SpellingWord } from '../data/words';

interface AnimatedActionCardProps {
  word: SpellingWord;
  paused: boolean;
}

/**
 * Lightweight animated storybook scene card depicting a word in motion,
 * used for words that don't have a custom raster Action GIF yet.
 */
export function AnimatedActionCard({ word, paused }: AnimatedActionCardProps) {
  const cls = ['action-scene', `scene-${word.theme ?? 'sparkle'}`, paused ? 'is-paused' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={cls}
      style={
        {
          '--scene-a': word.color,
          '--scene-b': word.colorDark,
        } as React.CSSProperties
      }
      role="img"
      aria-label={word.gifAlt}
    >
      <div className="action-scene-ring action-ring-1" aria-hidden="true" />
      <div className="action-scene-ring action-ring-2" aria-hidden="true" />

      <span className="scene-particle p1" aria-hidden="true">{word.sceneIcons?.[0] ?? '✨'}</span>
      <span className="scene-particle p2" aria-hidden="true">{word.sceneIcons?.[1] ?? '⭐'}</span>
      <span className="scene-particle p3" aria-hidden="true">{word.sceneIcons?.[2] ?? '💫'}</span>
      <span className="scene-particle p4" aria-hidden="true">{word.sceneIcons?.[3] ?? '✨'}</span>

      <div className="scene-hero-emoji" aria-hidden="true">
        {word.emoji}
      </div>

      <div className="scene-pill" aria-hidden="true">
        #{word.number} · {word.partOfSpeech}
      </div>
    </div>
  );
}
