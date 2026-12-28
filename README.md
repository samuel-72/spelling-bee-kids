# Spell Bee Kids — Page 15 Adventure

A gamified Spelling Bee practice app inspired by [`samuel-72/chess4kids`](https://github.com/samuel-72/chess4kids), featuring the full **2026–2027 School Spelling Bee Study List — all 21 pages (words 1–395)**.

> **Note:** Keep copyrighted source scans out of git (`Page15.jpg` is listed in `.gitignore`).

## Features

For **every single word (1–395 across Pages 1–21)**:
- **Pronunciation**: Clear phonetic lowercase letter-by-letter voice playback (zero `"capital"`), normal & slow word playback, spoken story/meaning, and clickable colored syllables.
- **Visual Card**: Custom watercolor Action GIFs on **Page 15 (267–285)**, plus lively theme-animated emoji/scene cards for every other page — all with **Play / Pause** controls.
- **Looping Spelling GIF**: Dedicated looping `.gif` (`public/spelling-gifs/<word>.gif`) for all 395 words where syllable-colored letters appear one at a time on the canvas and loop smoothly.
- **Interactive Letter-by-Letter Reader**: Slow, unhurried audio that waits for each letter to finish before advancing, with tricky-spot ⭐ highlights, Pause/Replay/Step controls, and Extra Slow mode.
- **Multi-page navigation & search**: Jump directly to any page (`Page 1`–`Page 21` or `All 395`), search any word or `#number`, and toggle alternate spellings (`fertilizer`/`fertiliser`, `glycerin`/`glycerine`, etc.).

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
