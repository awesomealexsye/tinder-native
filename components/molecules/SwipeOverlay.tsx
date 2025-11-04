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
    top: 50,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 4,
    borderRadius: 8,
    zIndex: 1000,
  },
  likeOverlay: {
    left: 30,
    borderColor: Colors.like,
    transform: [{ rotate: '-20deg' }],
  },
  nopeOverlay: {
    right: 30,
    borderColor: Colors.nope,
    transform: [{ rotate: '20deg' }],
  },
  text: {
    letterSpacing: 2,
  },
});

