import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext();

const STORAGE_KEY = '@vocabplus_data';

const initialState = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: null,
  wordsLearned: [],
  favoriteWords: [],
  masteredWords: [],
  dailyGoal: 10,
  wordsLearnedToday: 0,
  totalWordsViewed: 0,
  isLoading: true,
};

// XP required for each level (increases progressively)
const getXpForLevel = (level) => level * 100;

// Calculate level from XP
const calculateLevel = (xp) => {
  let level = 1;
  let xpNeeded = 100;
  let totalXpNeeded = 0;

  while (totalXpNeeded + xpNeeded <= xp) {
    totalXpNeeded += xpNeeded;
    level++;
    xpNeeded = level * 100;
  }

  return level;
};

function appReducer(state, action) {
  switch (action.type) {
    case 'LOAD_DATA':
      return {
        ...state,
        ...action.payload,
        isLoading: false,
      };

    case 'WORD_VIEWED': {
      const wordId = action.payload;
      const xpGain = 10;
      const newXp = state.xp + xpGain;
      const newLevel = calculateLevel(newXp);

      const wordsLearned = state.wordsLearned.includes(wordId)
        ? state.wordsLearned
        : [...state.wordsLearned, wordId];

      return {
        ...state,
        xp: newXp,
        level: newLevel,
        wordsLearned,
        wordsLearnedToday: state.wordsLearnedToday + 1,
        totalWordsViewed: state.totalWordsViewed + 1,
      };
    }

    case 'TOGGLE_FAVORITE': {
      const wordId = action.payload;
      const isFavorite = state.favoriteWords.includes(wordId);

      return {
        ...state,
        favoriteWords: isFavorite
          ? state.favoriteWords.filter(id => id !== wordId)
          : [...state.favoriteWords, wordId],
      };
    }

    case 'MARK_MASTERED': {
      const wordId = action.payload;
      const xpGain = 25; // Bonus XP for mastering
      const newXp = state.xp + xpGain;
      const newLevel = calculateLevel(newXp);

      if (state.masteredWords.includes(wordId)) {
        return state;
      }

      return {
        ...state,
        xp: newXp,
        level: newLevel,
        masteredWords: [...state.masteredWords, wordId],
      };
    }

    case 'UPDATE_STREAK': {
      const today = new Date().toDateString();
      const lastActive = state.lastActiveDate;

      if (lastActive === today) {
        return state;
      }

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const wasActiveYesterday = lastActive === yesterday.toDateString();

      return {
        ...state,
        streak: wasActiveYesterday ? state.streak + 1 : 1,
        lastActiveDate: today,
        wordsLearnedToday: lastActive === today ? state.wordsLearnedToday : 0,
      };
    }

    case 'RESET_PROGRESS':
      return {
        ...initialState,
        isLoading: false,
      };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load saved data on mount
  useEffect(() => {
    loadData();
  }, []);

  // Save data whenever state changes
  useEffect(() => {
    if (!state.isLoading) {
      saveData();
    }
  }, [state]);

  const loadData = async () => {
    try {
      const savedData = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedData) {
        dispatch({ type: 'LOAD_DATA', payload: JSON.parse(savedData) });
      } else {
        dispatch({ type: 'LOAD_DATA', payload: {} });
      }
      // Update streak when app opens
      dispatch({ type: 'UPDATE_STREAK' });
    } catch (error) {
      console.error('Error loading data:', error);
      dispatch({ type: 'LOAD_DATA', payload: {} });
    }
  };

  const saveData = async () => {
    try {
      const dataToSave = {
        xp: state.xp,
        level: state.level,
        streak: state.streak,
        lastActiveDate: state.lastActiveDate,
        wordsLearned: state.wordsLearned,
        favoriteWords: state.favoriteWords,
        masteredWords: state.masteredWords,
        dailyGoal: state.dailyGoal,
        wordsLearnedToday: state.wordsLearnedToday,
        totalWordsViewed: state.totalWordsViewed,
      };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const wordViewed = (wordId) => {
    dispatch({ type: 'WORD_VIEWED', payload: wordId });
  };

  const toggleFavorite = (wordId) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: wordId });
  };

  const markMastered = (wordId) => {
    dispatch({ type: 'MARK_MASTERED', payload: wordId });
  };

  const resetProgress = () => {
    dispatch({ type: 'RESET_PROGRESS' });
  };

  const getXpProgress = () => {
    let xpForCurrentLevel = 0;
    for (let i = 1; i < state.level; i++) {
      xpForCurrentLevel += i * 100;
    }
    const currentLevelXp = state.xp - xpForCurrentLevel;
    const xpNeededForNextLevel = state.level * 100;
    return {
      current: currentLevelXp,
      needed: xpNeededForNextLevel,
      percentage: (currentLevelXp / xpNeededForNextLevel) * 100,
    };
  };

  const value = {
    ...state,
    wordViewed,
    toggleFavorite,
    markMastered,
    resetProgress,
    getXpProgress,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
