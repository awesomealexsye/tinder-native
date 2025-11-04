import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  cancelAnimation,
} from 'react-native-reanimated';
import { Colors } from '../../constants/Colors';

interface PhotoIndicatorProps {
  total: number;
  currentIndex: number;
  isAutoPlaying?: boolean;
  duration?: number; // Duration in ms for progress animation
}

export const PhotoIndicator: React.FC<PhotoIndicatorProps> = React.memo(({
  total,
  currentIndex,
  isAutoPlaying = false,
  duration = 3000,
}) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (isAutoPlaying) {
      // Reset and start progress animation
      progress.value = 0;
      progress.value = withTiming(1, {
        duration,
        easing: Easing.linear,
      });
    } else {
      // Stop progress animation
      cancelAnimation(progress);
      progress.value = 0;
    }

    return () => {
      cancelAnimation(progress);
    };
  }, [currentIndex, isAutoPlaying, duration]);

  if (total <= 1) return null;

  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === currentIndex;
        const isPast = index < currentIndex;
        
        return (
          <View key={index} style={styles.barContainer}>
            {/* Background bar */}
            <View style={[styles.bar, styles.barInactive]} />
            
            {/* Filled bar (past photos) */}
            {isPast && (
              <View style={[styles.bar, styles.barFilled, styles.barActive]} />
            )}
            
            {/* Animated progress bar (current photo) */}
            {isActive && (
              <AnimatedProgressBar progress={progress} />
            )}
          </View>
        );
      })}
    </View>
  );
});

const AnimatedProgressBar: React.FC<{ progress: Animated.SharedValue<number> }> = ({ progress }) => {
  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  return (
    <Animated.View style={[styles.bar, styles.barActive, animatedStyle]} />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingTop: 8,
    gap: 4,
  },
  barContainer: {
    flex: 1,
    height: 3,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 2,
  },
  bar: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: 2,
  },
  barInactive: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  barActive: {
    backgroundColor: Colors.white,
  },
  barFilled: {
    width: '100%',
  },
});
