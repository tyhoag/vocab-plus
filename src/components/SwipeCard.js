import React, { useRef } from 'react';
import {
  View,
  Animated,
  PanResponder,
  Dimensions,
  StyleSheet,
} from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_HEIGHT * 0.15;

export default function SwipeCard({ children, onSwipeUp, onSwipeDown, cardKey }) {
  const position = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gesture) => {
        return Math.abs(gesture.dy) > 5;
      },
      onPanResponderMove: (_, gesture) => {
        position.setValue({ x: 0, y: gesture.dy });
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dy < -SWIPE_THRESHOLD && onSwipeUp) {
          // Swiped up - next card
          Animated.timing(position, {
            toValue: { x: 0, y: -SCREEN_HEIGHT },
            duration: 250,
            useNativeDriver: true,
          }).start(() => {
            position.setValue({ x: 0, y: 0 });
            onSwipeUp();
          });
        } else if (gesture.dy > SWIPE_THRESHOLD && onSwipeDown) {
          // Swiped down - previous card
          Animated.timing(position, {
            toValue: { x: 0, y: SCREEN_HEIGHT },
            duration: 250,
            useNativeDriver: true,
          }).start(() => {
            position.setValue({ x: 0, y: 0 });
            onSwipeDown();
          });
        } else {
          // Snap back
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            friction: 5,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  const cardStyle = {
    transform: [
      { translateY: position.y },
      {
        scale: position.y.interpolate({
          inputRange: [-SCREEN_HEIGHT, 0, SCREEN_HEIGHT],
          outputRange: [0.9, 1, 0.9],
          extrapolate: 'clamp',
        }),
      },
    ],
    opacity: position.y.interpolate({
      inputRange: [-SCREEN_HEIGHT * 0.5, 0, SCREEN_HEIGHT * 0.5],
      outputRange: [0.5, 1, 0.5],
      extrapolate: 'clamp',
    }),
  };

  return (
    <Animated.View
      key={cardKey}
      style={[styles.card, cardStyle]}
      {...panResponder.panHandlers}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    width: '100%',
  },
});
