import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useApp } from '../context/AppContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const VARIATION_DATA = {
  pirate: { icon: '🏴‍☠️', label: 'Pirate' },
  oldEnglish: { icon: '🎩', label: 'Victorian' },
  shakespeare: { icon: '🎭', label: 'Shakespeare' },
  genZ: { icon: '💀', label: 'Gen Z' },
};

export default function WordCard({ word, onNextWord, onPrevWord }) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [selectedVariation, setSelectedVariation] = useState(null);
  const { favoriteWords, masteredWords, toggleFavorite, markMastered } = useApp();

  const isFavorite = favoriteWords.includes(word.id);
  const isMastered = masteredWords.includes(word.id);

  const handleReveal = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsRevealed(true);
  };

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsRevealed(false);
    setSelectedVariation(null);
    onNextWord?.();
  };

  const handlePrev = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsRevealed(false);
    setSelectedVariation(null);
    onPrevWord?.();
  };

  const handleVariation = (v) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedVariation(selectedVariation === v ? null : v);
  };

  const handleFavorite = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(word.id);
  };

  const handleMastered = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    markMastered(word.id);
  };

  return (
    <View style={styles.container}>
      {/* Navigation Arrows */}
      <TouchableOpacity style={[styles.navArrow, styles.navLeft]} onPress={handlePrev}>
        <Text style={styles.navArrowText}>‹</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.navArrow, styles.navRight]} onPress={handleNext}>
        <Text style={styles.navArrowText}>›</Text>
      </TouchableOpacity>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Word */}
        <View style={styles.wordContainer}>
          <Text style={styles.word}>{word.word}</Text>
          <Text style={styles.pronunciation}>/{word.pronunciation}/</Text>
          <Text style={styles.pos}>{word.partOfSpeech}</Text>
        </View>

        {/* Reveal Button or Content */}
        {!isRevealed ? (
          <TouchableOpacity style={styles.revealButton} onPress={handleReveal}>
            <Text style={styles.revealText}>Tap to reveal definition</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.content}>
            {/* Definition */}
            <View style={styles.block}>
              <Text style={styles.definition}>{word.definition}</Text>
            </View>

            {/* Example */}
            <View style={styles.block}>
              <Text style={styles.label}>EXAMPLE</Text>
              <Text style={styles.example}>"{word.example}"</Text>
            </View>

            {/* Usage */}
            <View style={styles.block}>
              <Text style={styles.label}>HOW TO USE IT</Text>
              <Text style={styles.usage}>{word.everydayUsage}</Text>
            </View>

            {/* Variations */}
            <View style={styles.block}>
              <Text style={styles.label}>SAY IT LIKE...</Text>
              <View style={styles.variations}>
                {Object.entries(VARIATION_DATA).map(([key, { icon, label }]) => (
                  <TouchableOpacity
                    key={key}
                    style={[
                      styles.varButton,
                      selectedVariation === key && styles.varButtonActive
                    ]}
                    onPress={() => handleVariation(key)}
                  >
                    <Text style={styles.varIcon}>{icon}</Text>
                    <Text style={[
                      styles.varLabel,
                      selectedVariation === key && styles.varLabelActive
                    ]}>{label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              {selectedVariation && (
                <View style={styles.varQuote}>
                  <Text style={styles.varQuoteText}>
                    "{word.variations[selectedVariation]}"
                  </Text>
                </View>
              )}
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.actionBtn, isFavorite && styles.actionBtnActive]}
                onPress={handleFavorite}
              >
                <Text style={styles.actionIcon}>{isFavorite ? '♥' : '♡'}</Text>
                <Text style={styles.actionText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, isMastered && styles.actionBtnMastered]}
                onPress={handleMastered}
              >
                <Text style={styles.actionIcon}>{isMastered ? '✓' : '○'}</Text>
                <Text style={styles.actionText}>{isMastered ? 'Learned' : 'Mark learned'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Next Word Button */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextText}>Next word →</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF9',
  },
  navArrow: {
    position: 'absolute',
    top: '45%',
    zIndex: 10,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navLeft: {
    left: 4,
  },
  navRight: {
    right: 4,
  },
  navArrowText: {
    fontSize: 40,
    color: '#CCC',
    fontWeight: '300',
  },
  scrollContent: {
    paddingHorizontal: 32,
    paddingTop: 100,
    paddingBottom: 50,
  },
  wordContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  word: {
    fontSize: 44,
    fontWeight: '600',
    color: '#1a1a1a',
    letterSpacing: -0.5,
    fontFamily: 'Georgia',
    textAlign: 'center',
  },
  pronunciation: {
    fontSize: 18,
    color: '#666',
    marginTop: 12,
    fontStyle: 'italic',
    fontFamily: 'Georgia',
  },
  pos: {
    fontSize: 13,
    color: '#999',
    marginTop: 8,
    textTransform: 'lowercase',
    letterSpacing: 1,
  },
  revealButton: {
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  revealText: {
    fontSize: 15,
    color: '#888',
  },
  content: {
    flex: 1,
  },
  block: {
    marginBottom: 32,
  },
  label: {
    fontSize: 11,
    color: '#999',
    letterSpacing: 1.5,
    marginBottom: 8,
    fontWeight: '500',
  },
  definition: {
    fontSize: 22,
    color: '#333',
    lineHeight: 32,
    fontFamily: 'Georgia',
  },
  example: {
    fontSize: 17,
    color: '#555',
    lineHeight: 26,
    fontStyle: 'italic',
    fontFamily: 'Georgia',
  },
  usage: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  variations: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  varButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 20,
    gap: 6,
  },
  varButtonActive: {
    backgroundColor: '#F5F5F0',
    borderColor: '#999',
  },
  varIcon: {
    fontSize: 14,
  },
  varLabel: {
    fontSize: 13,
    color: '#666',
  },
  varLabelActive: {
    color: '#333',
  },
  varQuote: {
    marginTop: 16,
    paddingLeft: 16,
    borderLeftWidth: 2,
    borderLeftColor: '#E0E0E0',
  },
  varQuoteText: {
    fontSize: 16,
    color: '#555',
    fontStyle: 'italic',
    lineHeight: 24,
    fontFamily: 'Georgia',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 8,
    gap: 8,
  },
  actionBtnActive: {
    backgroundColor: '#FFF5F5',
    borderColor: '#E8B4B4',
  },
  actionBtnMastered: {
    backgroundColor: '#F5FFF5',
    borderColor: '#B4E8B4',
  },
  actionIcon: {
    fontSize: 18,
    color: '#666',
  },
  actionText: {
    fontSize: 14,
    color: '#666',
  },
  nextButton: {
    marginTop: 40,
    paddingVertical: 16,
    alignItems: 'center',
  },
  nextText: {
    fontSize: 16,
    color: '#999',
  },
});
