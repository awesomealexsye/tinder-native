import React from 'react';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { StyleSheet } from 'react-native';
import { CustomText } from '../atoms/CustomText';
import { Colors } from '../../constants/Colors';

interface SwipeOverlayProps {
  type: 'like' | 'nope';
  animatedStyle: any;
}

export const SwipeOverlay: React.FC<SwipeOverlayProps> = React.memo(({
  type,
  animatedStyle,
}) => {
  const isLike = type === 'like';

  return (
    <Animated.View
      style={[
        styles.overlay,
        isLike ? styles.likeOverlay : styles.nopeOverlay,
        animatedStyle,
      ]}
    >
      <CustomText 
        variant="h1" 
        color={isLike ? Colors.like : Colors.nope}
        bold
        style={styles.text}
      >
        {isLike ? 'LIKE' : 'NOPE'}
      </CustomText>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 60,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderWidth: 6,
    borderRadius: 12,
    zIndex: 1000,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  likeOverlay: {
    left: 40,
    borderColor: Colors.like,
    transform: [{ rotate: '-25deg' }],
    shadowColor: Colors.like,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  nopeOverlay: {
    right: 40,
    borderColor: Colors.nope,
    transform: [{ rotate: '25deg' }],
    shadowColor: Colors.nope,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  text: {
    letterSpacing: 4,
    fontSize: 42,
    fontWeight: '900',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});
