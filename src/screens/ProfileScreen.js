import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { words } from '../data/words';

export default function ProfileScreen({ navigation }) {
  const {
    xp,
    level,
    streak,
    wordsLearned,
    favoriteWords,
    masteredWords,
    getXpProgress,
    resetProgress,
  } = useApp();

  const xpProgress = getXpProgress();

  const handleReset = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: resetProgress },
      ]
    );
  };

  const getFavoriteWordsData = () => {
    return words.filter(w => favoriteWords.includes(w.id)).slice(0, 8);
  };

  const getMasteredWordsData = () => {
    return words.filter(w => masteredWords.includes(w.id)).slice(0, 8);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        {/* Level */}
        <View style={styles.levelSection}>
          <Text style={styles.levelLabel}>LEVEL</Text>
          <Text style={styles.levelNumber}>{level}</Text>
          <View style={styles.xpBar}>
            <View style={[styles.xpBarFill, { width: `${xpProgress.percentage}%` }]} />
          </View>
          <Text style={styles.xpText}>{xpProgress.current} / {xpProgress.needed} XP</Text>
        </View>

        {/* Stats */}
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{xp}</Text>
            <Text style={styles.statLabel}>Total XP</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{wordsLearned.length}</Text>
            <Text style={styles.statLabel}>Viewed</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{masteredWords.length}</Text>
            <Text style={styles.statLabel}>Learned</Text>
          </View>
        </View>

        {/* Saved Words */}
        {favoriteWords.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>SAVED WORDS</Text>
            <View style={styles.wordList}>
              {getFavoriteWordsData().map(word => (
                <Text key={word.id} style={styles.wordItem}>{word.word}</Text>
              ))}
              {favoriteWords.length > 8 && (
                <Text style={styles.moreText}>+{favoriteWords.length - 8} more</Text>
              )}
            </View>
          </View>
        )}

        {/* Learned Words */}
        {masteredWords.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>LEARNED WORDS</Text>
            <View style={styles.wordList}>
              {getMasteredWordsData().map(word => (
                <Text key={word.id} style={styles.wordItem}>{word.word}</Text>
              ))}
              {masteredWords.length > 8 && (
                <Text style={styles.moreText}>+{masteredWords.length - 8} more</Text>
              )}
            </View>
          </View>
        )}

        {/* Reset */}
        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetText}>Reset Progress</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF9',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 50,
  },
  backButton: {
    paddingVertical: 8,
    marginBottom: 32,
  },
  backText: {
    fontSize: 16,
    color: '#666',
  },
  levelSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  levelLabel: {
    fontSize: 11,
    color: '#999',
    letterSpacing: 2,
    marginBottom: 8,
  },
  levelNumber: {
    fontSize: 72,
    fontWeight: '300',
    color: '#333',
    fontFamily: 'Georgia',
    marginBottom: 16,
  },
  xpBar: {
    width: '60%',
    height: 4,
    backgroundColor: '#F0F0F0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  xpBarFill: {
    height: '100%',
    backgroundColor: '#999',
  },
  xpText: {
    marginTop: 8,
    fontSize: 13,
    color: '#999',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 24,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F0F0F0',
    marginBottom: 32,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '300',
    color: '#333',
    fontFamily: 'Georgia',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 11,
    color: '#999',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  wordList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  wordItem: {
    fontSize: 16,
    color: '#333',
    fontFamily: 'Georgia',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 4,
  },
  moreText: {
    fontSize: 14,
    color: '#999',
    alignSelf: 'center',
    marginLeft: 8,
  },
  resetButton: {
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 8,
    marginTop: 16,
  },
  resetText: {
    fontSize: 14,
    color: '#999',
  },
});
