import { useEffect, useRef } from 'react';
import { WORDS } from '../data/words';
import { useAppStore } from '../stores/appStore';

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
  onSignOut: () => void;
}

export function SettingsDialog({ open, onClose, onSignOut }: SettingsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const {
    soundEnabled,
    toggleSound,
    speechRate,
    setSpeechRate,
    wordsProgress,
    resetWordProgress,
    resetAllProgress,
  } = useAppStore();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="app-dialog"
      aria-labelledby="settings-title"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
    >
      <div className="dialog-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 id="settings-title">Settings</h2>
          <button type="button" className="btn btn-soft btn-icon" onClick={handleClose} aria-label="Close settings">
            ✕
          </button>
        </div>

        <div className="settings-row">
          <span>🔊 Sound Effects</span>
          <button
            type="button"
            className="btn btn-soft"
            aria-pressed={soundEnabled}
            onClick={toggleSound}
          >
            {soundEnabled ? 'On' : 'Off'}
          </button>
        </div>

        <div className="settings-row">
          <span>🗣️ Voice Speed</span>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button
              type="button"
              className="btn btn-soft"
              aria-pressed={speechRate <= 0.72}
              onClick={() => setSpeechRate(0.68)}
            >
              🐢 Slow
            </button>
            <button
              type="button"
              className="btn btn-soft"
              aria-pressed={speechRate > 0.72}
              onClick={() => setSpeechRate(0.9)}
            >
              🙂 Normal
            </button>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '0.45rem' }}>Reset Individual Word</h3>
          <div className="settings-word-list">
            {WORDS.map((word) => {
              const p = wordsProgress[word.id];
              return (
                <div key={word.id} className="settings-word-row">
                  <img src={word.imageSrc} alt="" />
                  <span className="settings-word-name">
                    #{word.number} {word.word}
                  </span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569' }}>
                    {p?.stars ? `${'⭐'.repeat(p.stars)}` : '—'}
                  </span>
                  <button
                    type="button"
                    className="btn btn-soft btn-icon"
                    aria-label={`Reset progress for ${word.word}`}
                    disabled={!p}
                    onClick={() => resetWordProgress(word.id)}
                  >
                    ↺
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="btn btn-danger"
          onClick={() => {
            if (window.confirm('Reset all XP, streak, and word stars?')) {
              resetAllProgress();
            }
          }}
        >
          Reset All Progress
        </button>

        <button type="button" className="btn btn-soft" onClick={onSignOut}>
          👋 Switch Bee Player
        </button>

        <button type="button" className="btn btn-primary" onClick={handleClose}>
          Done
        </button>
      </div>
    </dialog>
  );
}
