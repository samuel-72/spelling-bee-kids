import { useState, type FormEvent } from 'react';
import { FUNNY_BEE_NAMES } from '../data/words';
import { SoundFX } from '../utils/audio';

interface LoginScreenProps {
  onStart: (name?: string) => void;
  soundEnabled: boolean;
}

export function LoginScreen({ onStart, soundEnabled }: LoginScreenProps) {
  const [name, setName] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    SoundFX.celebrate(soundEnabled);
    onStart(name);
  };

  const handleSurpriseName = () => {
    const pick = FUNNY_BEE_NAMES[Math.floor(Math.random() * FUNNY_BEE_NAMES.length)];
    setName(pick);
    SoundFX.pop(soundEnabled);
  };

  return (
    <main className="login-page">
      <div className="login-hero">
        <div className="login-bee animate-bee" aria-hidden="true">
          🐝
        </div>
        <h1 className="login-title">Spell Bee Kids</h1>
        <p className="login-subtitle">
          Master all 395 Scripps Spelling Bee words across 21 pages with voices, action scenes &amp; looping spelling GIFs!
        </p>
        <div className="login-badges" aria-label="Included activities">
          <span className="login-chip">📚 21 Pages · 395 Words</span>
          <span className="login-chip">🔊 Voice &amp; Syllables</span>
          <span className="login-chip">🔤 Spelling GIFs</span>
          <span className="login-chip">✨ Letter Reader</span>
        </div>
      </div>

      <form className="login-card" onSubmit={handleSubmit}>
        <label className="login-label" htmlFor="player-name-input">
          What is your bee name?
        </label>
        <input
          id="player-name-input"
          className="login-input"
          type="text"
          maxLength={24}
          autoComplete="nickname"
          placeholder="e.g. Honey Hero"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="btn btn-honey btn-lg">
          🎮 Start Spelling Adventure!
        </button>
        <button type="button" className="btn btn-glass" onClick={handleSurpriseName}>
          🎲 Pick a Funny Bee Name
        </button>
      </form>
    </main>
  );
}
