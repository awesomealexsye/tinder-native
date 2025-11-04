import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions, Image, TouchableOpacity } from 'react-native';
import { PanGestureHandler, PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withSpring,
  withTiming,
  interpolate,
  runOnJS,
  Extrapolate,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { PhotoIndicator } from '../molecules/PhotoIndicator';
import { UserInfo } from '../molecules/UserInfo';
import { SwipeOverlay } from '../molecules/SwipeOverlay';
import { Colors } from '../../constants/Colors';
import type { RecommendedUser } from '../../types/api.types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = 120;
const CARD_WIDTH = SCREEN_WIDTH - 40;
const CARD_HEIGHT = SCREEN_HEIGHT * 0.7;

interface SwipeCardProps {
  user: RecommendedUser;
  onLike: () => void;
  onDislike: () => void;
  cardIndex: number;
}

type ContextType = {
  startX: number;
  startY: number;
};

export const SwipeCard: React.FC<SwipeCardProps> = React.memo(({
  user,
  onLike,
  onDislike,
  cardIndex,
}) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const photos = user.photos && user.photos.length > 0 
    ? user.photos.sort((a, b) => a.display_order - b.display_order)
    : [];

  const handlePhotoTap = useCallback((event: any) => {
    const { locationX } = event.nativeEvent;
    const halfWidth = CARD_WIDTH / 2;

    if (locationX < halfWidth) {
      // Tap left - previous photo
      setCurrentPhotoIndex(prev => Math.max(0, prev - 1));
    } else {
      // Tap right - next photo
      setCurrentPhotoIndex(prev => Math.min(photos.length - 1, prev + 1));
    }
  }, [photos.length]);

  const handleLikeComplete = useCallback(() => {
    onLike();
  }, [onLike]);

  const handleDislikeComplete = useCallback(() => {
    onDislike();
  }, [onDislike]);

  const gestureHandler = useAnimatedGestureHandler<PanGestureHandlerGestureEvent, ContextType>({
    onStart: (_, context) => {
      context.startX = translateX.value;
      context.startY = translateY.value;
    },
    onActive: (event, context) => {
      translateX.value = context.startX + event.translationX;
      translateY.value = context.startY + event.translationY;
    },
    onEnd: (event) => {
      const absTranslateX = Math.abs(translateX.value);

      if (absTranslateX < SWIPE_THRESHOLD) {
        // Spring back to center
        translateX.value = withSpring(0, {
          damping: 20,
          stiffness: 90,
          mass: 1,
        });
        translateY.value = withSpring(0, {
          damping: 20,
          stiffness: 90,
          mass: 1,
        });
      } else {
        // Swipe off screen
        const direction = translateX.value > 0 ? 1 : -1;
        const targetX = direction * (SCREEN_WIDTH + 100);

        translateX.value = withTiming(targetX, {
          duration: 300,
        }, () => {
          // Trigger callback on animation complete
          if (direction === 1) {
            runOnJS(handleLikeComplete)();
          } else {
            runOnJS(handleDislikeComplete)();
          }
        });

        translateY.value = withTiming(translateY.value + 50, {
          duration: 300,
        });
      }
    },
  });

  const cardStyle = useAnimatedStyle(() => {
    const rotation = interpolate(
      translateX.value,
      [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
      [-15, 0, 15],
      Extrapolate.CLAMP
    );

    // Calculate scale for stacked cards behind
    const scale = interpolate(
      cardIndex,
      [0, 1, 2, 3],
      [1, 0.97, 0.94, 0.91],
      Extrapolate.CLAMP
    );

    const offsetY = interpolate(
      cardIndex,
      [0, 1, 2, 3],
      [0, 10, 20, 30],
      Extrapolate.CLAMP
    );

    const opacity = interpolate(
      cardIndex,
      [0, 1, 2, 3],
      [1, 0.9, 0.8, 0.7],
      Extrapolate.CLAMP
    );

    if (cardIndex === 0) {
      return {
        transform: [
          { translateX: translateX.value },
          { translateY: translateY.value },
          { rotate: `${rotation}deg` },
        ],
        opacity,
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
      [0.8, 1.2],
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
      [1.2, 0.8],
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
    <PanGestureHandler onGestureEvent={cardIndex === 0 ? gestureHandler : undefined}>
      <Animated.View style={[styles.card, cardStyle]}>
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
            resizeMode="cover"
          />

          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.8)']}
            style={styles.gradient}
          />

          {photos.length > 1 && (
            <View style={styles.photoIndicatorContainer}>
              <PhotoIndicator total={photos.length} currentIndex={currentPhotoIndex} />
            </View>
          )}

          <View style={styles.infoContainer}>
            <UserInfo
              name={user.name}
              age={user.age}
              location={user.location}
              distance={user.distance_km}
              bio={user.bio}
            />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </PanGestureHandler>
  );
});

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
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
    height: '50%',
  },
  photoIndicatorContainer: {
    position: 'absolute',
    top: 16,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  infoContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
});

