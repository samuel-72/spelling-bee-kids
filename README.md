# Spell Bee Kids — Page 15 Adventure

A gamified Spelling Bee practice app inspired by [`samuel-72/chess4kids`](https://github.com/samuel-72/chess4kids), designed for a 6-year-old learning all 19 words from `Page15.jpg` (Scripps 2026–2027 School Spelling Bee Study List, words **267–285**).

> **Note:** Keep this project local — `Page15.jpg` is marked copyrighted ("Do not post to Web").

## Features

For **every single word (267–285)**:
- **Pronunciation**: Web Speech API voice playback (normal & slow), spoken story/example sentence, clickable colored syllables, phonetic respelling, and IPA.
- **Stationary Picture**: Clean, zero-text storybook illustration (`public/images/<word>.png`).
- **Action GIF**: Looping custom animated GIF (`public/gifs/<word>.gif`) depicting the word in action, with a **Play / Pause** toggle for comfort and accessibility.
- **Letter-by-Letter Spelling Animation**: Interactive stage where each letter pops in one by one with spoken letter pronunciation, ascending chimes, syllable color-coding, tricky-letter star highlights, Pause/Replay/Step controls, and Slow mode.

Gamification (inspired by `chess4kids`):
- **Play as Guest** with funny bee names (`Bumble Buddy`, `Honey Hero`, `Captain Buzz`, …)
- **3 modes per word**: *Learn & Watch*, *Spell Practice* (scrambled tile bank), and *Fastest Buzz* (timed or Zen full keyboard challenge)
- **XP, Levels, Day Streak, 1–3 Stars per word, and Mystery Rewards** saved in `localStorage`
- **Mystery Buzz** quick jump button & **Quiz Mode** word-hiding toggle on the home hive
- **Settings modal** with Sound toggle, Voice Speed toggle, and per-word progress reset

## Run Locally

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── data/words.ts               # All 19 Page 15 words, phonetics, tips, media paths
├── stores/appStore.ts          # Zustand store (player, XP, streak, stars, settings)
├── utils/audio.ts              # Web Audio sound effects + Web Speech API helpers
├── styles/app.css              # Modern layered CSS, keyframes, reduced motion
└── components/
    ├── LoginScreen.tsx         # Bee welcome screen
    ├── HomeScreen.tsx          # Dashboard, filters, progress HUD, word card grid
    ├── WordScreen.tsx          # Pronunciation, Picture + GIF duo, mode switcher
    ├── LetterAnimator.tsx      # Animated letter-by-letter spelling stage
    ├── PracticeGame.tsx        # Guided tile practice & Fastest Buzz challenge
    ├── CelebrationDialog.tsx   # Confetti, stars, XP & surprise reward dialog
    └── SettingsDialog.tsx      # Sound, voice speed, per-word reset
public/
├── images/                     # 19 stationary PNG illustrations
└── gifs/                       # 19 looping animated GIFs
```
