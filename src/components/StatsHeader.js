import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useApp } from '../context/AppContext';

export default function StatsHeader({ onProfilePress, currentIndex, totalWords }) {
  const { level, streak } = useApp();

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Text style={styles.streak}>🔥 {streak}</Text>
      </View>

      <Text style={styles.progress}>{currentIndex} / {totalWords}</Text>

      <TouchableOpacity style={styles.right} onPress={onProfilePress}>
        <Text style={styles.level}>Level {level}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 20,
    backgroundColor: '#FFFEF9',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  left: {
    flex: 1,
  },
  streak: {
    fontSize: 14,
    color: '#666',
  },
  progress: {
    fontSize: 14,
    color: '#999',
    flex: 1,
    textAlign: 'center',
  },
  right: {
    flex: 1,
    alignItems: 'flex-end',
  },
  level: {
    fontSize: 14,
    color: '#666',
  },
});
