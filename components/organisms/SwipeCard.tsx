import React, { useState, useCallback, useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  runOnJS,
  Extrapolate,
} from 'react-native-reanimated';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { PhotoIndicator } from '../molecules/PhotoIndicator';
import { UserInfo } from '../molecules/UserInfo';
import { SwipeOverlay } from '../molecules/SwipeOverlay';
import { Colors } from '../../constants/Colors';
import type { RecommendedUser } from '../../types/api.types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = 120;
const CARD_WIDTH = SCREEN_WIDTH - 40;
const CARD_HEIGHT = SCREEN_HEIGHT * 0.65;
const AUTO_PLAY_INTERVAL = 3000; // 3 seconds

interface SwipeCardProps {
  user: RecommendedUser;
  onLike: () => void;
  onDislike: () => void;
  cardIndex: number;
}

export interface SwipeCardRef {
  swipeLeft: () => void;
  swipeRight: () => void;
}

export const SwipeCard = forwardRef<SwipeCardRef, SwipeCardProps>(({
  user,
  onLike,
  onDislike,
  cardIndex,
}, ref) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isSwiping, setIsSwiping] = useState(false);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const photos = user.photos && user.photos.length > 0 
    ? user.photos.sort((a, b) => a.display_order - b.display_order)
    : [];

  // Expose swipe methods to parent
  useImperativeHandle(ref, () => ({
    swipeLeft: () => {
      setIsSwiping(true);
      setIsAutoPlaying(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      translateX.value = withTiming(-(SCREEN_WIDTH + 100), { duration: 300 }, () => {
        runOnJS(onDislike)();
      });
      translateY.value = withTiming(50, { duration: 300 });
    },
    swipeRight: () => {
      setIsSwiping(true);
      setIsAutoPlaying(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      translateX.value = withTiming(SCREEN_WIDTH + 100, { duration: 300 }, () => {
        runOnJS(onLike)();
      });
      translateY.value = withTiming(50, { duration: 300 });
    },
  }));

  // Auto-play photos
  useEffect(() => {
    if (cardIndex === 0 && isAutoPlaying && !isSwiping && photos.length > 1) {
      autoPlayTimerRef.current = setTimeout(() => {
        setCurrentPhotoIndex(prev => {
          const next = prev + 1;
          return next >= photos.length ? 0 : next;
        });
      }, AUTO_PLAY_INTERVAL);

      return () => {
        if (autoPlayTimerRef.current) {
          clearTimeout(autoPlayTimerRef.current);
        }
      };
    }
  }, [currentPhotoIndex, cardIndex, isAutoPlaying, isSwiping, photos.length]);

  // Pause auto-play when not the top card
  useEffect(() => {
    if (cardIndex !== 0) {
      setIsAutoPlaying(false);
    } else {
      setIsAutoPlaying(true);
    }
  }, [cardIndex]);

  const handlePhotoTap = useCallback((event: any) => {
    const { locationX } = event.nativeEvent;
    const leftThreshold = CARD_WIDTH * 0.4; // Left 40%

    // Pause auto-play temporarily
    setIsAutoPlaying(false);

    if (locationX < leftThreshold) {
      // Tap left - previous photo
      setCurrentPhotoIndex(prev => {
        const newIndex = Math.max(0, prev - 1);
        return newIndex;
      });
    } else {
      // Tap right - next photo
      setCurrentPhotoIndex(prev => {
        const newIndex = Math.min(photos.length - 1, prev + 1);
        return newIndex;
      });
    }

    // Resume auto-play after manual interaction
    setTimeout(() => setIsAutoPlaying(true), 3000);
  }, [photos.length]);

  const handleLikeComplete = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onLike();
  }, [onLike]);

  const handleDislikeComplete = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    onDislike();
  }, [onDislike]);

  const panGesture = Gesture.Pan()
    .enabled(cardIndex === 0)
    .onBegin(() => {
      runOnJS(setIsSwiping)(true);
      runOnJS(setIsAutoPlaying)(false);
    })
    .onUpdate((e) => {
      translateX.value = e.translationX;
      translateY.value = e.translationY;
      
      // Trigger haptic at threshold
      if (Math.abs(e.translationX) > SWIPE_THRESHOLD) {
        runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Light);
      }
    })
    .onEnd(() => {
      const absTranslateX = Math.abs(translateX.value);
      
      if (absTranslateX < SWIPE_THRESHOLD) {
        // Spring back
        translateX.value = withSpring(0, { 
          damping: 20, 
          stiffness: 150, 
          mass: 1 
        });
        translateY.value = withSpring(0, { 
          damping: 20, 
          stiffness: 150, 
          mass: 1 
        });
        runOnJS(setIsSwiping)(false);
        runOnJS(setIsAutoPlaying)(true);
      } else {
        // Swipe off screen
        const direction = translateX.value > 0 ? 1 : -1;
        const targetX = direction * (SCREEN_WIDTH + 100);
        
        translateX.value = withTiming(targetX, { duration: 300 }, () => {
          if (direction === 1) runOnJS(handleLikeComplete)();
          else runOnJS(handleDislikeComplete)();
        });
        translateY.value = withTiming(translateY.value + 50, { duration: 300 });
      }
    });

  const cardStyle = useAnimatedStyle(() => {
    const rotation = interpolate(
      translateX.value,
      [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
      [-15, 0, 15],
      Extrapolate.CLAMP
    );

    const scale = interpolate(
      cardIndex,
      [0, 1, 2],
      [1, 0.95, 0.90],
      Extrapolate.CLAMP
    );

    const offsetY = interpolate(
      cardIndex,
      [0, 1, 2],
      [0, 10, 20],
      Extrapolate.CLAMP
    );

    const opacity = interpolate(
      cardIndex,
      [0, 1, 2],
      [1, 0.5, 0.25],
      Extrapolate.CLAMP
    );

    if (cardIndex === 0) {
      const swipeScale = interpolate(
        Math.abs(translateX.value),
        [0, SWIPE_THRESHOLD],
        [1, 0.98],
        Extrapolate.CLAMP
      );

      return {
        transform: [
          { translateX: translateX.value },
          { translateY: translateY.value },
          { rotate: `${rotation}deg` },
          { scale: swipeScale },
        ],
        opacity: 1,
      };
    }

    return {
      transform: [
        { scale },
        { translateY: offsetY },
      ],
      opacity,
    };
  });

  const likeStampStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0, 1],
      Extrapolate.CLAMP
    );

    const scale = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0.5, 1.2],
      Extrapolate.CLAMP
    );

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const nopeStampStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1, 0],
      Extrapolate.CLAMP
    );

    const scale = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1.2, 0.5],
      Extrapolate.CLAMP
    );

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const currentPhoto = photos[currentPhotoIndex];
  const photoUrl = currentPhoto?.url || 'https://via.placeholder.com/400x600?text=No+Photo';

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.card, cardStyle]} pointerEvents={cardIndex === 0 ? 'auto' : 'none'}>
        {cardIndex === 0 && (
          <>
            <SwipeOverlay type="like" animatedStyle={likeStampStyle} />
            <SwipeOverlay type="nope" animatedStyle={nopeStampStyle} />
          </>
        )}

        <TouchableOpacity
          activeOpacity={1}
          onPress={handlePhotoTap}
          style={styles.imageContainer}
          disabled={cardIndex !== 0}
        >
          <Image
            source={{ uri: photoUrl }}
            style={styles.image}
            contentFit="cover"
            transition={200}
            priority={cardIndex === 0 ? "high" : "normal"}
            cachePolicy="memory-disk"
          />

          <LinearGradient
            colors={['transparent', Colors.gradientDarker]}
            style={styles.gradient}
            locations={[0.4, 1]}
          />

          {photos.length > 1 && cardIndex === 0 && (
            <View style={styles.photoIndicatorContainer}>
              <PhotoIndicator 
                total={photos.length} 
                currentIndex={currentPhotoIndex}
                isAutoPlaying={isAutoPlaying && !isSwiping && cardIndex === 0}
                duration={AUTO_PLAY_INTERVAL}
              />
            </View>
          )}

          <View style={styles.infoContainer}>
            <UserInfo
              name={user.name}
              age={user.age}
              location={user.location}
              distance={user.distance_km}
              bio={user.bio}
              verified={false}
            />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </GestureDetector>
  );
});

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 16,
    backgroundColor: Colors.white,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    overflow: 'hidden',
  },
  imageContainer: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  photoIndicatorContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  infoContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
});
