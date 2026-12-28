import { useEffect, useState } from 'react';
import { WORD_BY_ID, WORDS } from './data/words';
import { useAppStore, type AppScreen, type WordMode } from './stores/appStore';
import { HomeScreen } from './components/HomeScreen';
import { LoginScreen } from './components/LoginScreen';
import { SettingsDialog } from './components/SettingsDialog';
import { WordScreen } from './components/WordScreen';

export default function App() {
  const { gateUnlocked, unlockGate, playerName, playAsGuest, logout, soundEnabled } = useAppStore();
  const [screen, setScreen] = useState<AppScreen>(gateUnlocked && playerName ? 'home' : 'login');
  const [selectedPage, setSelectedPage] = useState<number>(() => {
    const saved = Number(window.localStorage.getItem('spell-bee-last-page') || '15');
    return Number.isFinite(saved) && saved >= 0 && saved <= 21 ? saved : 15;
  });
  const [selectedWordId, setSelectedWordId] = useState<string>(WORDS[0].id);
  const [wordMode, setWordMode] = useState<WordMode>('learn');
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    window.localStorage.setItem('spell-bee-last-page', String(selectedPage));
  }, [selectedPage]);

  useEffect(() => {
    if (screen === 'login') {
      document.title = 'Spell Bee Kids — All 21 Pages';
    } else if (screen === 'home') {
      document.title = 'Word Hive | Spell Bee Kids';
    }
  }, [screen]);

  const handleStart = (name?: string) => {
    playAsGuest(name);
    setScreen('home');
  };

  const handleSelectWord = (wordId: string, startMode: WordMode = 'learn') => {
    setSelectedWordId(wordId);
    setWordMode(startMode);
    setScreen('word');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = () => {
    setSettingsOpen(false);
    logout();
    setScreen('login');
  };

  const activeWord = WORD_BY_ID.get(selectedWordId) ?? WORDS[0];

  if (!gateUnlocked || screen === 'login') {
    return (
      <LoginScreen
        gateUnlocked={gateUnlocked}
        onUnlock={unlockGate}
        onStart={handleStart}
        soundEnabled={soundEnabled}
      />
    );
  }

  return (
    <>
      {screen === 'home' ? (
        <HomeScreen
          selectedPage={selectedPage}
          onPageChange={setSelectedPage}
          onSelectWord={handleSelectWord}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      ) : (
        <WordScreen
          word={activeWord}
          mode={wordMode}
          onModeChange={setWordMode}
          onNavigateWord={(wordId) => {
            setSelectedWordId(wordId);
            setWordMode('learn');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onBackHome={() => {
            setSelectedPage(activeWord.page);
            setScreen('home');
          }}
        />
      )}

      <SettingsDialog
        open={settingsOpen}
        selectedPage={selectedPage}
        onClose={() => setSettingsOpen(false)}
        onSignOut={handleSignOut}
      />
    </>
  );
}
