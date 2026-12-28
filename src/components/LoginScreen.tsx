import { useState, type FormEvent } from 'react';
import { FUNNY_BEE_NAMES } from '../data/words';
import { SoundFX } from '../utils/audio';
import { verifyCredentials } from '../utils/authGate';

interface LoginScreenProps {
  gateUnlocked: boolean;
  onUnlock: () => void;
  onStart: (name?: string) => void;
  soundEnabled: boolean;
}

export function LoginScreen({ gateUnlocked, onUnlock, onStart, soundEnabled }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [name, setName] = useState('');

  const handleUnlockSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setChecking(true);
    try {
      const ok = await verifyCredentials(username, password);
      if (ok) {
        SoundFX.correct(soundEnabled);
        setPassword('');
        onUnlock();
      } else {
        SoundFX.wrong(soundEnabled);
        setAuthError('Wrong username or password — please try again.');
      }
    } catch {
      setAuthError('Could not verify login in this browser. Please use HTTPS or localhost.');
    } finally {
      setChecking(false);
    }
  };

  const handleStartSubmit = (e: FormEvent) => {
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
          {gateUnlocked
            ? 'Master all 395 Scripps Spelling Bee words across 21 pages with voices, action scenes & looping spelling GIFs!'
            : 'Private family spelling bee practice — sign in to continue.'}
        </p>
        {gateUnlocked && (
          <div className="login-badges" aria-label="Included activities">
            <span className="login-chip">📚 21 Pages · 395 Words</span>
            <span className="login-chip">🔊 Voice &amp; Syllables</span>
            <span className="login-chip">🔤 Spelling GIFs</span>
            <span className="login-chip">✨ Letter Reader</span>
          </div>
        )}
      </div>

      {!gateUnlocked ? (
        <form className="login-card" onSubmit={handleUnlockSubmit}>
          <label className="login-label" htmlFor="gate-username">
            Username
          </label>
          <input
            id="gate-username"
            className="login-input"
            type="text"
            autoComplete="username"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label className="login-label" htmlFor="gate-password">
            Password
          </label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'stretch' }}>
            <input
              id="gate-password"
              className="login-input"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ flex: 1 }}
            />
            <button
              type="button"
              className="btn btn-glass btn-icon"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((s) => !s)}
            >
              {showPassword ? '🙈' : '👁️'}
            </button>
          </div>

          {authError && (
            <div className="feedback-banner is-err" role="alert">
              {authError}
            </div>
          )}

          <button type="submit" className="btn btn-honey btn-lg" disabled={checking}>
            {checking ? 'Checking…' : '🔓 Unlock Spell Bee Kids'}
          </button>
        </form>
      ) : (
        <form className="login-card" onSubmit={handleStartSubmit}>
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
      )}
    </main>
  );
}
