# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Dev Commands

```bash
npm start        # Expo dev server
npm run ios      # Run on iOS simulator
npm run android  # Run on Android emulator
npm run web      # Run in browser
npx expo export --platform web  # Build for web deployment
```

Deploy: Expo web export → Vercel at vocab-plus.vercel.app

## Architecture

- **State**: React Context + useReducer in `src/context/AppContext.js`. Single `AppProvider` wraps the app.
- **Navigation**: React Navigation native-stack. Two screens: `Feed` (main) and `Profile` (modal, slides from bottom).
- **Persistence**: AsyncStorage under key `@vocabplus_data`.
- **Entry**: `App.js` → AppProvider → NavigationContainer → Stack.Navigator.

### Word Data Structure (`src/data/words.js`)

```js
{
  id, word, pronunciation, partOfSpeech,
  definition, example, everydayUsage,
  variations: { pirate, oldEnglish, shakespeare, genZ },
  difficulty: "easy" | "medium" | "hard",
  category: "feelings" | "description" | "communication" | "thinking" | "action" | "people" | "time" | "nature" | "culture" | "knowledge"
}
```

100 words total. Utility functions: `getRandomWords()`, `getWordsByCategory()`, `getWordsByDifficulty()`.

### Reducer Actions

`LOAD_DATA` | `WORD_VIEWED` (+10 XP) | `TOGGLE_FAVORITE` | `MARK_MASTERED` (+25 XP) | `UPDATE_STREAK` | `RESET_PROGRESS`

## Design System

Oxford Dictionary aesthetic — minimal, elegant, generous whitespace.

- **Font**: Georgia (serif) for content, system sans-serif for UI labels
- **Background**: `#FFFEF9` (cream)
- **Text**: `#1a1a1a` / `#333` primary, `#555`/`#666` secondary, `#999` tertiary
- **Borders**: `#E0E0E0`, `#E8E8E8`, `#F0F0F0`
- **Accents**: Pink (`#FFF5F5` bg, `#E8B4B4` border) for favorites, Green (`#F5FFF5` bg, `#B4E8B4` border) for mastered
- **Patterns**: Card-based, rounded corners (4-8px), light font weights, letter-spacing for hierarchy

## Core UX

- **Tap-to-reveal**: Word/pronunciation shown first → tap reveals definition, example, usage, variations
- **Arrow navigation**: Left/right arrows at mid-height to browse words; circular (wraps around)
- **Variation selector**: 4 buttons (Pirate 🏴‍☠️, Victorian 🎩, Shakespeare 🎭, Gen Z 💀) toggle alternate phrasings
- **Save/Learn**: Heart toggles favorite; circle/check marks mastered
- **Haptics**: Light impacts on navigation, medium on favorite, success notification on mastered

## Gamification

- **XP**: 10 per word viewed, 25 bonus for mastering. Level-up threshold = level × 100.
- **Streaks**: Daily login streak, resets if a day is missed.
- **Profile**: Level display (72px), XP progress bar, 4-stat grid (streak, total XP, viewed, learned), saved/learned word lists.

## File Map

```
App.js                          # Entry, providers, navigator
src/context/AppContext.js       # Global state (reducer + AsyncStorage)
src/data/words.js               # 100-word vocabulary database
src/screens/FeedScreen.js       # Main learning feed
src/screens/ProfileScreen.js    # Stats/profile modal
src/components/WordCard.js      # Word display + reveal + actions
src/components/StatsHeader.js   # Top bar (streak, level, progress)
src/components/SwipeCard.js     # Reusable swipe handler (prepared)
```
