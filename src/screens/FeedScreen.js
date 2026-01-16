import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
} from 'react-native';
import WordCard from '../components/WordCard';
import StatsHeader from '../components/StatsHeader';
import { useApp } from '../context/AppContext';
import { words } from '../data/words';

export default function FeedScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledWords, setShuffledWords] = useState([]);
  const { wordViewed } = useApp();

  // Shuffle words on mount
  useEffect(() => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    setShuffledWords(shuffled);
  }, []);

  // Mark current word as viewed
  useEffect(() => {
    if (shuffledWords[currentIndex]) {
      wordViewed(shuffledWords[currentIndex].id);
    }
  }, [currentIndex, shuffledWords]);

  const handleNextWord = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % shuffledWords.length);
  }, [shuffledWords.length]);

  const handlePrevWord = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + shuffledWords.length) % shuffledWords.length);
  }, [shuffledWords.length]);

  const handleProfilePress = () => {
    navigation.navigate('Profile');
  };

  const currentWord = shuffledWords[currentIndex];

  if (!currentWord) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <StatsHeader
        onProfilePress={handleProfilePress}
        currentIndex={currentIndex + 1}
        totalWords={shuffledWords.length}
      />
      <WordCard
        key={currentWord.id}
        word={currentWord}
        onNextWord={handleNextWord}
        onPrevWord={handlePrevWord}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF9',
  },
});
